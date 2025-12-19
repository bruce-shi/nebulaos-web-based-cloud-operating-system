import React from 'react';
import { motion, useDragControls } from 'framer-motion';
import { X, Minus, Square, Copy } from 'lucide-react';
import { useOSStore } from '@/store/useOSStore';
import { cn } from '@/lib/utils';
interface WindowFrameProps {
  id: string;
  title: string;
  zIndex: number;
  isMaximized: boolean;
  children: React.ReactNode;
}
export function WindowFrame({ id, title, zIndex, isMaximized, children }: WindowFrameProps) {
  const closeWindow = useOSStore(s => s.closeWindow);
  const minimizeWindow = useOSStore(s => s.minimizeWindow);
  const toggleMaximize = useOSStore(s => s.toggleMaximize);
  const focusWindow = useOSStore(s => s.focusWindow);
  const activeWindowId = useOSStore(s => s.activeWindowId);
  const controls = useDragControls();
  const isActive = activeWindowId === id;
  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ 
        scale: 1, 
        opacity: 1,
        top: isMaximized ? 0 : undefined,
        left: isMaximized ? 0 : undefined,
        width: isMaximized ? "100%" : "640px",
        height: isMaximized ? "calc(100vh - 48px)" : "480px",
      }}
      drag={!isMaximized}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      onPointerDown={() => focusWindow(id)}
      style={{ zIndex }}
      className={cn(
        "absolute bg-background/80 backdrop-blur-2xl border rounded-xl shadow-2xl overflow-hidden flex flex-col transition-shadow duration-200",
        isActive ? "border-blue-500/50 ring-1 ring-blue-500/20 shadow-blue-500/10" : "border-white/10 opacity-95",
        isMaximized && "rounded-none border-none"
      )}
    >
      <div 
        onPointerDown={(e) => controls.start(e)}
        className="h-10 flex items-center justify-between px-4 bg-white/5 cursor-default select-none border-b border-white/10 shrink-0"
      >
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold tracking-wide text-white/90 uppercase">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => { e.stopPropagation(); minimizeWindow(id); }}
            className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-white/70"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); toggleMaximize(id); }}
            className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-white/70"
          >
            {isMaximized ? <Copy className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); closeWindow(id); }}
            className="p-1.5 hover:bg-destructive/80 hover:text-white rounded-md transition-colors text-white/70"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto bg-background/20 relative">
        {children}
      </div>
    </motion.div>
  );
}