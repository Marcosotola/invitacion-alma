"use client";

import { forwardRef, useImperativeHandle, useRef, useState } from "react";

export interface MusicHandle {
  play: () => void;
}

// Música de fondo con botón flotante de play/pausa.
// Arranca cuando se abre el sobre (los navegadores solo permiten audio después de un toque).
const MusicPlayer = forwardRef<MusicHandle, { src: string; visible: boolean }>(function MusicPlayer(
  { src, visible },
  ref
) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);

  useImperativeHandle(ref, () => ({
    play: () => {
      audio.current?.play().catch(() => {});
    },
  }));

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  };

  return (
    <>
      <audio
        ref={audio}
        src={src}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setMissing(true)}
      />
      {visible && !missing && (
        <button
          onClick={toggle}
          aria-label={playing ? "Pausar música" : "Reproducir música"}
          className="fixed bottom-4 left-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-ivory/90 text-ink shadow-md ring-1 ring-ink/10 backdrop-blur"
        >
          {playing ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
              <path d="M9 18V6l10-2v12" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="7" cy="18" r="2.5" />
              <circle cx="17" cy="16" r="2.5" />
            </svg>
          )}
        </button>
      )}
    </>
  );
});

export default MusicPlayer;
