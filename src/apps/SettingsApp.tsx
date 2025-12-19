import React from 'react';
import { useOSStore } from '@/store/useOSStore';
import { useTheme } from '@/hooks/use-theme';
import { Monitor, Palette, Info, Moon, Sun, Image as ImageIcon } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
const WALLPAPERS = [
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2070',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=2070',
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=2070',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=2070',
];
export default function SettingsApp() {
  const wallpaper = useOSStore(s => s.wallpaper);
  const setWallpaper = useOSStore(s => s.setWallpaper);
  const { isDark, toggleTheme } = useTheme();
  return (
    <div className="h-full bg-background flex">
      <Tabs defaultValue="personalization" className="w-full flex">
        <div className="w-48 border-r border-white/10 p-2 flex flex-col gap-1 shrink-0">
          <TabsList className="flex flex-col w-full h-auto bg-transparent gap-1">
            <TabsTrigger value="personalization" className="w-full justify-start gap-3 px-3 py-2 data-[state=active]:bg-white/10">
              <Palette className="w-4 h-4" /> Personalization
            </TabsTrigger>
            <TabsTrigger value="display" className="w-full justify-start gap-3 px-3 py-2 data-[state=active]:bg-white/10">
              <Monitor className="w-4 h-4" /> Display
            </TabsTrigger>
            <TabsTrigger value="about" className="w-full justify-start gap-3 px-3 py-2 data-[state=active]:bg-white/10">
              <Info className="w-4 h-4" /> About
            </TabsTrigger>
          </TabsList>
        </div>
        <div className="flex-1 p-6 overflow-auto">
          <TabsContent value="personalization" className="mt-0 space-y-6">
            <h2 className="text-xl font-bold">Personalization</h2>
            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-sm font-medium">Desktop Wallpaper</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {WALLPAPERS.map(url => (
                    <button
                      key={url}
                      onClick={() => setWallpaper(url)}
                      className={`relative aspect-video rounded-lg overflow-hidden border-2 transition-all ${
                        wallpaper === url ? 'border-blue-500 ring-2 ring-blue-500/20' : 'border-transparent'
                      }`}
                    >
                      <img src={url} alt="Wallpaper" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="display" className="mt-0 space-y-6">
            <h2 className="text-xl font-bold">Display & Theme</h2>
            <Card className="bg-white/5 border-white/10">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {isDark ? <Moon className="w-5 h-5 text-blue-400" /> : <Sun className="w-5 h-5 text-yellow-400" />}
                    <div>
                      <p className="font-medium">Dark Mode</p>
                      <p className="text-xs text-muted-foreground">Adjust the system-wide appearance</p>
                    </div>
                  </div>
                  <button
                    onClick={toggleTheme}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-1.5 rounded-md text-sm font-medium transition-colors"
                  >
                    {isDark ? 'Switch to Light' : 'Switch to Dark'}
                  </button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="about" className="mt-0 space-y-6">
            <h2 className="text-xl font-bold">About NebulaOS</h2>
            <div className="space-y-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-2">
                <p className="text-sm font-semibold">Nebula Edition</p>
                <p className="text-xs text-muted-foreground">Version: 1.0.2-core</p>
                <p className="text-xs text-muted-foreground">Experience: Nebula Web Feature Pack</p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-2">
                <p className="text-sm font-semibold">Device Specifications</p>
                <p className="text-xs text-muted-foreground">Processor: Virtual Web Core</p>
                <p className="text-xs text-muted-foreground">System type: 64-bit Web Operating System</p>
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}