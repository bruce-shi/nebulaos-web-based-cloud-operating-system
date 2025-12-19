import React, { useState } from 'react';
import { Globe, ArrowLeft, ArrowRight, RotateCw, Home, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
export default function BrowserApp() {
  const [url, setUrl] = useState('https://www.wikipedia.org');
  const [inputVal, setInputVal] = useState(url);
  const navigate = (e?: React.FormEvent) => {
    e?.preventDefault();
    let targetUrl = inputVal;
    if (!targetUrl.startsWith('http')) {
      targetUrl = `https://${targetUrl}`;
    }
    setUrl(targetUrl);
    setInputVal(targetUrl);
  };
  return (
    <div className="flex flex-col h-full bg-white text-black">
      {/* Browser Nav Bar */}
      <div className="flex items-center gap-3 p-2 bg-gray-100 border-b border-gray-300">
        <div className="flex items-center gap-1">
          <button className="p-1.5 hover:bg-gray-200 rounded-md transition-colors text-gray-500">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-gray-200 rounded-md transition-colors text-gray-500">
            <ArrowRight className="w-4 h-4" />
          </button>
          <button onClick={() => setUrl(url)} className="p-1.5 hover:bg-gray-200 rounded-md transition-colors text-gray-500">
            <RotateCw className="w-4 h-4" />
          </button>
          <button onClick={() => { setUrl('https://www.google.com'); setInputVal('https://www.google.com'); }} className="p-1.5 hover:bg-gray-200 rounded-md transition-colors text-gray-500">
            <Home className="w-4 h-4" />
          </button>
        </div>
        <form onSubmit={navigate} className="flex-1 flex items-center bg-white border border-gray-300 rounded-full px-3 py-1 gap-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-400 focus-within:border-transparent transition-all">
          <Search className="w-3.5 h-3.5 text-gray-400" />
          <input 
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="flex-1 text-xs outline-none bg-transparent"
          />
        </form>
        <div className="flex items-center gap-2 px-2">
          <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-[10px] text-white font-bold">
            G
          </div>
        </div>
      </div>
      {/* Quick Access */}
      {url === '' && (
        <div className="flex-1 flex flex-col items-center justify-center gap-8 bg-gray-50">
          <div className="flex flex-col items-center gap-2">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Globe className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Nebula Browser</h2>
          </div>
          <div className="grid grid-cols-4 gap-6">
            {['Google', 'Wikipedia', 'GitHub', 'Reddit'].map(site => (
              <button 
                key={site}
                onClick={() => {
                  const u = `https://www.${site.toLowerCase()}.com`;
                  setUrl(u); setInputVal(u);
                }}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="w-12 h-12 bg-white border border-gray-200 rounded-xl shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                  <span className="text-lg font-bold text-blue-600">{site[0]}</span>
                </div>
                <span className="text-[10px] font-medium text-gray-500">{site}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Iframe View */}
      {url !== '' && (
        <div className="flex-1 relative bg-white">
          <iframe 
            src={url} 
            className="w-full h-full border-none"
            title="Browser"
          />
        </div>
      )}
    </div>
  );
}