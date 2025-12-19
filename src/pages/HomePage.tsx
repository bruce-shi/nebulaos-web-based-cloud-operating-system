import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Desktop } from '@/components/os/Desktop';
import { Sparkles } from 'lucide-react';
export function HomePage() {
  const [booting, setBooting] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 2000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <main className="h-screen w-full bg-[#000]">
      <AnimatePresence mode="wait">
        {booting ? (
          <motion.div
            key="boot"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full flex flex-col items-center justify-center space-y-6"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-t-2 border-blue-500 border-r-2 border-transparent rounded-full"
              />
              <Sparkles className="w-6 h-6 text-blue-500 absolute inset-0 m-auto" />
            </div>
            <p className="text-white/40 text-sm tracking-[0.2em] uppercase font-light">
              NebulaOS
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="desktop"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-full w-full"
          >
            <Desktop />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}