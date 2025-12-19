import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Desktop } from '@/components/os/Desktop';
import { LockScreen } from '@/components/os/LockScreen';
import { Sparkles } from 'lucide-react';
import { useOSStore } from '@/store/useOSStore';
import { TooltipProvider } from '@/components/ui/tooltip';
export function HomePage() {
  const [booting, setBooting] = useState(true);
  const isLocked = useOSStore(s => s.isLocked);
  const isShuttingDown = useOSStore(s => s.isShuttingDown);
  useEffect(() => {
    const timer = setTimeout(() => setBooting(false), 2500);
    return () => clearTimeout(timer);
  }, []);
  if (isShuttingDown) {
    return (
      <div className="h-screen w-full bg-black flex flex-col items-center justify-center space-y-4">
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          className="text-white/60 text-sm font-light tracking-widest uppercase"
        >
          Shutting Down NebulaOS
        </motion.div>
        <div className="w-8 h-8 border-2 border-white/20 border-t-white animate-spin rounded-full" />
      </div>
    );
  }
  return (
    <TooltipProvider delayDuration={300}>
      <main className="h-screen w-full bg-[#000] overflow-hidden">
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
          ) : isLocked ? (
            <motion.div
              key="lock"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="h-full w-full"
            >
              <LockScreen />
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
    </TooltipProvider>
  );
}