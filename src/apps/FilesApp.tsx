import React, { useState } from 'react';
import { Folder, FileText, Image, Music, Trash2, ChevronRight, HardDrive, Clock, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
export default function FilesApp() {
  const [currentPath, setCurrentPath] = useState(['C:', 'Users', 'Guest']);
  const folders = [
    { name: 'Documents', icon: <Folder className="w-8 h-8 text-blue-400" /> },
    { name: 'Downloads', icon: <Folder className="w-8 h-8 text-emerald-400" /> },
    { name: 'Pictures', icon: <Image className="w-8 h-8 text-purple-400" /> },
    { name: 'Music', icon: <Music className="w-8 h-8 text-orange-400" /> },
    { name: 'Nebula_Spec.pdf', icon: <FileText className="w-8 h-8 text-red-400" /> },
    { name: 'System32', icon: <Folder className="w-8 h-8 text-gray-400" /> },
  ];
  return (
    <div className="flex h-full bg-background text-foreground text-sm">
      {/* Sidebar */}
      <div className="w-48 border-r border-white/5 bg-white/[0.02] p-2 flex flex-col gap-1">
        <SidebarItem icon={<Clock className="w-4 h-4 text-blue-400" />} label="Recent" />
        <SidebarItem icon={<Star className="w-4 h-4 text-yellow-400" />} label="Favorites" />
        <SidebarItem icon={<HardDrive className="w-4 h-4 text-emerald-400" />} label="This PC" active />
        <div className="my-2 border-t border-white/5" />
        <SidebarItem icon={<Folder className="w-4 h-4" />} label="Documents" />
        <SidebarItem icon={<Folder className="w-4 h-4" />} label="Downloads" />
        <SidebarItem icon={<Image className="w-4 h-4" />} label="Pictures" />
        <SidebarItem icon={<Trash2 className="w-4 h-4 text-red-400" />} label="Recycle Bin" />
      </div>
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Navigation Bar */}
        <div className="h-10 flex items-center px-4 gap-2 border-b border-white/5 bg-white/[0.01]">
          <div className="flex items-center gap-1 text-white/40">
            {currentPath.map((part, i) => (
              <React.Fragment key={i}>
                <span className="hover:text-white cursor-pointer px-1 transition-colors">{part}</span>
                {i < currentPath.length - 1 && <ChevronRight className="w-3 h-3" />}
              </React.Fragment>
            ))}
          </div>
        </div>
        {/* File Grid */}
        <div className="flex-1 p-6 grid grid-cols-4 md:grid-cols-6 gap-4 content-start overflow-auto">
          {folders.map(item => (
            <button 
              key={item.name}
              className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-white/5 border border-transparent hover:border-white/10 transition-all group"
            >
              <div className="group-active:scale-95 transition-transform">
                {item.icon}
              </div>
              <span className="text-[11px] font-medium text-center truncate w-full">
                {item.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
function SidebarItem({ icon, label, active }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={cn(
      "flex items-center gap-3 px-3 py-1.5 rounded-md transition-all text-xs",
      active ? "bg-white/10 text-white font-semibold" : "text-white/60 hover:bg-white/5 hover:text-white"
    )}>
      {icon}
      <span>{label}</span>
    </button>
  );
}