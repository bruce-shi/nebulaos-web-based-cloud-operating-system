import React from 'react';
import { motion, useDragControls } from 'framer-motion';
import { X, Minus, Square, Copy, Layout } from 'lucide-react';
import { useOSStore, WindowLayout } from '@/store/useOSStore';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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
  const setWindowLayout = useOSStore(s => s.setWindowLayout);
  // Find current window state for layout
  const windows = useOSStore(s => s.windows);
  const currentWindow = windows.find(w => w.id === id);
  const layout = currentWindow?.layout || 'normal';
  const controls = useDragControls();
  const isActive = activeWindowId === id;
  const getLayoutStyles = (ly: WindowLayout) => {
    switch (ly) {
      case 'maximized':
        return { top: 0, left: 0, width: "100%", height: "calc(100vh - 48px)", borderRadius: 0 };
      case 'left':
        return { top: 0, left: 0, width: "50%", height: "calc(100vh - 48px)", borderRadius: 0 };
      case 'right':
        return { top: 0, left: "50%", width: "50%", height: "calc(100vh - 48px)", borderRadius: 0 };
      default:
        return { width: "640px", height: "480px" };
    }
  };
  const layoutStyles = getLayoutStyles(layout);
  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{
        scale: 1,
        opacity: 1,
        ...layoutStyles,
      }}
      drag={layout === 'normal'}
      dragControls={controls}
      dragListener={false}
      dragMomentum={false}
      onPointerDown={() => focusWindow(id)}
      style={{ zIndex }}
      className={cn(
        "absolute bg-background/85 backdrop-blur-3xl border rounded-xl shadow-2xl overflow-hidden flex flex-col transition-shadow duration-200",
        isActive ? "border-blue-500/50 ring-1 ring-blue-500/20 shadow-blue-500/20" : "border-white/10 opacity-98",
        layout !== 'normal' && "border-none"
      )}
    >
      <div
        onPointerDown={(e) => controls.start(e)}
        className="h-10 flex items-center justify-between px-4 bg-white/5 cursor-default select-none border-b border-white/10 shrink-0"
      >
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-bold tracking-widest text-white/90 uppercase">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-0.5">
          <button
            onClick={(e) => { e.stopPropagation(); minimizeWindow(id); }}
            className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-white/70"
          >
            <Minus className="w-4 h-4" />
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-white/70">
                {isMaximized ? <Copy className="w-3.5 h-3.5" /> : <Square className="w-3.5 h-3.5" />}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-black/80 backdrop-blur-xl border-white/10 text-white min-w-[140px]">
              <DropdownMenuItem onClick={() => setWindowLayout(id, 'maximized')} className="gap-2 cursor-pointer focus:bg-white/10">
                <Square className="w-3 h-3" /> Full Screen
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setWindowLayout(id, 'left')} className="gap-2 cursor-pointer focus:bg-white/10">
                <Layout className="w-3 h-3 rotate-90" /> Split Left
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setWindowLayout(id, 'right')} className="gap-2 cursor-pointer focus:bg-white/10">
                <Layout className="w-3 h-3 -rotate-90" /> Split Right
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setWindowLayout(id, 'normal')} className="gap-2 cursor-pointer focus:bg-white/10">
                <Layout className="w-3 h-3" /> Restore
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <button
            onClick={(e) => { e.stopPropagation(); closeWindow(id); }}
            className="p-1.5 hover:bg-red-500 hover:text-white rounded-md transition-colors text-white/70"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto bg-transparent relative">
        {children}
      </div>
    </motion.div>
  );
}