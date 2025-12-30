"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const messages = [
  "I feel at home when I talk to you.",
  "You’re my favorite part of every day.",
  "I still smile when I think of you.",
  "You make my heart feel calm.",
  "I choose you. Every single day.",
  "You’re my safe place.",
  "Loving you feels easy.",
  "You matter to me more than you know.",
  "The way you laugh is my favorite sound.",
  "Thank you for being my peace.",
  "You are my favourite notification.",
];

export default function MomentsPage() {
  const [message, setMessage] = useState<string | null>(null);
  const [hearts, setHearts] = useState<{ id: number; x: number; size: number; rotation: number }[]>([]);

  const showMessage = (e: React.MouseEvent) => {
    // 1. Set Random Message
    const random = messages[Math.floor(Math.random() * messages.length)];
    setMessage(random);

    // 2. Add Heart at click position or random
    const newHeart = {
      id: Date.now(),
      x: (e.clientX / window.innerWidth) * 100, // Spawn heart near click
      size: Math.random() * (30 - 15) + 15, // Random size between 15 and 30
      rotation: Math.random() * 40 - 20, // Random tilt
    };
    
    setHearts((prev) => [...prev, newHeart]);

    // Clean up hearts after animation to keep DOM light
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
    }, 2000);
  };

  return (
    <main
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 
      bg-[#0d0d1a] text-white overflow-hidden cursor-pointer select-none"
      onClick={showMessage}
    >
      {/* Dynamic Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute inset-0 transition-opacity duration-1000 ${message ? 'opacity-40' : 'opacity-20'} bg-gradient-to-tr from-indigo-900 via-purple-900 to-pink-900`} />
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3] 
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-500/10 blur-[150px] rounded-full" 
        />
      </div>

      {/* Floating Hearts Layer */}
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.span
            key={heart.id}
            initial={{ opacity: 0, y: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 0], y: -250, scale: 1.2, rotate: heart.rotation }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute text-pink-400/80 pointer-events-none z-0"
            style={{ 
              left: `${heart.x}%`, 
              bottom: "30%",
              fontSize: `${heart.size}px`
            }}
          >
            ❤️
          </motion.span>
        ))}
      </AnimatePresence>

      {/* Header Section */}
      <div className="relative z-10 mb-12">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-serif italic mb-6 bg-clip-text text-transparent bg-gradient-to-b from-pink-200 to-pink-400"
        >
          Little Things
        </motion.h1>
        <p className="text-gray-400 font-light tracking-widest uppercase text-sm">
          Tap anywhere to reveal a thought
        </p>
      </div>

      {/* The Message "Orb" */}
      <div className="relative z-10 h-40 flex items-center justify-center w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {message ? (
            <motion.div
              key={message}
              initial={{ opacity: 0, scale: 0.9, y: 10, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="relative group"
            >
              {/* Outer Glow Effect */}
              <div className="absolute -inset-4 bg-pink-500/20 blur-2xl rounded-full opacity-50 group-hover:opacity-100 transition duration-500" />
              
              <div className="relative bg-white/[0.03] backdrop-blur-xl border border-white/10 px-10 py-8 rounded-[2.5rem] shadow-2xl">
                <p className="text-2xl md:text-3xl font-serif italic text-pink-50 leading-snug">
                  "{message}"
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-16 h-16 rounded-full border border-pink-500/30 flex items-center justify-center animate-pulse"
            >
              <div className="w-2 h-2 bg-pink-500 rounded-full" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-20 relative z-10"
      >
        <Link
          href="/future"
          className="group flex items-center gap-4 text-gray-400 hover:text-pink-300 transition-colors duration-300"
        >
          <span className="h-px w-12 bg-gray-700 group-hover:bg-pink-500 transition-all duration-300" />
          <span className="text-lg font-light tracking-tighter">Into 2026 🎆</span>
        </Link>
      </motion.div>

      {/* Tiny Instructions Footer */}
      <div className="absolute bottom-8 text-[10px] text-gray-600 tracking-[0.2em] uppercase">
        Made for us • Eleven Months
      </div>
    </main>
  );
}