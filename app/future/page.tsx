"use client";

import { motion } from "framer-motion";

export default function FuturePage() {
  // Variations for the fireworks/light bursts
  const fireworks = Array.from({ length: 15 });

  return (
    <main className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden bg-[#05050a]">
      {/* 1. Ambient Background Layer */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#1a1a3a_0%,#05050a_100%)]" />
        {/* Subtle moving stars */}
        <div className="absolute inset-0 opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      {/* 2. Animated Fireworks/Light Bursts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {fireworks.map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 1, 1, 0], 
              scale: [0, 1.5, 1.8, 1],
              y: [0, -100] 
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              delay: i * 0.8,
              repeat: Infinity,
              ease: "easeOut",
            }}
            className="absolute rounded-full blur-xl"
            style={{
              top: `${Math.random() * 70 + 10}%`,
              left: `${Math.random() * 80 + 10}%`,
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              background: `radial-gradient(circle, ${
                ["#f9a8d4", "#a5b4fc", "#f472b6", "#818cf8"][i % 4]
              }44, transparent)`,
            }}
          />
        ))}
      </div>

      {/* 3. Main Content Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-10 max-w-2xl w-full"
      >
        <div className="backdrop-blur-xl bg-white/[0.02] border border-white/10 rounded-[3rem] p-10 md:p-20 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          
          <motion.h1 
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={{ opacity: 1, letterSpacing: "0.2em" }}
            transition={{ duration: 2 }}
            className="text-5xl md:text-7xl font-serif italic text-center mb-16 text-transparent bg-clip-text bg-gradient-to-b from-white to-pink-200"
          >
            Into 2026
          </motion.h1>

          <div className="space-y-10 text-lg md:text-xl font-light leading-relaxed text-gray-300">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              A new year doesn’t mean leaving anything behind. 
              It means carrying everything we’ve built — 
              <span className="text-white font-medium"> every memory, every lesson, every moment </span> — forward.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
            >
              I don’t know what this year will bring us, but I know this: 
              <span className="italic text-pink-100/90"> I want to face it with you.</span> 
              In the ordinary days, in the difficult ones, and in all the moments in between.
            </motion.p>

            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 2.5, duration: 1 }}
              className="text-pink-300 font-serif italic text-2xl pt-4"
            >
              Thank you for being my today, <br />
              and for being someone I look forward to tomorrow.
            </motion.p>
          </div>

          {/* 4. Final Sign-off */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 4, duration: 1.5 }}
            className="mt-20"
          >
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-pink-500/50 to-transparent mx-auto mb-8" />
            <p className="text-3xl md:text-4xl font-serif text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
              Happy New Year my love <span className="text-pink-500 animate-pulse">❤️</span>
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* 5. Subtle Interactive Glow (follows mouse cursor) */}
      <motion.div 
        className="fixed top-0 left-0 w-64 h-64 bg-pink-500/5 rounded-full blur-[100px] pointer-events-none z-50"
        animate={{
          x: typeof window !== 'undefined' ? -128 : 0,
          y: typeof window !== 'undefined' ? -128 : 0,
        }}
      />
    </main>
  );
}