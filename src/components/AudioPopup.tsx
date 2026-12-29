import { useEffect, useRef, useState } from 'react';
import { Play, Square, X } from 'lucide-react';

interface Props {
  onClose: () => void;
}

const BAR_COUNT = 20;
// Fixed bar heights (px). Previously Math.random() ran on every render, so the bars jittered.
const IDLE_HEIGHTS = Array.from({ length: BAR_COUNT }, (_, i) => (Math.sin(i * 0.5) + 1) * 8 + 4);
const PLAYING_HEIGHTS = Array.from({ length: BAR_COUNT }, (_, i) => (Math.sin(i * 1.7) + 1) * 12 + 8);

// A usable focus target is a connected element other than <body> (focus on body means "nothing was focused").
function isUsableFocusTarget(el: Element | null): el is HTMLElement {
  return el instanceof HTMLElement && el !== document.body && el.isConnected;
}

// Fallback when the opener can't be restored (for example browsers that don't focus a button on mouse click):
// the first visible control that opens this dialog.
function findVisibleTrigger(): HTMLElement | null {
  const triggers = document.querySelectorAll<HTMLElement>('button[aria-label="Hear from me"]');
  return Array.from(triggers).find((el) => el.offsetParent !== null) ?? null;
}

export default function AudioPopup({ onClose }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  // True from the moment play() is called until its promise settles (resolved or rejected).
  const playPendingRef = useRef(false);

  // Place your audio file in public/ folder: /audio-intro-en.mp3
  const audioSrc = import.meta.env.BASE_URL + 'audio-intro-en.mp3';

  // Best-effort opener: the element focused when this (lazy-loaded) component first renders.
  // It is only a candidate; it is validated again when the dialog closes.
  const returnFocusRef = useRef<HTMLElement | null>(
    isUsableFocusTarget(document.activeElement) ? document.activeElement : null
  );

  // Move focus into the dialog on open, restore it on close, and stop audio on unmount.
  useEffect(() => {
    closeRef.current?.focus();
    const audio = audioRef.current;
    const opener = returnFocusRef.current;
    return () => {
      audio?.pause();
      // Use the captured opener only if it is still in the document; otherwise fall back to a visible trigger.
      const target = isUsableFocusTarget(opener) ? opener : findVisibleTrigger();
      target?.focus({ preventScroll: true });
    };
  }, []);

  // Escape closes the dialog; Tab is kept inside it.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled])')
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (!dialogRef.current.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handlePlay = async () => {
    const audio = audioRef.current;
    if (!audio || isPlaying || playPendingRef.current) return;
    setError(null);
    playPendingRef.current = true;
    try {
      await audio.play();
      // While playing, isPlaying is driven by the audio element's own events below.
    } catch (err) {
      setIsPlaying(false);
      // pause() (Stop, Escape, Close) interrupts a pending play(); that is a user action,
      // not a failure, so no error is shown.
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setError('Unable to play the audio. Please check your connection or browser settings and try again.');
    } finally {
      playPendingRef.current = false;
    }
  };

  const handleStop = () => {
    const audio = audioRef.current;
    // Stop works for both active playback and a play() request that has not started yet.
    if (!audio || (!isPlaying && !playPendingRef.current)) return;
    audio.pause();
    audio.currentTime = 0;
  };

  const heights = isPlaying ? PLAYING_HEIGHTS : IDLE_HEIGHTS;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 audio-backdrop" onClick={onClose} />

      {/* Popup */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="audio-popup-title"
        className="audio-dialog relative w-full max-w-sm rounded-xl border border-border bg-panel shadow-2xl overflow-hidden"
      >
        <div className="audio-accent-line" aria-hidden="true" />

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-border bg-titlebar">
          <div className="flex items-center gap-3">
            <div className="accent-blue tint-chip w-9 h-9 rounded-full flex items-center justify-center shrink-0" aria-hidden="true">
              <Play size={15} className="ml-0.5" />
            </div>
            <div>
              <div id="audio-popup-title" className="text-main text-[13px] font-semibold tracking-wide">HEAR FROM ME</div>
              <div className="text-dim text-[10.5px]">Audio Introduction</div>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="text-dim hover:text-main hover:bg-editor rounded-md transition-colors p-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accentBlue"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {/* Audio visualizer */}
          <div className="audio-stage rounded-lg px-4 py-5 flex flex-col items-center gap-3">
            <div className="flex items-end gap-[3px] h-10" aria-hidden="true">
              {heights.map((h, i) => (
                <div
                  key={i}
                  className={`audio-bar w-[3px] rounded-full ${isPlaying ? 'is-playing' : ''}`}
                  style={{
                    height: `${h}px`,
                    animationDelay: `${(i % 5) * -180}ms`,
                  }}
                />
              ))}
            </div>

            <div
              className={`text-[10.5px] font-mono transition-colors ${isPlaying ? 'text-accentGreen' : 'text-dim'}`}
              role="status"
              aria-live="polite"
            >
              {isPlaying ? '● Playing...' : '○ Ready to play'}
            </div>
          </div>

          {error && (
            <p role="alert" className="text-accentRed text-[11px] leading-snug">
              {error}
            </p>
          )}

          {/* Controls (aria-disabled instead of disabled so keyboard focus is not lost when state flips) */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handlePlay}
              aria-disabled={isPlaying}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-[12px] font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accentBlue ${
                isPlaying
                  ? 'bg-border text-dim cursor-not-allowed'
                  : 'bg-accentBlue text-onAccent shadow-md hover:opacity-90 active:scale-[0.98]'
              }`}
            >
              <Play size={14} />
              Play
            </button>
            <button
              type="button"
              onClick={handleStop}
              aria-disabled={!isPlaying}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border text-[12px] font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accentRed ${
                !isPlaying
                  ? 'border-border text-dim cursor-not-allowed'
                  : 'audio-stop border-accentRed text-accentRed active:scale-[0.98]'
              }`}
            >
              <Square size={12} />
              Stop
            </button>
          </div>

          <audio
            ref={audioRef}
            src={audioSrc}
            preload="none"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            onError={() => {
              setIsPlaying(false);
              setError('The audio file could not be loaded.');
            }}
          />
        </div>

        {/* Footer */}
        <div className="px-5 py-2.5 border-t border-border bg-editor text-center">
          <p className="text-dim text-[10px]">🎧 Best experienced with headphones</p>
        </div>
      </div>
    </div>
  );
}
