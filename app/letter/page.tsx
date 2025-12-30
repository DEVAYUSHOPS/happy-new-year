"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function LetterPage() {
  // Animation variants for staggered text reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.5, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } },
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden bg-[#0b0b14]">
      {/* 1. Cinematic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-pink-900/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px]" />
        {/* Subtle Grain/Noise Overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-2xl w-full"
      >
        {/* 2. The Letter Container */}
        <div className="backdrop-blur-md bg-white/2 border border-white/8 p-8 md:p-16 rounded-4xl shadow-2xl">
          
          <motion.h1 
            variants={itemVariants}
            className="text-4xl md:text-6xl font-serif italic mb-16 text-transparent bg-clip-text bg-gradient-to-r from-pink-200 to-indigo-200 text-center"
          >
            From My Heart to Yours
          </motion.h1>

          <div className="space-y-10 text-lg md:text-xl font-light leading-relaxed text-gray-300/90 italic">
            <motion.p variants={itemVariants}>
              I don’t think I ever told you this properly, but loving you has been
              one of the most <span className="text-pink-300/80">natural things</span> I have ever done. 
              There was no moment where I had to force it, no effort involved — it just
              happened, quietly and completely.
            </motion.p>

            <motion.p variants={itemVariants}>
              These eleven months have taught me so much about patience, care,
              understanding, and what it truly means to <span className="text-indigo-300/80">choose someone</span> every
              single day. You didn’t just become a part of my life — you slowly
              became the place where my heart feels safest.
            </motion.p>

            <motion.p variants={itemVariants}>
              I love the way you exist in my life — in the smallest moments, in
              the pauses between conversations, in the way I think of you even
              when you’re not around. You’ve changed me in ways I didn’t even
              realize I needed.
            </motion.p>

            <motion.p variants={itemVariants}>
              This isn’t a promise of perfection. It’s a promise of honesty, of
              effort, of staying — even on the days when things aren’t easy.
              I want to keep growing with you, learning you, choosing you.
            </motion.p>

            <motion.div variants={itemVariants} className="pt-6 border-t border-white/5">
              <p className="text-pink-200/90 font-medium not-italic">
                Thank you for loving me the way you do. <br />
                Thank you for being you. <br />
                And thank you for always choosing me for the way I am. <br /><br />
                I love you, now and always💕.
              </p>
            </motion.div>
          </div>

          {/* 3. Interactive Button */}
          <motion.div
            variants={itemVariants}
            className="mt-16 flex justify-center"
          >
            <Link
              href="/timeline"
              className="group relative inline-flex items-center justify-center px-10 py-4 font-medium tracking-wide text-white transition-all duration-300 bg-linear-to-br from-pink-500/20 to-indigo-500/20 hover:from-pink-500/30 hover:to-indigo-500/30 border border-white/20 rounded-full hover:scale-105 active:scale-95 shadow-lg"
            >
              <span className="relative">Our Story → ❤️</span>
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </main>
  );
}