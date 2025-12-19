import React, { Suspense } from 'react';
import { useOSStore } from '@/store/useOSStore';
import { WindowFrame } from './WindowFrame';
import { Taskbar } from './Taskbar';
import { StartMenu } from './StartMenu';
import { APPS, DESKTOP_SHORTCUTS } from '@/lib/os-config';
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { RefreshCw, Image, Plus, Monitor } from 'lucide-react';
export function Desktop() {
  const windows = useOSStore(s => s.windows);
  const setStartMenuOpen = useOSStore(s => s.setStartMenuOpen);
  const launchApp = useOSStore(s => s.launchApp);
  const wallpaper = useOSStore(s => s.wallpaper);
  const setWallpaper = useOSStore(s => s.setWallpaper);
  const handleDesktopClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setStartMenuOpen(false);
    }
  };
  const cycleWallpaper = () => {
    const wallps = [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2070',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=2070',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=2070',
    ];
    const currentIndex = wallps.indexOf(wallpaper);
    const nextIndex = (currentIndex + 1) % wallps.length;
    setWallpaper(wallps[nextIndex]);
  };
  return (
    <ContextMenu>
      <ContextMenuTrigger className="w-full h-full">
        <div
          className="relative w-full h-screen overflow-hidden bg-cover bg-center select-none transition-[background-image] duration-1000"
          style={{ backgroundImage: `url(${wallpaper})` }}
          onMouseDown={handleDesktopClick}
        >
          <div className="absolute inset-0 bg-black/15 pointer-events-none" />
          {/* Desktop Icons */}
          <div className="relative z-10 p-6 grid grid-flow-col grid-rows-6 gap-6 w-fit h-[calc(100vh-48px)]">
            {DESKTOP_SHORTCUTS.map(shortcut => (
              <button
                key={shortcut.appId}
                onDoubleClick={() => launchApp(shortcut.appId, shortcut.title)}
                className="w-24 h-24 flex flex-col items-center justify-center gap-2 rounded-xl hover:bg-white/10 hover:shadow-xl hover:shadow-black/20 border border-transparent hover:border-white/10 transition-all group"
              >
                <div className="group-active:scale-90 transition-transform drop-shadow-lg">
                  {shortcut.icon}
                </div>
                <span className="text-[11px] text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] font-semibold text-center leading-tight">
                  {shortcut.title}
                </span>
              </button>
            ))}
          </div>
          {/* Window Layer */}
          <div className="absolute inset-0 pointer-events-none z-20">
            {windows.filter(w => !w.isMinimized).map(win => {
              const app = APPS.find(a => a.id === win.appId);
              if (!app) return null;
              const AppComponent = app.component;
              return (
                <div key={win.id} className="pointer-events-auto contents">
                  <WindowFrame
                    id={win.id}
                    title={win.title}
                    zIndex={win.zIndex}
                    isMaximized={win.isMaximized}
                  >
                    <Suspense fallback={<div className="flex items-center justify-center h-full text-xs text-muted-foreground animate-pulse">Initializing {win.title}...</div>}>
                      <AppComponent />
                    </Suspense>
                  </WindowFrame>
                </div>
              );
            })}
          </div>
          <StartMenu />
          <Taskbar />
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-56 bg-black/60 backdrop-blur-2xl border-white/10 text-white">
        <ContextMenuItem className="gap-2 focus:bg-white/10 cursor-pointer" onClick={() => window.location.reload()}>
          <RefreshCw className="w-4 h-4" /> Refresh
        </ContextMenuItem>
        <ContextMenuSeparator className="bg-white/10" />
        <ContextMenuItem className="gap-2 focus:bg-white/10 cursor-pointer" onClick={() => launchApp('settings', 'Settings')}>
          <Monitor className="w-4 h-4" /> Personalize
        </ContextMenuItem>
        <ContextMenuItem className="gap-2 focus:bg-white/10 cursor-pointer" onClick={cycleWallpaper}>
          <Image className="w-4 h-4" /> Next Wallpaper
        </ContextMenuItem>
        <ContextMenuSeparator className="bg-white/10" />
        <ContextMenuItem className="gap-2 focus:bg-white/10 cursor-pointer" onClick={() => launchApp('notepad', 'New Document')}>
          <Plus className="w-4 h-4" /> New Text Document
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}