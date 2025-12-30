"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

const CORRECT_PASSWORD = "310125"; 

export default function UnlockPage() {
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");
  const [showHints, setShowHints] = useState(false);
  const router = useRouter();

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (input === CORRECT_PASSWORD) {
      // Set the auth cookie before redirecting
      document.cookie = "app_auth=true; path=/; max-age=2592000; SameSite=Strict";
      router.push("/letter");
    } else {
      setMessage("Take your time… there’s no rush 🤍");
      setInput("");
      // Trigger a shake animation would go here
    }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-[#0b0b14] text-white">
      
      {/* 1. Ambient Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-80 h-80 bg-pink-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-indigo-600/10 blur-[100px] rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-md w-full"
      >
        {/* 2. The Unlock Card */}
        <div className="backdrop-blur-2xl bg-white/[0.02] border border-white/10 p-10 md:p-12 rounded-[3rem] shadow-2xl text-center">
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="text-3xl md:text-4xl font-serif italic text-pink-300 mb-4">
              Our Secret Place
            </h1>
            <p className="text-gray-400 font-light mb-10 text-sm tracking-wide">
              There’s something only <span className="text-pink-200 font-medium">you</span> would know.
            </p>
          </motion.div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <input
                type="password"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (message) setMessage("");
                }}
                placeholder="Enter the date (DDMMYY)"
                className="w-full px-6 py-5 rounded-2xl bg-white/5 border border-white/10 text-center text-xl tracking-[0.3em] outline-none focus:border-pink-500/50 focus:bg-white/[0.07] transition-all placeholder:tracking-normal placeholder:text-sm placeholder:text-gray-500"
              />
              <AnimatePresence>
                {message && (
                  <motion.p 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute -bottom-8 left-0 right-0 text-pink-300/80 text-xs italic m-1 p-2"
                  >
                    {message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-5 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium shadow-lg shadow-pink-500/20 hover:shadow-pink-500/40 transition-all text-lg"
            >
              Unlock Heart ❤️
            </motion.button>
          </form>

          {/* 3. Interactive Hint System */}
          <div className="mt-16">
            <button 
              onClick={() => setShowHints(!showHints)}
              className="text-xs text-gray-500 uppercase tracking-[0.2em] hover:text-pink-200 transition-colors"
            >
              {showHints ? "Hide Hints" : "Need a hint?"}
            </button>
            
            <AnimatePresence>
              {showHints && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 space-y-3">
                    {[
                      "The day our “us” began",
                      "A date I never forget",
                      "You smiled differently that day"
                    ].map((hint, i) => (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="text-sm text-gray-400 italic bg-white/[0.03] py-2 rounded-lg border border-white/5"
                      >
                        {hint}
                      </motion.p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Small security detail */}
        <p className="mt-8 text-[10px] text-gray-600 uppercase tracking-widest pointer-events-none">
          Strictly for authorized hearts only
        </p>
      </motion.div>
    </main>
  );
}