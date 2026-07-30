import { useRef, useState } from 'react';
import { Play, Square, X } from 'lucide-react';

interface Props {
  onClose: () => void;
}

export default function AudioPopup({ onClose }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Place your audio file in public/ folder: /audio-intro-en.mp3
  const audioSrc = import.meta.env.BASE_URL + 'audio-intro-en.mp3';

  const handlePlay = () => {
    if (audioRef.current) {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      {/* Popup */}
      <div className="relative w-full max-w-sm rounded-xl border border-border bg-panel shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-titlebar">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-accentBlue/10 border border-accentBlue/30 flex items-center justify-center">
              <Play size={14} className="text-accentBlue ml-0.5" />
            </div>
            <div>
              <div className="text-main text-[13px] font-semibold">HEAR FROM ME</div>
              <div className="text-dim text-[10px]">Audio Introduction</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-dim hover:text-main transition-colors p-1"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {/* Audio visualizer */}
          <div className="rounded-lg bg-editor border border-border p-4 flex flex-col items-center gap-3">
            <div className="flex items-end gap-[3px] h-8">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className={`w-[3px] rounded-full bg-accentBlue/60 ${isPlaying ? 'animate-pulse' : ''}`}
                  style={{
                    height: isPlaying
                      ? `${Math.random() * 24 + 8}px`
                      : `${(Math.sin(i * 0.5) + 1) * 8 + 4}px`,
                    animationDelay: `${i * 50}ms`,
                  }}
                />
              ))}
            </div>

            <div className="text-dim text-[10px] font-mono">
              {isPlaying ? '● Playing...' : '○ Ready to play'}
            </div>
          </div>

          {/* Controls */}
          <div className="flex gap-3">
            <button
              onClick={handlePlay}
              disabled={isPlaying}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-[12px] font-medium transition-colors ${
                isPlaying
                  ? 'bg-border text-dim cursor-not-allowed'
                  : 'bg-accentBlue text-white hover:bg-accentBlue/80'
              }`}
            >
              <Play size={14} />
              Play
            </button>
            <button
              onClick={handleStop}
              disabled={!isPlaying}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg border text-[12px] font-medium transition-colors ${
                !isPlaying
                  ? 'border-border text-dim cursor-not-allowed'
                  : 'border-accentRed text-accentRed hover:bg-accentRed/10'
              }`}
            >
              <Square size={12} />
              Stop
            </button>
          </div>

          <audio
            ref={audioRef}
            src={audioSrc}
            onEnded={() => setIsPlaying(false)}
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
