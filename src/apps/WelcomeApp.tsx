import React from 'react';
import { Sparkles, Terminal, Shield, Zap } from 'lucide-react';
export default function WelcomeApp() {
  return (
    <div className="p-8 h-full bg-gradient-to-b from-blue-500/10 to-purple-500/10 rounded-lg">
      <div className="max-w-md mx-auto space-y-8">
        <header className="text-center space-y-2">
          <div className="inline-block p-3 bg-blue-500 rounded-2xl mb-4 shadow-lg shadow-blue-500/20">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">NebulaOS v1.0</h1>
          <p className="text-muted-foreground">The future of web-based environments.</p>
        </header>
        <div className="grid grid-cols-1 gap-4">
          <Feature 
            icon={<Terminal className="w-5 h-5 text-blue-400" />}
            title="Window Management"
            desc="Fully functional multi-window environment with drag & drop."
          />
          <Feature 
            icon={<Shield className="w-5 h-5 text-green-400" />}
            title="Privacy First"
            desc="Everything stays in your browser. No server persistence."
          />
          <Feature 
            icon={<Zap className="w-5 h-5 text-yellow-400" />}
            title="Lightning Fast"
            desc="Optimized rendering using React and Framer Motion."
          />
        </div>
        <footer className="text-center text-xs text-muted-foreground pt-4 border-t border-white/10">
          Cloud-native OS interface demo. Built with Shadcn/UI.
        </footer>
      </div>
    </div>
  );
}
function Feature({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="flex gap-4 p-4 bg-white/5 border border-white/5 rounded-xl">
      <div className="mt-1">{icon}</div>
      <div>
        <h4 className="text-sm font-semibold">{title}</h4>
        <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}