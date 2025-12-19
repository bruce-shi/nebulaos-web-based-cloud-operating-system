import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { useOSStore } from '@/store/useOSStore';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowRight, Lock } from 'lucide-react';
export function LockScreen() {
  const [time, setTime] = useState(new Date());
  const [showLogin, setShowLogin] = useState(false);
  const setLocked = useOSStore(s => s.setLocked);
  const wallpaper = useOSStore(s => s.wallpaper);
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const handleUnlock = () => setLocked(false);
  return (
    <div 
      className="relative w-full h-full bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${wallpaper})` }}
      onClick={() => !showLogin && setShowLogin(true)}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-all duration-1000" />
      {!showLogin ? (
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative z-10 text-center text-white"
        >
          <h1 className="text-8xl font-thin tracking-tighter mb-2">
            {format(time, 'HH:mm')}
          </h1>
          <p className="text-2xl font-light text-white/80">
            {format(time, 'EEEE, d MMMM')}
          </p>
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-20 text-sm font-light text-white/40 uppercase tracking-[0.3em]"
          >
            Click to unlock
          </motion.div>
        </motion.div>
      ) : (
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative z-10 w-[320px] bg-white/10 backdrop-blur-2xl p-8 rounded-3xl border border-white/10 shadow-2xl flex flex-col items-center gap-6"
        >
          <Avatar className="w-24 h-24 border-2 border-white/20">
            <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200" />
            <AvatarFallback className="bg-blue-600 text-2xl">GU</AvatarFallback>
          </Avatar>
          <div className="text-center">
            <h2 className="text-xl font-semibold text-white">Guest User</h2>
            <p className="text-xs text-white/50">Session Active</p>
          </div>
          <div className="w-full relative">
            <input 
              autoFocus
              type="password"
              placeholder="Password"
              className="w-full bg-black/20 border border-white/10 rounded-lg py-2 px-4 text-white text-center focus:outline-none focus:ring-2 focus:ring-blue-500/50"
              onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
            />
            <button 
              onClick={handleUnlock}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <button 
            onClick={() => setShowLogin(false)}
            className="text-xs text-white/40 hover:text-white transition-colors flex items-center gap-2"
          >
            <Lock className="w-3 h-3" /> Sign-in options
          </button>
        </motion.div>
      )}
      {/* Status Indicators */}
      <div className="absolute bottom-10 right-10 flex items-center gap-6 text-white/60">
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest">Network</span>
          <span className="text-xs font-semibold">Nebula-WiFi</span>
        </div>
        <div className="w-px h-8 bg-white/10" />
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest">Power</span>
          <span className="text-xs font-semibold">98% Charging</span>
        </div>
      </div>
    </div>
  );
}