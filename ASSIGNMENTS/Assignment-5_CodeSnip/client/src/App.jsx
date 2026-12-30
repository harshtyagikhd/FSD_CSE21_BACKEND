import { useEffect, useRef, useState } from 'react';
import { Search, Star } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import StatsBar from './components/StatsBar.jsx';
import SnippetCard from './components/SnippetCard.jsx';
import SnippetModal from './components/SnippetModal.jsx';
import SharedView from './pages/SharedView.jsx';
import {
  getSnippets, createSnippet, updateSnippet,
  toggleFavorite, toggleMemorized, recordCopy, deleteSnippet, importSnippets,
} from './api.js';

const LANGUAGES = ['All', 'javascript', 'cpp', 'python', 'sql', 'css', 'html', 'bash'];
const SUBJECTS = ['All', 'FSD Lab', 'DSA', 'DBMS', 'Web UI', 'Git & CLI', 'Exam Prep'];

export default function App() {
  // Simple share-link routing without react-router: /s/:id
  const shareMatch = window.location.pathname.match(/^\/s\/([a-f0-9]+)$/i);
  if (shareMatch) return <SharedView id={shareMatch[1]} />;

  const [theme, setTheme] = useState(localStorage.getItem('codesnip-theme') || 'dark');
  const [snippets, setSnippets] = useState([]);
  const [allSnippets, setAllSnippets] = useState([]);
  const [search, setSearch] = useState('');
  const [lang, setLang] = useState('All');
  const [subject, setSubject] = useState('All');
  const [favOnly, setFavOnly] = useState(false);
  const [sort, setSort] = useState('default');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState('');
  const searchRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2000);
  };

  const loadData = async () => {
    try {
      setError('');
      const [filtered, all] = await Promise.all([
        getSnippets({ search, lang, subject, favorite: favOnly ? 'true' : '', sort }),
        getSnippets(),
      ]);
      setSnippets(filtered);
      setAllSnippets(all);
    } catch {
      setError('Cannot reach API. Make sure backend server & MongoDB are running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.body.dataset.theme = theme;
    localStorage.setItem('codesnip-theme', theme);
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(loadData, 150);
    return () => clearTimeout(timer);
  }, [search, lang, subject, favOnly, sort]);

  // Keyboard shortcuts: '/' focuses search, 'Esc' closes modal
  useEffect(() => {
    const onKey = (e) => {
      if (((e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'))) {
        e.preventDefault();
        searchRef.current?.focus();
      } else if (e.key === 'Escape') {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleSave = async (data) => {
    if (editing) {
      await updateSnippet(editing._id, data);
      showToast('Snippet updated!');
    } else {
      await createSnippet(data);
      showToast('Snippet saved!');
    }
    setModalOpen(false);
    setEditing(null);
    loadData();
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(allSnippets, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'codesnip-backup.json';
    a.click();
    showToast('Backup exported!');
  };

  const handleImport = async (file) => {
    try {
      const items = JSON.parse(await file.text());
      const res = await importSnippets(items);
      showToast(`Imported ${res.imported} snippets!`);
      loadData();
    } catch {
      showToast('Invalid JSON backup file');
    }
  };

  return (
    <div className="app">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onNew={() => { setEditing(null); setModalOpen(true); }}
        onExport={handleExport}
        onImport={handleImport}
      />

      <main className="container">
        <StatsBar allSnippets={allSnippets} />

        <section className="toolbar">
          <div className="search-box">
            <Search size={16} />
            <input
              ref={searchRef}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, tag, or code... (press /)"
            />
          </div>

          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            {SUBJECTS.map((s) => <option key={s} value={s}>Folder: {s}</option>)}
          </select>

          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Sort: Favorites first</option>
            <option value="popular">Sort: Most Copied</option>
            <option value="newest">Sort: Newest</option>
          </select>

          <button
            className={`btn btn-ghost ${favOnly ? 'fav-pill-active' : ''}`}
            onClick={() => setFavOnly((f) => !f)}
          >
            <Star size={14} fill={favOnly ? 'currentColor' : 'none'} /> Favorites
          </button>
        </section>

        <div className="pill-bar">
          {LANGUAGES.map((l) => (
            <button
              key={l}
              className={`pill ${lang === l ? 'active' : ''}`}
              onClick={() => setLang(l)}
            >
              {l}
            </button>
          ))}
        </div>

        {error && <div className="error-box">{error}</div>}
        {loading ? (
          <p className="empty-state">Loading snippets...</p>
        ) : snippets.length === 0 ? (
          <div className="empty-state">
            <p>No matching snippets found. Click "+ New Snippet" to add one!</p>
            {(search || lang !== 'All' || subject !== 'All' || favOnly) && (
              <button className="btn btn-ghost" onClick={() => { setSearch(''); setLang('All'); setSubject('All'); setFavOnly(false); }}>
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <section className="grid">
            {snippets.map((snippet) => (
              <SnippetCard
                key={snippet._id}
                snippet={snippet}
                theme={theme}
                onCopy={async (id) => { await recordCopy(id); loadData(); }}
                onFavorite={async (id) => { await toggleFavorite(id); loadData(); }}
                onMemorized={async (id) => { await toggleMemorized(id); loadData(); }}
                onEdit={(item) => { setEditing(item); setModalOpen(true); }}
                onDelete={async (id) => {
                  await deleteSnippet(id);
                  showToast('Snippet deleted');
                  loadData();
                }}
                onToast={showToast}
              />
            ))}
          </section>
        )}
      </main>

      <footer className="footer">
        CodeSnip &bull; Built by Harsh Tyagi (Roll No: 2500320100534, CSE-21) &bull; MERN Stack Project
      </footer>

      {modalOpen && (
        <SnippetModal
          initial={editing}
          onClose={() => { setModalOpen(false); setEditing(null); }}
          onSave={handleSave}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
