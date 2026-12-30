import { Code2, Plus, Download, Upload, Sun, Moon } from 'lucide-react';
import { useRef } from 'react';

export default function Navbar({ theme, onToggleTheme, onNew, onExport, onImport }) {
  const fileRef = useRef(null);

  return (
    <header className="navbar">
      <a href="/" className="brand">
        <span className="brand-icon"><Code2 size={20} /></span>
        <div>
          <h1>CodeSnip</h1>
          <p>Smart Reusable Code Vault &bull; CSE-21</p>
        </div>
      </a>

      <div className="nav-actions">
        <button className="btn btn-ghost" onClick={onExport} title="Export JSON backup">
          <Download size={16} /> <span>Export</span>
        </button>
        <button className="btn btn-ghost" onClick={() => fileRef.current?.click()} title="Import JSON backup">
          <Upload size={16} /> <span>Import</span>
        </button>
        <input
          ref={fileRef}
          type="file"
          accept=".json"
          hidden
          onChange={(e) => {
            if (e.target.files?.[0]) onImport(e.target.files[0]);
            e.target.value = '';
          }}
        />
        <button className="btn btn-ghost icon-only" onClick={onToggleTheme} title="Toggle theme">
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <button className="btn btn-primary" onClick={onNew}>
          <Plus size={16} /> <span>New Snippet</span>
        </button>
      </div>
    </header>
  );
}
