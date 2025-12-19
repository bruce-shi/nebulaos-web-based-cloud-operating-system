import { create } from 'zustand';
export type WindowLayout = 'normal' | 'maximized' | 'left' | 'right';
export interface Window {
  id: string;
  appId: string;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  layout: WindowLayout;
  zIndex: number;
}
interface OSState {
  windows: Window[];
  activeWindowId: string | null;
  maxZIndex: number;
  isStartMenuOpen: boolean;
  isLocked: boolean;
  isShuttingDown: boolean;
  wallpaper: string;
  launchApp: (appId: string, title: string) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  toggleMaximize: (id: string) => void;
  setWindowLayout: (id: string, layout: WindowLayout) => void;
  focusWindow: (id: string) => void;
  toggleStartMenu: () => void;
  setStartMenuOpen: (open: boolean) => void;
  setLocked: (locked: boolean) => void;
  setWallpaper: (url: string) => void;
  minimizeAll: () => void;
  powerOff: () => void;
}
export const useOSStore = create<OSState>((set) => ({
  windows: [],
  activeWindowId: null,
  maxZIndex: 10,
  isStartMenuOpen: false,
  isLocked: true,
  isShuttingDown: false,
  wallpaper: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2070',
  launchApp: (appId, title) => set((state) => {
    const existing = state.windows.find(w => w.appId === appId);
    const nextZ = state.maxZIndex + 1;
    if (existing) {
      return {
        windows: state.windows.map(w =>
          w.appId === appId ? { ...w, isMinimized: false, zIndex: nextZ } : w
        ),
        activeWindowId: existing.id,
        maxZIndex: nextZ,
        isStartMenuOpen: false
      };
    }
    const id = Math.random().toString(36).substring(7);
    const newWindow: Window = {
      id,
      appId,
      title,
      isOpen: true,
      isMinimized: false,
      isMaximized: false,
      layout: 'normal',
      zIndex: nextZ
    };
    return {
      windows: [...state.windows, newWindow],
      activeWindowId: id,
      maxZIndex: nextZ,
      isStartMenuOpen: false
    };
  }),
  closeWindow: (id) => set((state) => ({
    windows: state.windows.filter(w => w.id !== id),
    activeWindowId: state.activeWindowId === id ? null : state.activeWindowId
  })),
  minimizeWindow: (id) => set((state) => ({
    windows: state.windows.map(w => w.id === id ? { ...w, isMinimized: true } : w),
    activeWindowId: state.activeWindowId === id ? null : state.activeWindowId
  })),
  toggleMaximize: (id) => set((state) => ({
    windows: state.windows.map(w => 
      w.id === id ? { 
        ...w, 
        isMaximized: !w.isMaximized, 
        layout: !w.isMaximized ? 'maximized' : 'normal' 
      } : w
    )
  })),
  setWindowLayout: (id, layout) => set((state) => ({
    windows: state.windows.map(w => 
      w.id === id ? { 
        ...w, 
        layout, 
        isMaximized: layout === 'maximized',
        isMinimized: false 
      } : w
    )
  })),
  focusWindow: (id) => set((state) => {
    const nextZ = state.maxZIndex + 1;
    return {
      windows: state.windows.map(w => w.id === id ? { ...w, zIndex: nextZ, isMinimized: false } : w),
      activeWindowId: id,
      maxZIndex: nextZ
    };
  }),
  toggleStartMenu: () => set((state) => ({ isStartMenuOpen: !state.isStartMenuOpen })),
  setStartMenuOpen: (open) => set({ isStartMenuOpen: open }),
  setLocked: (locked) => set({ isLocked: locked }),
  setWallpaper: (url) => set({ wallpaper: url }),
  minimizeAll: () => set((state) => ({
    windows: state.windows.map(w => ({ ...w, isMinimized: true })),
    activeWindowId: null
  })),
  powerOff: () => set({ isShuttingDown: true })
}));