import React, { lazy } from 'react';
import { Info, Settings, FileText, Calculator, Globe, FolderOpen } from 'lucide-react';
const WelcomeApp = lazy(() => import('@/apps/WelcomeApp'));
const NotepadApp = lazy(() => import('@/apps/NotepadApp'));
const CalculatorApp = lazy(() => import('@/apps/CalculatorApp'));
const SettingsApp = lazy(() => import('@/apps/SettingsApp'));
const BrowserApp = lazy(() => import('@/apps/BrowserApp'));
const FilesApp = lazy(() => import('@/apps/FilesApp'));
export interface AppConfig {
  id: string;
  title: string;
  icon: React.ReactNode;
  component: React.LazyExoticComponent<React.ComponentType>;
}
export const APPS: AppConfig[] = [
  {
    id: 'welcome',
    title: 'Welcome',
    icon: <Info className="w-5 h-5" />,
    component: WelcomeApp,
  },
  {
    id: 'notepad',
    title: 'Notepad',
    icon: <FileText className="w-5 h-5" />,
    component: NotepadApp,
  },
  {
    id: 'calculator',
    title: 'Calculator',
    icon: <Calculator className="w-5 h-5" />,
    component: CalculatorApp,
  },
  {
    id: 'browser',
    title: 'Browser',
    icon: <Globe className="w-5 h-5" />,
    component: BrowserApp,
  },
  {
    id: 'files',
    title: 'Explorer',
    icon: <FolderOpen className="w-5 h-5" />,
    component: FilesApp,
  },
  {
    id: 'settings',
    title: 'Settings',
    icon: <Settings className="w-5 h-5" />,
    component: SettingsApp,
  }
];
export const DESKTOP_SHORTCUTS = [
  { appId: 'welcome', title: 'Welcome', icon: <Info className="w-10 h-10 text-blue-400" /> },
  { appId: 'files', title: 'This PC', icon: <FolderOpen className="w-10 h-10 text-emerald-400" /> },
  { appId: 'browser', title: 'Browser', icon: <Globe className="w-10 h-10 text-blue-500" /> },
  { appId: 'notepad', title: 'Notepad', icon: <FileText className="w-10 h-10 text-yellow-400" /> },
  { appId: 'calculator', title: 'Calculator', icon: <Calculator className="w-10 h-10 text-orange-400" /> },
  { appId: 'settings', title: 'Settings', icon: <Settings className="w-10 h-10 text-slate-400" /> }
];