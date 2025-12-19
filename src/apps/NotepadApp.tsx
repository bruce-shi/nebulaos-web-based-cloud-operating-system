import React, { useState, useEffect } from 'react';
import { Save, FilePlus, Download } from 'lucide-react';
export default function NotepadApp() {
  const [content, setContent] = useState(() => {
    return localStorage.getItem('nebula-notepad-content') || '';
  });
  useEffect(() => {
    localStorage.setItem('nebula-notepad-content', content);
  }, [content]);
  const handleNew = () => {
    if (confirm('Are you sure? Unsaved changes will be lost.')) {
      setContent('');
    }
  };
  const handleSave = () => {
    localStorage.setItem('nebula-notepad-content', content);
    alert('Content saved to local storage.');
  };
  return (
    <div className="flex flex-col h-full text-foreground">
      <div className="flex items-center gap-2 p-2 border-b border-white/5 bg-white/5">
        <button onClick={handleNew} className="p-1.5 hover:bg-white/10 rounded flex items-center gap-2 text-xs">
          <FilePlus className="w-3.5 h-3.5" /> New
        </button>
        <button onClick={handleSave} className="p-1.5 hover:bg-white/10 rounded flex items-center gap-2 text-xs">
          <Save className="w-3.5 h-3.5" /> Save
        </button>
        <div className="w-px h-4 bg-white/10 mx-1" />
        <span className="text-[10px] text-muted-foreground uppercase tracking-widest ml-auto px-2">
          Plain Text Editor
        </span>
      </div>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="flex-1 p-4 bg-transparent outline-none resize-none font-mono text-sm leading-relaxed"
        placeholder="Start typing..."
        spellCheck={false}
      />
    </div>
  );
}