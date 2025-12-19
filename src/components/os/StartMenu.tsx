import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useOSStore } from '@/store/useOSStore';
import { APPS } from '@/lib/os-config';
import { Search, Power, User, Clock } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
export function StartMenu() {
  const isOpen = useOSStore(s => s.isStartMenuOpen);
  const launchApp = useOSStore(s => s.launchApp);
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: 20, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 20, opacity: 0, scale: 0.98 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-14 left-1/2 -translate-x-1/2 w-[600px] bg-[#1a1a1a]/95 backdrop-blur-3xl border border-white/10 rounded-2xl shadow-[0_32px_64px_rgba(0,0,0,0.5)] z-[9998] overflow-hidden flex flex-col h-[640px]"
        >
          {/* Search Header */}
          <div className="p-8 pb-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                autoFocus
                placeholder="Search for apps, settings, and files"
                className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-white placeholder:text-white/30 transition-all"
              />
            </div>
          </div>
          <div className="flex-1 overflow-auto px-8 py-4 space-y-10 custom-scrollbar">
            {/* Pinned Section */}
            <div>
              <div className="flex items-center justify-between mb-4 px-2">
                <h3 className="text-xs font-bold text-white/60 uppercase tracking-widest">Pinned</h3>
                <button className="text-[10px] bg-white/5 hover:bg-white/10 px-2 py-1 rounded transition-colors text-white/60">All apps</button>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {APPS.map(app => (
                  <button
                    key={app.id}
                    onClick={() => launchApp(app.id, app.title)}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl hover:bg-white/5 transition-all group"
                  >
                    <div className="p-3 bg-white/5 rounded-2xl group-hover:scale-110 group-active:scale-95 transition-transform shadow-lg">
                      {app.icon}
                    </div>
                    <span className="text-[10px] text-center text-white/80 font-medium truncate w-full">{app.title}</span>
                  </button>
                ))}
              </div>
            </div>
            {/* Recommended Section */}
            <div>
              <div className="flex items-center justify-between mb-4 px-2">
                <h3 className="text-xs font-bold text-white/60 uppercase tracking-widest">Recommended</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: 'Project_Nebula.txt', date: '2h ago', icon: <Clock className="w-4 h-4 text-blue-400" /> },
                  { title: 'System Settings', date: '5h ago', icon: <Clock className="w-4 h-4 text-purple-400" /> },
                  { title: 'Calculator', date: 'Yesterday', icon: <Clock className="w-4 h-4 text-orange-400" /> },
                  { title: 'Welcome Tour', date: '1d ago', icon: <Clock className="w-4 h-4 text-emerald-400" /> }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
                    <div className="p-2 bg-white/5 rounded-lg group-hover:bg-white/10">{item.icon}</div>
                    <div>
                      <p className="text-[11px] font-medium text-white/90">{item.title}</p>
                      <p className="text-[9px] text-white/40">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Footer Profile */}
          <div className="p-4 bg-white/[0.02] border-t border-white/5 flex items-center justify-between px-8">
            <div className="flex items-center gap-3 hover:bg-white/5 p-1.5 rounded-lg pr-4 cursor-pointer transition-colors">
              <Avatar className="w-8 h-8 border border-white/10">
                <AvatarFallback className="bg-blue-600 text-[10px]">GU</AvatarFallback>
              </Avatar>
              <span className="text-xs font-semibold text-white/90">Guest User</span>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/60"
            >
              <Power className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}