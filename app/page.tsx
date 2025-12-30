"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useMusic } from "@/context/MusicContext";

const TARGET_TIME = new Date("2026-01-01T00:00:00+05:30").getTime();

export default function Home() {
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [unlocked, setUnlocked] = useState(false);
  const router = useRouter();
  const { playMusic } = useMusic();

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = TARGET_TIME - now;
      setTimeLeft(diff);

      if (diff <= 0) {
        setUnlocked(true);
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (ms: number) => {
    if (ms <= 0) return "00 : 00 : 00";
    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor((ms / (1000 * 60)) % 60);
    const seconds = Math.floor((ms / 1000) % 60);
    return `${hours.toString().padStart(2, "0")} : ${minutes
      .toString()
      .padStart(2, "0")} : ${seconds.toString().padStart(2, "0")}`;
  };

  const handleOpen = () => {
    playMusic();
    router.push("/unlock");
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#0b0b14] to-[#1c1c2e] text-white px-6">
      <h1 className="text-3xl md:text-5xl font-light mb-6">
        11 months ago, we began something beautiful
      </h1>

      <p className="text-lg md:text-xl text-pink-200 mb-10">
        Tonight, I want to relive it with you.
      </p>

      <div className="text-4xl md:text-6xl font-mono tracking-widest mb-10">
        {formatTime(timeLeft)}
      </div>

      <button
        disabled={!unlocked}
        onClick={handleOpen}
        className={`px-8 py-4 rounded-full text-lg transition-all duration-500 ${
          unlocked
            ? "bg-pink-500 hover:bg-pink-600 text-white"
            : "bg-gray-600 text-gray-300 cursor-not-allowed"
        }`}
      >
        {unlocked ? "Open ❤️" : "Open after midnight"}
      </button>
    </main>
  );
}
