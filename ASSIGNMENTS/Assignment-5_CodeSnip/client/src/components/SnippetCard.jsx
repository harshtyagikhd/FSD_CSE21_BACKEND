import { useMemo, useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import {
  Copy, Check, Star, Share2, Pencil, Trash2,
  Download, FileCode, Eye, EyeOff, CheckCircle2, Sparkles,
} from 'lucide-react';
import { getPlaceholders, fillPlaceholders, downloadAsFile } from '../api.js';

export default function SnippetCard({
  snippet, theme, onCopy, onFavorite, onMemorized, onEdit, onDelete, onToast,
}) {
  const placeholders = useMemo(() => getPlaceholders(snippet.code), [snippet.code]);
  const [vars, setVars] = useState({});
  const [copied, setCopied] = useState(false);
  const [hidden, setHidden] = useState(false); // Exam Prep practice blur mode

  const finalCode = useMemo(() => fillPlaceholders(snippet.code, vars), [snippet.code, vars]);

  const handleCopy = async (asMarkdown = false) => {
    const text = asMarkdown
      ? `\`\`\`${snippet.language}\n${finalCode}\n\`\`\``
      : finalCode;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
    onCopy(snippet._id);
    onToast(asMarkdown ? 'Copied as Markdown!' : 'Code copied!');
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/s/${snippet._id}`;
    await navigator.clipboard.writeText(url);
    onToast('Share link copied!');
  };

  return (
    <article className={`snippet-card ${snippet.memorized ? 'is-memorized' : ''}`}>
      <div className="card-top">
        <div>
          <div className="badge-row">
            <span className="badge lang-badge">{snippet.language}</span>
            <span className="badge subject-badge">{snippet.subject}</span>
            {snippet.memorized && <span className="badge mem-badge">✓ Memorized</span>}
          </div>
          <h3>{snippet.title}</h3>
          {snippet.description && <p className="card-desc">{snippet.description}</p>}
        </div>

        <button
          className={`icon-btn ${snippet.isFavorite ? 'fav-active' : ''}`}
          onClick={() => onFavorite(snippet._id)}
          title="Favorite / Pin"
        >
          <Star size={17} fill={snippet.isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* UNIQUE FEATURE 1: Live {{VARIABLE}} Smart Customizer */}
      {placeholders.length > 0 && (
        <div className="vars-box">
          <div className="vars-label">
            <Sparkles size={13} /> Smart Fill Variables
          </div>
          <div className="vars-grid">
            {placeholders.map((key) => (
              <input
                key={key}
                type="text"
                placeholder={key}
                value={vars[key] || ''}
                onChange={(e) => setVars((prev) => ({ ...prev, [key]: e.target.value }))}
              />
            ))}
          </div>
        </div>
      )}

      {/* UNIQUE FEATURE 2: Exam Prep Practice Blur Mode */}
      <div className={`code-wrap ${hidden ? 'code-blurred' : ''}`}>
        <SyntaxHighlighter
          language={snippet.language === 'bash' ? 'bash' : snippet.language}
          style={theme === 'dark' ? vscDarkPlus : oneLight}
          customStyle={{ margin: 0, borderRadius: '8px', fontSize: '12.5px', maxHeight: '260px' }}
        >
          {finalCode}
        </SyntaxHighlighter>
        {hidden && (
          <button className="reveal-btn" onClick={() => setHidden(false)}>
            <Eye size={16} /> Reveal Code
          </button>
        )}
      </div>

      {snippet.tags?.length > 0 && (
        <div className="tag-row">
          {snippet.tags.map((tag) => (
            <span key={tag} className="tag">#{tag}</span>
          ))}
        </div>
      )}

      <div className="card-footer">
        <span className="copy-stat">{snippet.copies || 0} copies</span>

        <div className="card-actions">
          <button className="btn btn-sm btn-primary" onClick={() => handleCopy(false)}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button className="icon-btn" onClick={() => handleCopy(true)} title="Copy as Markdown">
            <FileCode size={15} />
          </button>
          <button className="icon-btn" onClick={() => downloadAsFile(snippet, finalCode)} title="Download file">
            <Download size={15} />
          </button>
          <button className="icon-btn" onClick={handleShare} title="Copy share link">
            <Share2 size={15} />
          </button>
          <button className="icon-btn" onClick={() => setHidden((h) => !h)} title="Practice mode (blur code)">
            {hidden ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
          <button
            className={`icon-btn ${snippet.memorized ? 'mem-active' : ''}`}
            onClick={() => onMemorized(snippet._id)}
            title="Mark as memorized"
          >
            <CheckCircle2 size={15} />
          </button>
          <button className="icon-btn" onClick={() => onEdit(snippet)} title="Edit">
            <Pencil size={15} />
          </button>
          <button className="icon-btn danger" onClick={() => onDelete(snippet._id)} title="Delete">
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
