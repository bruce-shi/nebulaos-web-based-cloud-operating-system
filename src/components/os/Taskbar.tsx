import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { useOSStore } from '@/store/useOSStore';
import { APPS } from '@/lib/os-config';
import { cn } from '@/lib/utils';
import { LayoutGrid, Wifi, Battery, Volume2, Calendar as CalIcon } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
export function Taskbar() {
  const [time, setTime] = useState(new Date());
  const toggleStartMenu = useOSStore(s => s.toggleStartMenu);
  const windows = useOSStore(s => s.windows);
  const focusWindow = useOSStore(s => s.focusWindow);
  const activeWindowId = useOSStore(s => s.activeWindowId);
  const minimizeAll = useOSStore(s => s.minimizeAll);
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="fixed bottom-0 left-0 right-0 h-12 bg-black/40 backdrop-blur-3xl border-t border-white/10 flex items-center px-3 z-[9999] shadow-2xl">
      {/* Left: Start Button */}
      <div className="flex items-center min-w-[120px]">
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={toggleStartMenu}
              className="p-2 hover:bg-white/10 rounded-lg transition-all group"
            >
              <LayoutGrid className="w-5 h-5 text-blue-400 group-hover:scale-110 drop-shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
            </button>
          </TooltipTrigger>
          <TooltipContent side="top" className="bg-black/80 text-white border-white/10">Start</TooltipContent>
        </Tooltip>
      </div>
      {/* Center: Running Apps */}
      <div className="flex-1 flex justify-center items-center gap-1.5 overflow-x-auto no-scrollbar">
        {windows.map(win => {
          const app = APPS.find(a => a.id === win.appId);
          const isActive = activeWindowId === win.id;
          return (
            <Tooltip key={win.id}>
              <TooltipTrigger asChild>
                <button
                  onClick={() => focusWindow(win.id)}
                  className={cn(
                    "group relative px-2.5 h-10 flex items-center justify-center rounded-lg transition-all duration-300",
                    isActive ? "bg-white/15 scale-105" : "hover:bg-white/10"
                  )}
                >
                  <div className={cn(
                    "transition-transform duration-300",
                    isActive ? "scale-110" : "group-hover:scale-110"
                  )}>
                    {app?.icon}
                  </div>
                  <div className={cn(
                    "absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full transition-all duration-300",
                    isActive ? "w-3 h-0.5 bg-blue-400" : win.isMinimized ? "w-1 h-1 bg-white/40" : "w-1 h-1 bg-blue-400/60"
                  )} />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top" className="bg-black/80 text-white border-white/10">{win.title}</TooltipContent>
            </Tooltip>
          );
        })}
      </div>
      {/* Right: System Tray */}
      <div className="flex items-center gap-1 min-w-[120px] justify-end">
        <div className="flex items-center gap-2 px-2 text-white/60">
          <Tooltip>
            <TooltipTrigger><Wifi className="w-3.5 h-3.5" /></TooltipTrigger>
            <TooltipContent>Nebula-WiFi Connected</TooltipContent>
          </Tooltip>
          <Volume2 className="w-3.5 h-3.5" />
          <Battery className="w-3.5 h-3.5 text-green-400" />
        </div>
        <Popover>
          <PopoverTrigger asChild>
            <button className="flex flex-col items-end px-2 py-0.5 hover:bg-white/10 rounded-md transition-colors text-[10px] font-bold text-white/90 select-none">
              <span>{format(time, 'HH:mm')}</span>
              <span>{format(time, 'dd/MM/yy')}</span>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0 bg-black/80 backdrop-blur-2xl border-white/10" align="end" side="top">
            <Calendar mode="single" className="text-white" />
          </PopoverContent>
        </Popover>
        <div
          onClick={minimizeAll}
          className="w-1.5 h-8 border-l border-white/10 ml-1 cursor-pointer hover:bg-white/5 transition-colors"
          title="Show Desktop"
        />
      </div>
    </div>
  );
}