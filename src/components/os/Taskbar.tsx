import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { useOSStore } from '@/store/useOSStore';
import { APPS } from '@/lib/os-config';
import { cn } from '@/lib/utils';
import { LayoutGrid } from 'lucide-react';
export function Taskbar() {
  const [time, setTime] = useState(new Date());
  const toggleStartMenu = useOSStore(s => s.toggleStartMenu);
  const windows = useOSStore(s => s.windows);
  const focusWindow = useOSStore(s => s.focusWindow);
  const activeWindowId = useOSStore(s => s.activeWindowId);
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="fixed bottom-0 left-0 right-0 h-12 bg-black/20 backdrop-blur-2xl border-t border-white/10 flex items-center justify-between px-2 z-[9999]">
      <div className="flex-1 flex items-center gap-1">
        <button 
          onClick={toggleStartMenu}
          className="p-2 hover:bg-white/10 rounded-md transition-all group"
        >
          <LayoutGrid className="w-5 h-5 text-blue-400 group-hover:scale-110" />
        </button>
        <div className="flex items-center gap-1 ml-4">
          {windows.map(win => {
            const app = APPS.find(a => a.id === win.appId);
            const isActive = activeWindowId === win.id;
            return (
              <button
                key={win.id}
                onClick={() => focusWindow(win.id)}
                className={cn(
                  "px-3 h-10 flex items-center gap-2 rounded-md transition-all relative",
                  isActive ? "bg-white/20 shadow-inner" : "hover:bg-white/10"
                )}
              >
                <span className="w-4 h-4">{app?.icon}</span>
                <span className="text-xs font-medium hidden md:block">{win.title}</span>
                {isActive && (
                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-blue-400 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>
      <div className="flex items-center gap-4 px-4 text-xs font-medium text-white/80">
        <div className="flex flex-col items-end">
          <span>{format(time, 'HH:mm')}</span>
          <span>{format(time, 'dd/MM/yyyy')}</span>
        </div>
      </div>
    </div>
  );
}