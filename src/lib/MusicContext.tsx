import { createContext, useContext, useRef, useState, type ReactNode } from "react";

interface MusicContextValue {
  isPlaying: boolean;
  hasStarted: boolean;
  start: () => Promise<void>;
  pause: () => void;
  toggle: () => Promise<void>;
}

const MusicContext = createContext<MusicContextValue | null>(null);

export function MusicProvider({ children }: { children: ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  async function start() {
    setHasStarted(true);
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      setIsPlaying(true);
    } catch (error) {
      setIsPlaying(false);
      console.error("Musik latar gagal diputar.", error);
    }
  }

  function pause() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    setIsPlaying(false);
  }

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      pause();
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Musik latar gagal diputar.", error);
      }
    }
  }

  return (
    <MusicContext.Provider value={{ isPlaying, hasStarted, start, pause, toggle }}>
      <audio ref={audioRef} src="/assets/the_mountain-christmas-637784.mp3" loop preload="none" />
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used within MusicProvider");
  return ctx;
}
