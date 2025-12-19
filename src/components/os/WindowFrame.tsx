import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { X, Minus, Square } from 'lucide-react';
import { useOSStore } from '@/store/useOSStore';
import { cn } from '@/lib/utils';
interface WindowFrameProps {
  id: string;
  title: string;
  zIndex: number;
  children: React.ReactNode;
}
export function WindowFrame({ id, title, zIndex, children }: WindowFrameProps) {
  const closeWindow = useOSStore(s => s.closeWindow);
  const minimizeWindow = useOSStore(s => s.minimizeWindow);
  const focusWindow = useOSStore(s => s.focusWindow);
  const activeWindowId = useOSStore(s => s.activeWindowId);
  const isActive = activeWindowId === id;
  const constraintsRef = useRef(null);
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      drag
      dragMomentum={false}
      onPointerDown={() => focusWindow(id)}
      style={{ zIndex }}
      className={cn(
        "absolute w-[600px] h-[400px] bg-background/80 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl overflow-hidden flex flex-col",
        !isActive && "opacity-90 grayscale-[0.2]"
      )}
    >
      <div className="h-10 flex items-center justify-between px-4 bg-white/10 cursor-grab active:cursor-grabbing border-b border-white/10">
        <span className="text-sm font-medium flex items-center gap-2">
          {title}
        </span>
        <div className="flex items-center gap-2">
          <button 
            onClick={(e) => { e.stopPropagation(); minimizeWindow(id); }}
            className="p-1.5 hover:bg-white/10 rounded-md transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-white/10 rounded-md transition-colors">
            <Square className="w-3 h-3" />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); closeWindow(id); }}
            className="p-1.5 hover:bg-destructive/80 hover:text-white rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto bg-background/40 p-1">
        {children}
      </div>
    </motion.div>
  );
}