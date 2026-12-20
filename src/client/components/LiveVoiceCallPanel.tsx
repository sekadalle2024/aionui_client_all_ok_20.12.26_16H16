import React, { useEffect, useState } from 'react';
import {
  Hand,
  HeadphoneOff,
  Headphones,
  Loader2,
  Maximize2,
  Mic,
  MicOff,
  Minimize2,
  PhoneCall,
  PhoneOff,
  Radio,
  Users,
  X,
} from 'lucide-react';
import { formatCallTimer, useLiveVoiceCall } from '../hooks/useLiveVoiceCall';

export interface LiveVoiceCallPanelProps {
  missionTitle: string;
  shareToken?: string;
  conversationId?: string;
  displayName: string;
  autoJoin?: boolean;
  onClose: () => void;
}

function getInitials(name: string): string {
  const parts = String(name || 'C')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'C';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

const AVATAR_GRADIENTS = [
  'from-emerald-500 to-teal-600',
  'from-sky-500 to-indigo-600',
  'from-violet-500 to-purple-600',
  'from-amber-500 to-orange-600',
  'from-rose-500 to-pink-600',
  'from-cyan-500 to-blue-600',
];

function pickAvatarGradient(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return AVATAR_GRADIENTS[hash % AVATAR_GRADIENTS.length];
}

export const LiveVoiceCallPanel: React.FC<LiveVoiceCallPanelProps> = ({
  missionTitle,
  shareToken,
  conversationId,
  displayName,
  autoJoin = true,
  onClose,
}) => {
  const [minimized, setMinimized] = useState(false);

  const call = useLiveVoiceCall({
    shareToken,
    conversationId,
    displayName,
    onEnded: onClose,
  });

  useEffect(() => {
    if (autoJoin && call.status === 'idle') {
      void call.joinCall();
    }
    // Only auto-join once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeSpeaker = call.participants.find((p) => p.speaking || (call.audioLevels[p.peerId] || 0) >= 12);

  // Compact WhatsApp / Zoom floating pill bar when minimized so user can keep working on tables/chat
  if (minimized) {
    return (
      <div
        className='fixed bottom-4 right-4 z-[65] w-[340px] max-w-[calc(100vw-2rem)] rounded-2xl border border-emerald-500/40 bg-zinc-950/95 text-white shadow-2xl backdrop-blur-md p-3 space-y-2.5'
        role='region'
        aria-label='Appel vocal en direct réduit'
      >
        <div className='flex items-center justify-between gap-2'>
          <div className='flex items-center gap-2 min-w-0'>
            <span className='relative flex h-2.5 w-2.5 shrink-0'>
              <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75' />
              <span className='relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500' />
            </span>
            <div className='min-w-0'>
              <div className='text-xs font-semibold truncate flex items-center gap-1.5'>
                <span>Appel en direct</span>
                <span className='font-mono text-[11px] text-emerald-400'>{formatCallTimer(call.elapsedSec)}</span>
              </div>
              <div className='text-[10.5px] text-zinc-400 truncate'>
                {activeSpeaker
                  ? `${activeSpeaker.displayName} parle...`
                  : `${Math.max(1, call.participants.length)} participant${call.participants.length > 1 ? 's' : ''} · ${missionTitle}`}
              </div>
            </div>
          </div>

          <button
            type='button'
            onClick={() => setMinimized(false)}
            className='p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 cursor-pointer shrink-0'
            title='Agrandir la salle vocale'
          >
            <Maximize2 className='w-3.5 h-3.5' />
          </button>
        </div>

        <div className='flex items-center justify-between gap-1.5'>
          <button
            type='button'
            onClick={() => void call.toggleMute()}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition-colors cursor-pointer ${
              call.isMuted
                ? 'bg-red-500/20 text-red-300 border border-red-500/40 hover:bg-red-500/30'
                : 'bg-zinc-800 hover:bg-zinc-700 text-white'
            }`}
            title={call.isMuted ? 'Activer le micro' : 'Couper le micro'}
          >
            {call.isMuted ? <MicOff className='w-3.5 h-3.5' /> : <Mic className='w-3.5 h-3.5 text-emerald-400' />}
            <span>{call.isMuted ? 'Muet' : 'Micro'}</span>
          </button>

          <button
            type='button'
            onClick={call.toggleDeafen}
            className={`inline-flex items-center justify-center rounded-xl p-2 transition-colors cursor-pointer ${
              call.isDeafened
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200'
            }`}
            title={call.isDeafened ? 'Réactiver le son' : 'Couper le haut-parleur'}
          >
            {call.isDeafened ? <HeadphoneOff className='w-4 h-4' /> : <Headphones className='w-4 h-4' />}
          </button>

          <button
            type='button'
            onClick={call.toggleRaiseHand}
            className={`inline-flex items-center justify-center rounded-xl p-2 transition-colors cursor-pointer ${
              call.handRaised
                ? 'bg-amber-500 text-zinc-950'
                : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200'
            }`}
            title={call.handRaised ? 'Baisser la main' : 'Lever la main'}
          >
            <Hand className='w-4 h-4' />
          </button>

          <button
            type='button'
            onClick={call.leaveCall}
            className='inline-flex items-center justify-center gap-1 rounded-xl bg-red-600 hover:bg-red-700 text-white px-3 py-2 text-xs font-semibold cursor-pointer'
            title='Raccrocher'
          >
            <PhoneOff className='w-3.5 h-3.5' />
            <span>Quitter</span>
          </button>
        </div>
      </div>
    );
  }

  // Expanded Zoom / WhatsApp-style floating call stage
  return (
    <div
      className='fixed bottom-4 right-4 z-[65] w-[460px] max-w-[calc(100vw-1.5rem)] max-h-[82vh] flex flex-col rounded-2xl border border-zinc-700/80 bg-zinc-950 text-white shadow-2xl overflow-hidden'
      role='dialog'
      aria-label='Salle d’appel vocal en direct'
    >
      {/* Top Call Bar */}
      <div className='px-4 py-3 border-b border-zinc-800 flex items-center justify-between gap-2 bg-zinc-900/80 shrink-0'>
        <div className='flex items-center gap-2.5 min-w-0'>
          <div className='w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-400 flex items-center justify-center shrink-0'>
            <PhoneCall className='w-4 h-4' />
          </div>
          <div className='min-w-0'>
            <div className='flex items-center gap-2'>
              <span className='text-xs font-semibold truncate'>{missionTitle}</span>
              {call.status === 'connected' && (
                <span className='inline-flex items-center gap-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 px-1.5 py-0.5 text-[10px] font-mono font-semibold text-emerald-300 shrink-0'>
                  <Radio className='w-2.5 h-2.5 animate-pulse' />
                  <span>{formatCallTimer(call.elapsedSec)}</span>
                </span>
              )}
            </div>
            <div className='text-[11px] text-zinc-400 flex items-center gap-1.5'>
              <Users className='w-3 h-3 text-emerald-400 shrink-0' />
              <span>
                {call.status === 'connecting'
                  ? 'Connexion à la salle vocale...'
                  : `${Math.max(1, call.participants.length)} participant${call.participants.length > 1 ? 's' : ''} en appel vocal`}
              </span>
            </div>
          </div>
        </div>

        <div className='flex items-center gap-1 shrink-0'>
          <button
            type='button'
            onClick={() => setMinimized(true)}
            className='p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer'
            title='Réduire en mini-barre (continuer l’audit pendant l’appel)'
          >
            <Minimize2 className='w-4 h-4' />
          </button>
          <button
            type='button'
            onClick={call.leaveCall}
            className='p-1.5 rounded-lg text-zinc-400 hover:text-red-400 hover:bg-red-500/10 cursor-pointer'
            title='Quitter l’appel vocal'
          >
            <X className='w-4 h-4' />
          </button>
        </div>
      </div>

      {/* Notices / Errors */}
      {(call.error || call.notice) && (
        <div
          className={`px-4 py-2 text-[11px] border-b shrink-0 ${
            call.error
              ? 'bg-red-500/15 border-red-500/30 text-red-200'
              : 'bg-amber-500/15 border-amber-500/30 text-amber-200'
          }`}
        >
          {call.error || call.notice}
        </div>
      )}

      {/* Zoom-style Participant Tiles Grid */}
      <div className='flex-1 overflow-y-auto p-4 bg-gradient-to-b from-zinc-950 via-zinc-900/90 to-zinc-950 min-h-[210px]'>
        {call.status === 'connecting' ? (
          <div className='h-44 flex flex-col items-center justify-center gap-2.5 text-xs text-zinc-300'>
            <Loader2 className='w-6 h-6 animate-spin text-emerald-400' />
            <span>Initialisation audio et connexion à la salle vocale...</span>
          </div>
        ) : call.status === 'error' ? (
          <div className='h-44 flex flex-col items-center justify-center gap-3 text-center'>
            <p className='text-xs text-zinc-300 max-w-xs'>{call.error || 'Connexion vocale interrompue.'}</p>
            <button
              type='button'
              onClick={() => void call.joinCall()}
              className='inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 text-xs font-semibold cursor-pointer'
            >
              <PhoneCall className='w-3.5 h-3.5' />
              <span>Reconnecter l’appel</span>
            </button>
          </div>
        ) : (
          <div
            className={`grid gap-3 ${
              call.participants.length <= 1
                ? 'grid-cols-1'
                : call.participants.length <= 4
                  ? 'grid-cols-2'
                  : 'grid-cols-3'
            }`}
          >
            {call.participants.map((p) => {
              const isSelf = p.peerId === call.selfPeerId;
              const level = call.audioLevels[p.peerId] || 0;
              const isSpeaking = !p.muted && (p.speaking || level >= 12);
              const peerConnState = !isSelf ? call.peerStates[p.peerId] : 'connected';
              const grad = pickAvatarGradient(p.peerId + p.displayName);

              return (
                <div
                  key={p.peerId}
                  className={`relative rounded-2xl border p-4 flex flex-col items-center justify-center gap-2.5 transition-all bg-zinc-900/90 ${
                    isSpeaking
                      ? 'border-emerald-400 ring-2 ring-emerald-400/35 shadow-lg shadow-emerald-500/10'
                      : 'border-zinc-800'
                  }`}
                >
                  {/* Top status badges */}
                  <div className='absolute top-2 left-2 right-2 flex items-center justify-between gap-1'>
                    <span className='text-[9.5px] font-medium px-1.5 py-0.5 rounded bg-zinc-800/90 text-zinc-300'>
                      {p.role === 'owner' ? 'Hôte' : 'Participant'}
                    </span>
                    <div className='flex items-center gap-1'>
                      {p.handRaised && (
                        <span
                          className='inline-flex items-center justify-center w-5 h-5 rounded-full bg-amber-400 text-zinc-950 shadow'
                          title='Main levée'
                        >
                          <Hand className='w-3 h-3' />
                        </span>
                      )}
                      <span
                        className={`inline-flex items-center justify-center w-5 h-5 rounded-full ${
                          p.muted ? 'bg-red-500/20 text-red-400' : isSpeaking ? 'bg-emerald-500/25 text-emerald-300' : 'bg-zinc-800 text-zinc-400'
                        }`}
                        title={p.muted ? 'Micro coupé' : 'Micro actif'}
                      >
                        {p.muted ? <MicOff className='w-3 h-3' /> : <Mic className='w-3 h-3' />}
                      </span>
                    </div>
                  </div>

                  {/* WhatsApp/Zoom circular avatar with dynamic voice wave halo */}
                  <div className='relative mt-3'>
                    {isSpeaking && (
                      <span
                        className='absolute -inset-2 rounded-full border-2 border-emerald-400/70 animate-ping'
                        style={{ animationDuration: '1.3s' }}
                      />
                    )}
                    <div
                      className={`relative w-14 h-14 rounded-full bg-gradient-to-br ${grad} flex items-center justify-center text-base font-bold text-white shadow-inner transition-transform`}
                      style={{
                        transform: isSpeaking ? `scale(${1 + Math.min(0.1, level / 700)})` : 'scale(1)',
                      }}
                    >
                      {getInitials(p.displayName)}
                    </div>
                  </div>

                  {/* Name & live voice meter */}
                  <div className='text-center min-w-0 w-full space-y-1'>
                    <div className='text-xs font-semibold text-white truncate'>
                      {p.displayName}
                      {isSelf ? ' (Vous)' : ''}
                    </div>

                    {/* Mini equalizer bars */}
                    <div className='h-3 flex items-end justify-center gap-0.5'>
                      {[0.45, 0.85, 1, 0.7, 0.4].map((mult, idx) => {
                        const h = isSpeaking ? Math.max(3, Math.round((Math.max(25, level) / 100) * 12 * mult)) : 2;
                        return (
                          <span
                            key={idx}
                            className={`w-1 rounded-full transition-all duration-75 ${
                              isSpeaking ? 'bg-emerald-400' : 'bg-zinc-700'
                            }`}
                            style={{ height: `${h}px` }}
                          />
                        );
                      })}
                    </div>

                    {!isSelf && peerConnState && peerConnState !== 'connected' && (
                      <div className='text-[9.5px] text-zinc-400'>
                        {peerConnState === 'connecting' || peerConnState === 'new'
                          ? 'Connexion audio…'
                          : peerConnState === 'disconnected' || peerConnState === 'failed'
                            ? 'Reconnexion…'
                            : ''}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {call.status === 'connected' && call.participants.length <= 1 && (
          <p className='mt-3 text-center text-[11px] text-zinc-400'>
            En attente d’autres participants… Toute personne disposant du lien partagé peut cliquer sur « Appel vocal » pour vous rejoindre en direct.
          </p>
        )}
      </div>

      {/* Bottom WhatsApp / Zoom Control Dock */}
      <div className='px-4 py-3.5 border-t border-zinc-800 bg-zinc-900/95 flex items-center justify-center gap-2.5 shrink-0'>
        <button
          type='button'
          onClick={() => void call.toggleMute()}
          disabled={call.status !== 'connected'}
          className={`flex flex-col items-center gap-1 min-w-[66px] rounded-xl px-2.5 py-2 text-[10.5px] font-medium transition-colors cursor-pointer disabled:opacity-45 ${
            call.isMuted
              ? 'bg-red-500/20 text-red-300 border border-red-500/40 hover:bg-red-500/30'
              : 'bg-zinc-800 hover:bg-zinc-700 text-white'
          }`}
        >
          {call.isMuted ? <MicOff className='w-4 h-4' /> : <Mic className='w-4 h-4 text-emerald-400' />}
          <span>{call.isMuted ? 'Muet' : 'Micro'}</span>
        </button>

        <button
          type='button'
          onClick={call.toggleDeafen}
          disabled={call.status !== 'connected'}
          className={`flex flex-col items-center gap-1 min-w-[66px] rounded-xl px-2.5 py-2 text-[10.5px] font-medium transition-colors cursor-pointer disabled:opacity-45 ${
            call.isDeafened
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
              : 'bg-zinc-800 hover:bg-zinc-700 text-white'
          }`}
        >
          {call.isDeafened ? <HeadphoneOff className='w-4 h-4' /> : <Headphones className='w-4 h-4' />}
          <span>{call.isDeafened ? 'Son coupé' : 'Audio'}</span>
        </button>

        <button
          type='button'
          onClick={call.toggleRaiseHand}
          disabled={call.status !== 'connected'}
          className={`flex flex-col items-center gap-1 min-w-[66px] rounded-xl px-2.5 py-2 text-[10.5px] font-medium transition-colors cursor-pointer disabled:opacity-45 ${
            call.handRaised
              ? 'bg-amber-400 text-zinc-950 font-semibold'
              : 'bg-zinc-800 hover:bg-zinc-700 text-white'
          }`}
        >
          <Hand className='w-4 h-4' />
          <span>{call.handRaised ? 'Main levée' : 'Main'}</span>
        </button>

        <button
          type='button'
          onClick={() => setMinimized(true)}
          disabled={call.status !== 'connected'}
          className='flex flex-col items-center gap-1 min-w-[66px] rounded-xl px-2.5 py-2 text-[10.5px] font-medium bg-zinc-800 hover:bg-zinc-700 text-white transition-colors cursor-pointer disabled:opacity-45'
        >
          <Minimize2 className='w-4 h-4' />
          <span>Réduire</span>
        </button>

        <button
          type='button'
          onClick={call.leaveCall}
          className='flex flex-col items-center gap-1 min-w-[74px] rounded-xl px-3 py-2 text-[10.5px] font-semibold bg-red-600 hover:bg-red-700 text-white transition-colors cursor-pointer shadow-lg shadow-red-600/25'
        >
          <PhoneOff className='w-4 h-4' />
          <span>Raccrocher</span>
        </button>
      </div>
    </div>
  );
};

export default LiveVoiceCallPanel;
