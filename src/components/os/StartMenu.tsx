import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useOSStore } from '@/store/useOSStore';
import { APPS } from '@/lib/os-config';
import { Search } from 'lucide-react';
export function StartMenu() {
  const isOpen = useOSStore(s => s.isStartMenuOpen);
  const launchApp = useOSStore(s => s.launchApp);
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          className="fixed bottom-14 left-1/2 -translate-x-1/2 w-[540px] h-[600px] bg-[#1c1c1c]/90 backdrop-blur-3xl border border-white/10 rounded-2xl shadow-2xl z-[9998] overflow-hidden p-8"
        >
          <div className="relative mb-8">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              placeholder="Search for apps, settings, and files"
              className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            />
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold mb-4 text-white/60 px-2">Pinned</h3>
              <div className="grid grid-cols-4 gap-4">
                {APPS.map(app => (
                  <button
                    key={app.id}
                    onClick={() => launchApp(app.id, app.title)}
                    className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-white/5 transition-colors group"
                  >
                    <div className="p-3 bg-white/5 rounded-2xl group-hover:scale-110 transition-transform">
                      {app.icon}
                    </div>
                    <span className="text-xs text-center">{app.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}