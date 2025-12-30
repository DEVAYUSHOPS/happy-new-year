"use client";

import { createContext, useContext, useRef, useState } from "react";

const MusicContext = createContext<any>(null);

export const MusicProvider = ({ children }: { children: React.ReactNode }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playMusic = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/music/perfect.mp3");
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5;
    }
    audioRef.current.play();
    setIsPlaying(true);
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <MusicContext.Provider value={{ playMusic, toggleMusic, isPlaying }}>
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => useContext(MusicContext);
