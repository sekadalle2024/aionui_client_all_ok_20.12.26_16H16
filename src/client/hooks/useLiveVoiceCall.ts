import { useCallback, useEffect, useRef, useState } from 'react';
import { shareApi } from '../api';
import type { VoiceCallParticipant } from '../types';

export type LiveVoiceCallStatus = 'idle' | 'connecting' | 'connected' | 'error';

export interface UseLiveVoiceCallOptions {
  shareToken?: string;
  conversationId?: string;
  displayName: string;
  onEnded?: () => void;
}

const RTC_CONFIG: RTCConfiguration = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'stun:stun2.l.google.com:19302' },
  ],
};

export function formatCallTimer(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function useLiveVoiceCall({
  shareToken,
  conversationId,
  displayName,
  onEnded,
}: UseLiveVoiceCallOptions) {
  const [status, setStatus] = useState<LiveVoiceCallStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [selfPeerId, setSelfPeerId] = useState<string | null>(null);
  const [participants, setParticipants] = useState<VoiceCallParticipant[]>([]);
  const [isMuted, setIsMuted] = useState(false);
  const [isDeafened, setIsDeafened] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [audioLevels, setAudioLevels] = useState<Record<string, number>>({});
  const [peerStates, setPeerStates] = useState<Record<string, RTCPeerConnectionState>>({});

  const wsRef = useRef<WebSocket | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const pcsRef = useRef<Map<string, RTCPeerConnection>>(new Map());
  const pendingIceRef = useRef<Map<string, RTCIceCandidateInit[]>>(new Map());
  const remoteAudiosRef = useRef<Map<string, HTMLAudioElement>>(new Map());
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analysersRef = useRef<Map<string, { analyser: AnalyserNode; source: MediaStreamAudioSourceNode }>>(new Map());
  const levelIntervalRef = useRef<number | null>(null);
  const timerIntervalRef = useRef<number | null>(null);
  const pingIntervalRef = useRef<number | null>(null);
  const startedAtRef = useRef<number>(0);

  const selfPeerIdRef = useRef<string | null>(null);
  const isMutedRef = useRef(false);
  const isDeafenedRef = useRef(false);
  const handRaisedRef = useRef(false);
  const lastSpokenSentRef = useRef(false);
  const lastSpeakingAtRef = useRef<number>(0);
  const displayNameRef = useRef(displayName);
  displayNameRef.current = displayName;
  const onEndedRef = useRef(onEnded);
  onEndedRef.current = onEnded;

  const sendWs = useCallback((payload: Record<string, unknown>) => {
    const ws = wsRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) {
      try {
        ws.send(JSON.stringify(payload));
      } catch {
        // ignore send errors
      }
    }
  }, []);

  const ensureAudioContext = useCallback((): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    if (!audioCtxRef.current) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      try {
        audioCtxRef.current = new Ctx();
      } catch {
        return null;
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume().catch(() => undefined);
    }
    return audioCtxRef.current;
  }, []);

  const attachAnalyser = useCallback(
    (key: string, stream: MediaStream) => {
      const ctx = ensureAudioContext();
      if (!ctx) return;
      const existing = analysersRef.current.get(key);
      if (existing) {
        try {
          existing.source.disconnect();
        } catch {
          // ignore
        }
        analysersRef.current.delete(key);
      }
      try {
        const source = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.65;
        source.connect(analyser);
        analysersRef.current.set(key, { analyser, source });
      } catch {
        // Stream may have no audio track yet
      }
    },
    [ensureAudioContext]
  );

  const cleanupPeer = useCallback((peerId: string) => {
    const pc = pcsRef.current.get(peerId);
    if (pc) {
      try {
        pc.onicecandidate = null;
        pc.ontrack = null;
        pc.onconnectionstatechange = null;
        pc.close();
      } catch {
        // ignore
      }
      pcsRef.current.delete(peerId);
    }
    pendingIceRef.current.delete(peerId);

    const audioEl = remoteAudiosRef.current.get(peerId);
    if (audioEl) {
      try {
        audioEl.pause();
        audioEl.srcObject = null;
      } catch {
        // ignore
      }
      remoteAudiosRef.current.delete(peerId);
    }

    const analyserEntry = analysersRef.current.get(peerId);
    if (analyserEntry) {
      try {
        analyserEntry.source.disconnect();
      } catch {
        // ignore
      }
      analysersRef.current.delete(peerId);
    }

    setPeerStates((prev) => {
      if (!(peerId in prev)) return prev;
      const next = { ...prev };
      delete next[peerId];
      return next;
    });
    setAudioLevels((prev) => {
      if (!(peerId in prev)) return prev;
      const next = { ...prev };
      delete next[peerId];
      return next;
    });
  }, []);

  const cleanupAll = useCallback(
    (nextStatus: LiveVoiceCallStatus = 'idle') => {
      if (levelIntervalRef.current !== null) {
        window.clearInterval(levelIntervalRef.current);
        levelIntervalRef.current = null;
      }
      if (timerIntervalRef.current !== null) {
        window.clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
      if (pingIntervalRef.current !== null) {
        window.clearInterval(pingIntervalRef.current);
        pingIntervalRef.current = null;
      }

      for (const peerId of Array.from(pcsRef.current.keys())) {
        cleanupPeer(peerId);
      }
      for (const audioEl of remoteAudiosRef.current.values()) {
        try {
          audioEl.pause();
          audioEl.srcObject = null;
        } catch {
          // ignore
        }
      }
      remoteAudiosRef.current.clear();

      for (const entry of analysersRef.current.values()) {
        try {
          entry.source.disconnect();
        } catch {
          // ignore
        }
      }
      analysersRef.current.clear();

      if (audioCtxRef.current) {
        try {
          void audioCtxRef.current.close();
        } catch {
          // ignore
        }
        audioCtxRef.current = null;
      }

      if (localStreamRef.current) {
        for (const track of localStreamRef.current.getTracks()) {
          try {
            track.stop();
          } catch {
            // ignore
          }
        }
        localStreamRef.current = null;
      }

      if (wsRef.current) {
        const ws = wsRef.current;
        wsRef.current = null;
        ws.onopen = null;
        ws.onmessage = null;
        ws.onerror = null;
        ws.onclose = null;
        try {
          if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
            ws.close(1000, 'Call ended');
          }
        } catch {
          // ignore
        }
      }

      selfPeerIdRef.current = null;
      lastSpokenSentRef.current = false;
      isMutedRef.current = false;
      isDeafenedRef.current = false;
      handRaisedRef.current = false;

      setSelfPeerId(null);
      setParticipants([]);
      setAudioLevels({});
      setPeerStates({});
      setIsMuted(false);
      setIsDeafened(false);
      setHandRaised(false);
      setElapsedSec(0);
      setStatus(nextStatus);
    },
    [cleanupPeer]
  );

  const createPeerConnection = useCallback(
    (remotePeerId: string): RTCPeerConnection => {
      const existing = pcsRef.current.get(remotePeerId);
      if (existing) return existing;

      const pc = new RTCPeerConnection(RTC_CONFIG);
      pcsRef.current.set(remotePeerId, pc);

      // Attach local audio tracks (or recvonly transceiver if listen-only)
      const localStream = localStreamRef.current;
      if (localStream && localStream.getAudioTracks().length > 0) {
        for (const track of localStream.getAudioTracks()) {
          pc.addTrack(track, localStream);
        }
      } else {
        try {
          pc.addTransceiver('audio', { direction: 'recvonly' });
        } catch {
          // ignore
        }
      }

      pc.onicecandidate = (event) => {
        if (event.candidate) {
          sendWs({
            type: 'webrtc:ice',
            toPeerId: remotePeerId,
            candidate: event.candidate.toJSON ? event.candidate.toJSON() : event.candidate,
          });
        }
      };

      pc.ontrack = (event) => {
        const remoteStream = event.streams?.[0] || new MediaStream([event.track]);
        let audioEl = remoteAudiosRef.current.get(remotePeerId);
        if (!audioEl) {
          audioEl = new Audio();
          audioEl.autoplay = true;
          (audioEl as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
          remoteAudiosRef.current.set(remotePeerId, audioEl);
        }
        audioEl.srcObject = remoteStream;
        audioEl.muted = isDeafenedRef.current;
        void audioEl.play().catch(() => undefined);
        attachAnalyser(remotePeerId, remoteStream);
      };

      pc.onconnectionstatechange = () => {
        const state = pc.connectionState;
        setPeerStates((prev) => ({ ...prev, [remotePeerId]: state }));
        if (state === 'failed') {
          try {
            pc.restartIce();
          } catch {
            // ignore
          }
        }
      };

      return pc;
    },
    [attachAnalyser, sendWs]
  );

  const initiateOfferToPeer = useCallback(
    async (remotePeerId: string) => {
      try {
        const pc = createPeerConnection(remotePeerId);
        const offer = await pc.createOffer({ offerToReceiveAudio: true });
        await pc.setLocalDescription(offer);
        sendWs({
          type: 'webrtc:offer',
          toPeerId: remotePeerId,
          sdp: pc.localDescription,
        });
      } catch {
        // Peer connection negotiation failed; peer may reconnect
      }
    },
    [createPeerConnection, sendWs]
  );

  const flushPendingIce = useCallback(async (remotePeerId: string, pc: RTCPeerConnection) => {
    const queued = pendingIceRef.current.get(remotePeerId);
    if (!queued || queued.length === 0) return;
    pendingIceRef.current.delete(remotePeerId);
    for (const candidate of queued) {
      try {
        await pc.addIceCandidate(new RTCIceCandidate(candidate));
      } catch {
        // ignore stale ICE candidate
      }
    }
  }, []);

  const startAudioLevelMeter = useCallback(() => {
    if (levelIntervalRef.current !== null) {
      window.clearInterval(levelIntervalRef.current);
    }
    const buffer = new Uint8Array(128);
    levelIntervalRef.current = window.setInterval(() => {
      const nextLevels: Record<string, number> = {};
      const myPeerId = selfPeerIdRef.current;

      for (const [key, entry] of analysersRef.current.entries()) {
        try {
          entry.analyser.getByteTimeDomainData(buffer);
          let sumSq = 0;
          for (let i = 0; i < buffer.length; i++) {
            const norm = (buffer[i] - 128) / 128;
            sumSq += norm * norm;
          }
          const rms = Math.sqrt(sumSq / buffer.length);
          const pct = Math.min(100, Math.round(rms * 380));
          const effectiveKey = key === '__local__' && myPeerId ? myPeerId : key;
          nextLevels[effectiveKey] = key === '__local__' && isMutedRef.current ? 0 : pct;

          if (key === '__local__' && myPeerId) {
            const now = Date.now();
            const isSpeakingNow = !isMutedRef.current && pct >= 11;
            if (isSpeakingNow) {
              lastSpeakingAtRef.current = now;
            }
            const effectiveSpeaking = !isMutedRef.current && now - lastSpeakingAtRef.current < 420;
            if (effectiveSpeaking !== lastSpokenSentRef.current) {
              lastSpokenSentRef.current = effectiveSpeaking;
              sendWs({ type: 'call:state', speaking: effectiveSpeaking });
              setParticipants((prev) =>
                prev.map((p) => (p.peerId === myPeerId ? { ...p, speaking: effectiveSpeaking } : p))
              );
            }
          }
        } catch {
          // ignore analyser read errors
        }
      }

      setAudioLevels(nextLevels);
    }, 95);
  }, [sendWs]);

  const joinCall = useCallback(async () => {
    if (!shareToken && !conversationId) {
      setError('Aucun salon collaboratif actif pour démarrer l’appel vocal.');
      return;
    }
    if (status === 'connecting' || status === 'connected') return;

    setError(null);
    setNotice(null);
    setStatus('connecting');

    // Step 1: Try acquiring local microphone stream (graceful listen-only fallback if unavailable)
    let startedMuted = false;
    if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: true,
          },
          video: false,
        });
        localStreamRef.current = stream;
        attachAnalyser('__local__', stream);
      } catch {
        startedMuted = true;
        setNotice('Microphone indisponible ou refusé — connecté en mode écoute uniquement.');
      }
    } else {
      startedMuted = true;
      setNotice('Microphone non pris en charge par ce navigateur — mode écoute uniquement.');
    }

    isMutedRef.current = startedMuted;
    setIsMuted(startedMuted);

    // Step 2: Connect WebSocket signaling room on /ws/voice-call
    const wsUrl = shareApi.getVoiceCallWsUrl({
      shareToken,
      conversationId,
      displayName: displayNameRef.current || 'Collaborateur',
    });

    try {
      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        startedAtRef.current = Date.now();
        setElapsedSec(0);
        if (timerIntervalRef.current !== null) window.clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = window.setInterval(() => {
          setElapsedSec(Math.floor((Date.now() - startedAtRef.current) / 1000));
        }, 1000);

        if (pingIntervalRef.current !== null) window.clearInterval(pingIntervalRef.current);
        pingIntervalRef.current = window.setInterval(() => {
          sendWs({ type: 'ping' });
        }, 20_000);

        if (startedMuted) {
          sendWs({ type: 'call:state', muted: true });
        }
        startAudioLevelMeter();
      };

      ws.onmessage = async (event) => {
        try {
          const msg = JSON.parse(String(event.data || '{}')) as Record<string, unknown>;
          const msgType = typeof msg.type === 'string' ? msg.type : '';

          if (msgType === 'room:joined') {
            const myId = typeof msg.selfPeerId === 'string' ? msg.selfPeerId : null;
            const list = Array.isArray(msg.participants) ? (msg.participants as VoiceCallParticipant[]) : [];
            selfPeerIdRef.current = myId;
            setSelfPeerId(myId);
            setParticipants(list);
            setStatus('connected');

            // Newcomer initiates WebRTC audio offers to all existing peers in the room
            for (const peer of list) {
              if (peer.peerId && peer.peerId !== myId) {
                void initiateOfferToPeer(peer.peerId);
              }
            }
            return;
          }

          if (msgType === 'room:participants') {
            const list = Array.isArray(msg.participants) ? (msg.participants as VoiceCallParticipant[]) : [];
            setParticipants(list);
            return;
          }

          if (msgType === 'peer:joined') {
            const peer = msg.peer as VoiceCallParticipant | undefined;
            if (!peer?.peerId) return;
            setParticipants((prev) => (prev.some((p) => p.peerId === peer.peerId) ? prev : [...prev, peer]));
            return;
          }

          if (msgType === 'peer:left') {
            const peerId = typeof msg.peerId === 'string' ? msg.peerId : '';
            if (!peerId) return;
            cleanupPeer(peerId);
            setParticipants((prev) => prev.filter((p) => p.peerId !== peerId));
            return;
          }

          if (msgType === 'peer:state') {
            const peerId = typeof msg.peerId === 'string' ? msg.peerId : '';
            if (!peerId) return;
            setParticipants((prev) =>
              prev.map((p) =>
                p.peerId === peerId
                  ? {
                      ...p,
                      displayName: typeof msg.displayName === 'string' ? msg.displayName : p.displayName,
                      muted: typeof msg.muted === 'boolean' ? msg.muted : p.muted,
                      handRaised: typeof msg.handRaised === 'boolean' ? msg.handRaised : p.handRaised,
                      speaking: typeof msg.speaking === 'boolean' ? msg.speaking : p.speaking,
                    }
                  : p
              )
            );
            return;
          }

          if (msgType === 'webrtc:offer') {
            const fromPeerId = typeof msg.fromPeerId === 'string' ? msg.fromPeerId : '';
            const sdp = msg.sdp as RTCSessionDescriptionInit | undefined;
            if (!fromPeerId || !sdp) return;
            const pc = createPeerConnection(fromPeerId);
            await pc.setRemoteDescription(new RTCSessionDescription(sdp));
            await flushPendingIce(fromPeerId, pc);
            const answer = await pc.createAnswer();
            await pc.setLocalDescription(answer);
            sendWs({
              type: 'webrtc:answer',
              toPeerId: fromPeerId,
              sdp: pc.localDescription,
            });
            return;
          }

          if (msgType === 'webrtc:answer') {
            const fromPeerId = typeof msg.fromPeerId === 'string' ? msg.fromPeerId : '';
            const sdp = msg.sdp as RTCSessionDescriptionInit | undefined;
            if (!fromPeerId || !sdp) return;
            const pc = pcsRef.current.get(fromPeerId);
            if (!pc) return;
            await pc.setRemoteDescription(new RTCSessionDescription(sdp));
            await flushPendingIce(fromPeerId, pc);
            return;
          }

          if (msgType === 'webrtc:ice') {
            const fromPeerId = typeof msg.fromPeerId === 'string' ? msg.fromPeerId : '';
            const candidate = msg.candidate as RTCIceCandidateInit | undefined;
            if (!fromPeerId || !candidate) return;
            const pc = pcsRef.current.get(fromPeerId);
            if (pc && pc.remoteDescription) {
              try {
                await pc.addIceCandidate(new RTCIceCandidate(candidate));
              } catch {
                // ignore
              }
            } else {
              const queue = pendingIceRef.current.get(fromPeerId) || [];
              queue.push(candidate);
              pendingIceRef.current.set(fromPeerId, queue);
            }
            return;
          }

          if (msgType === 'room:closed' || msgType === 'error') {
            const reason = typeof msg.reason === 'string' ? msg.reason : typeof msg.message === 'string' ? msg.message : 'Appel vocal terminé.';
            setError(reason);
            cleanupAll('error');
          }
        } catch {
          // ignore malformed frames
        }
      };

      ws.onerror = () => {
        setError('Impossible de joindre le serveur vocal en direct.');
        cleanupAll('error');
      };

      ws.onclose = (ev) => {
        if (wsRef.current === ws) {
          if (ev.code !== 1000 && ev.code !== 4003) {
            setError('Connexion vocale interrompue.');
            cleanupAll('error');
          } else {
            cleanupAll('idle');
          }
        }
      };
    } catch {
      setError('Échec de l’ouverture de la connexion vocale.');
      cleanupAll('error');
    }
  }, [
    attachAnalyser,
    cleanupAll,
    cleanupPeer,
    conversationId,
    createPeerConnection,
    flushPendingIce,
    initiateOfferToPeer,
    sendWs,
    shareToken,
    startAudioLevelMeter,
    status,
  ]);

  const leaveCall = useCallback(() => {
    setError(null);
    setNotice(null);
    cleanupAll('idle');
    onEndedRef.current?.();
  }, [cleanupAll]);

  const toggleMute = useCallback(async () => {
    const nextMuted = !isMutedRef.current;

    // If unmuting from listen-only mode, try acquiring microphone and renegotiating
    if (!nextMuted && (!localStreamRef.current || localStreamRef.current.getAudioTracks().length === 0)) {
      if (typeof navigator !== 'undefined' && navigator.mediaDevices?.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
            video: false,
          });
          localStreamRef.current = stream;
          attachAnalyser('__local__', stream);
          setNotice(null);
          const track = stream.getAudioTracks()[0];
          if (track) {
            for (const [remotePeerId, pc] of pcsRef.current.entries()) {
              try {
                const audioSender = pc.getSenders().find((s) => s.track?.kind === 'audio' || !s.track);
                if (audioSender) {
                  await audioSender.replaceTrack(track);
                } else {
                  pc.addTrack(track, stream);
                }
                const offer = await pc.createOffer({ offerToReceiveAudio: true });
                await pc.setLocalDescription(offer);
                sendWs({ type: 'webrtc:offer', toPeerId: remotePeerId, sdp: pc.localDescription });
              } catch {
                // ignore renegotiation failure
              }
            }
          }
        } catch {
          setNotice('Accès au microphone toujours refusé par le navigateur.');
          return;
        }
      } else {
        setNotice('Microphone non supporté par ce navigateur.');
        return;
      }
    }

    if (localStreamRef.current) {
      for (const track of localStreamRef.current.getAudioTracks()) {
        track.enabled = !nextMuted;
      }
    }
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);
    if (nextMuted) {
      lastSpokenSentRef.current = false;
    }
    sendWs({ type: 'call:state', muted: nextMuted, speaking: nextMuted ? false : undefined });
    const myId = selfPeerIdRef.current;
    if (myId) {
      setParticipants((prev) =>
        prev.map((p) => (p.peerId === myId ? { ...p, muted: nextMuted, speaking: nextMuted ? false : p.speaking } : p))
      );
    }
  }, [attachAnalyser, sendWs]);

  const toggleDeafen = useCallback(() => {
    const nextDeafened = !isDeafenedRef.current;
    isDeafenedRef.current = nextDeafened;
    setIsDeafened(nextDeafened);
    for (const audioEl of remoteAudiosRef.current.values()) {
      audioEl.muted = nextDeafened;
      if (!nextDeafened) {
        void audioEl.play().catch(() => undefined);
      }
    }
  }, []);

  const toggleRaiseHand = useCallback(() => {
    const nextHand = !handRaisedRef.current;
    handRaisedRef.current = nextHand;
    setHandRaised(nextHand);
    sendWs({ type: 'call:state', handRaised: nextHand });
    const myId = selfPeerIdRef.current;
    if (myId) {
      setParticipants((prev) => prev.map((p) => (p.peerId === myId ? { ...p, handRaised: nextHand } : p)));
    }
  }, [sendWs]);

  // Sync display name changes live while connected
  useEffect(() => {
    if (status !== 'connected') return;
    const trimmed = displayName.trim();
    if (!trimmed) return;
    const t = window.setTimeout(() => {
      sendWs({ type: 'call:state', displayName: trimmed });
    }, 500);
    return () => window.clearTimeout(t);
  }, [displayName, status, sendWs]);

  // Clean up on unmount or browser tab close
  useEffect(() => {
    const handleUnload = () => {
      cleanupAll('idle');
    };
    window.addEventListener('beforeunload', handleUnload);
    return () => {
      window.removeEventListener('beforeunload', handleUnload);
      cleanupAll('idle');
    };
  }, [cleanupAll]);

  return {
    status,
    error,
    notice,
    selfPeerId,
    participants,
    isMuted,
    isDeafened,
    handRaised,
    elapsedSec,
    audioLevels,
    peerStates,
    joinCall,
    leaveCall,
    toggleMute,
    toggleDeafen,
    toggleRaiseHand,
  };
}
