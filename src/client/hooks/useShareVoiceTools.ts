import { useCallback, useEffect, useRef, useState } from 'react';

export interface RecordedVoiceNote {
  audioDataUrl: string;
  durationSec: number;
  mimeType: string;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

function pickSupportedAudioMimeType(): string {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return 'audio/webm';
  }
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/ogg;codecs=opus',
    'audio/mp4',
  ];
  for (const mime of candidates) {
    if (MediaRecorder.isTypeSupported(mime)) return mime;
  }
  return '';
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('Impossible de convertir l’audio.'));
    };
    reader.onerror = () => reject(new Error('Erreur de lecture audio.'));
    reader.readAsDataURL(blob);
  });
}

export function formatVoiceDuration(sec?: number): string {
  const safe = Math.max(0, Math.round(sec || 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function useShareVoiceTools() {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSec, setRecordingSec] = useState(0);
  const [isDictating, setIsDictating] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startedAtRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);
  const resolveStopRef = useRef<((note: RecordedVoiceNote | null) => void) | null>(null);
  const cancelledRef = useRef(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  const cleanupRecording = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (mediaStreamRef.current) {
      for (const track of mediaStreamRef.current.getTracks()) {
        try {
          track.stop();
        } catch {
          // ignore
        }
      }
      mediaStreamRef.current = null;
    }
    mediaRecorderRef.current = null;
    setIsRecording(false);
  }, []);

  useEffect(() => {
    return () => {
      cleanupRecording();
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      try {
        window.speechSynthesis?.cancel();
      } catch {
        // ignore
      }
    };
  }, [cleanupRecording]);

  const startRecording = useCallback(async () => {
    setVoiceError(null);
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setVoiceError('L’enregistrement vocal n’est pas pris en charge par ce navigateur.');
      return false;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = pickSupportedAudioMimeType();
      const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);

      chunksRef.current = [];
      cancelledRef.current = false;
      mediaStreamRef.current = stream;
      mediaRecorderRef.current = recorder;
      startedAtRef.current = Date.now();
      setRecordingSec(0);
      setIsRecording(true);

      recorder.ondataavailable = (evt) => {
        if (evt.data && evt.data.size > 0) {
          chunksRef.current.push(evt.data);
        }
      };

      recorder.onstop = () => {
        const wasCancelled = cancelledRef.current;
        const durationSec = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
        const finalMime = recorder.mimeType || mimeType || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: finalMime });
        chunksRef.current = [];
        cleanupRecording();

        const resolver = resolveStopRef.current;
        resolveStopRef.current = null;
        if (wasCancelled || blob.size === 0) {
          resolver?.(null);
          return;
        }
        if (blob.size > 1_900_000) {
          setVoiceError('Message vocal trop volumineux (limite ~90 secondes).');
          resolver?.(null);
          return;
        }
        void blobToDataUrl(blob)
          .then((audioDataUrl) => resolver?.({ audioDataUrl, durationSec, mimeType: finalMime }))
          .catch(() => {
            setVoiceError('Impossible de traiter l’enregistrement vocal.');
            resolver?.(null);
          });
      };

      recorder.start(250);
      timerRef.current = window.setInterval(() => {
        const elapsed = Math.floor((Date.now() - startedAtRef.current) / 1000);
        setRecordingSec(elapsed);
        if (elapsed >= 90 && recorder.state === 'recording') {
          recorder.stop();
        }
      }, 500);
      return true;
    } catch {
      cleanupRecording();
      setVoiceError('Accès au microphone refusé ou indisponible.');
      return false;
    }
  }, [cleanupRecording]);

  const stopRecording = useCallback((): Promise<RecordedVoiceNote | null> => {
    const recorder = mediaRecorderRef.current;
    if (!recorder || recorder.state === 'inactive') {
      cleanupRecording();
      return Promise.resolve(null);
    }
    return new Promise((resolve) => {
      resolveStopRef.current = resolve;
      try {
        recorder.stop();
      } catch {
        cleanupRecording();
        resolve(null);
      }
    });
  }, [cleanupRecording]);

  const cancelRecording = useCallback(() => {
    cancelledRef.current = true;
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      try {
        recorder.stop();
      } catch {
        cleanupRecording();
      }
    } else {
      cleanupRecording();
    }
  }, [cleanupRecording]);

  const toggleDictation = useCallback(
    (onTranscript: (text: string) => void) => {
      setVoiceError(null);
      if (isDictating) {
        try {
          recognitionRef.current?.stop();
        } catch {
          // ignore
        }
        recognitionRef.current = null;
        setIsDictating(false);
        return;
      }

      const Ctor = getSpeechRecognitionCtor();
      if (!Ctor) {
        setVoiceError('La dictée vocale n’est pas supportée sur ce navigateur (utilisez l’enregistrement audio).');
        return;
      }

      try {
        const recognition = new Ctor();
        recognition.lang = 'fr-FR';
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.onresult = (ev) => {
          let combined = '';
          for (let i = ev.resultIndex; i < ev.results.length; i++) {
            const res = ev.results[i];
            if (res && res[0]?.transcript) {
              combined += res[0].transcript + ' ';
            }
          }
          const clean = combined.trim();
          if (clean) onTranscript(clean);
        };
        recognition.onerror = () => {
          setIsDictating(false);
        };
        recognition.onend = () => {
          setIsDictating(false);
          recognitionRef.current = null;
        };
        recognitionRef.current = recognition;
        setIsDictating(true);
        recognition.start();
      } catch {
        setIsDictating(false);
        setVoiceError('Impossible de démarrer la dictée vocale.');
      }
    },
    [isDictating]
  );

  const toggleSpeakText = useCallback(
    (id: string, rawText: string) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setVoiceError('La lecture vocale n’est pas prise en charge par ce navigateur.');
        return;
      }
      if (speakingId === id) {
        window.speechSynthesis.cancel();
        setSpeakingId(null);
        return;
      }
      const clean = String(rawText || '')
        .replace(/[#*_`>|~]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 2500);
      if (!clean) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(clean);
        utter.lang = 'fr-FR';
        utter.rate = 1.02;
        utter.onend = () => setSpeakingId((cur) => (cur === id ? null : cur));
        utter.onerror = () => setSpeakingId((cur) => (cur === id ? null : cur));
        setSpeakingId(id);
        window.speechSynthesis.speak(utter);
      } catch {
        setSpeakingId(null);
      }
    },
    [speakingId]
  );

  return {
    isRecording,
    recordingSec,
    isDictating,
    speakingId,
    voiceError,
    setVoiceError,
    startRecording,
    stopRecording,
    cancelRecording,
    toggleDictation,
    toggleSpeakText,
    supportsDictation: Boolean(getSpeechRecognitionCtor()),
  };
}
