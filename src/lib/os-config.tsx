import React, { lazy } from 'react';
import { Info, Settings, Monitor, Calculator } from 'lucide-react';
const WelcomeApp = lazy(() => import('@/apps/WelcomeApp'));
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
  }
];
export const DESKTOP_SHORTCUTS = [
  { appId: 'welcome', title: 'Welcome', icon: <Monitor className="w-10 h-10 text-blue-500" /> }
];