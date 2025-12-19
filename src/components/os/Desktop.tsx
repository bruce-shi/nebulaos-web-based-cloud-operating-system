import React, { Suspense } from 'react';
import { useOSStore } from '@/store/useOSStore';
import { WindowFrame } from './WindowFrame';
import { Taskbar } from './Taskbar';
import { StartMenu } from './StartMenu';
import { APPS, DESKTOP_SHORTCUTS } from '@/lib/os-config';
export function Desktop() {
  const windows = useOSStore(s => s.windows);
  const setStartMenuOpen = useOSStore(s => s.setStartMenuOpen);
  const launchApp = useOSStore(s => s.launchApp);
  const handleDesktopClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setStartMenuOpen(false);
    }
  };
  return (
    <div 
      className="relative w-full h-screen overflow-hidden bg-cover bg-center select-none"
      style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2070)' }}
      onMouseDown={handleDesktopClick}
    >
      {/* Desktop Icons */}
      <div className="p-4 grid grid-flow-col grid-rows-6 gap-4 w-fit">
        {DESKTOP_SHORTCUTS.map(shortcut => (
          <button
            key={shortcut.appId}
            onDoubleClick={() => launchApp(shortcut.appId, shortcut.title)}
            className="w-24 h-24 flex flex-col items-center justify-center gap-1 rounded-lg hover:bg-white/10 border border-transparent hover:border-white/10 transition-all group"
          >
            <div className="group-active:scale-95 transition-transform">
              {shortcut.icon}
            </div>
            <span className="text-xs text-white drop-shadow-md font-medium text-center">
              {shortcut.title}
            </span>
          </button>
        ))}
      </div>
      {/* Window Layer */}
      <div className="absolute inset-0 pointer-events-none">
        {windows.filter(w => !w.isMinimized).map(win => {
          const app = APPS.find(a => a.id === win.appId);
          if (!app) return null;
          const AppComponent = app.component;
          return (
            <div key={win.id} className="pointer-events-auto">
              <WindowFrame id={win.id} title={win.title} zIndex={win.zIndex}>
                <Suspense fallback={<div className="p-8">Loading app...</div>}>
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
  );
}