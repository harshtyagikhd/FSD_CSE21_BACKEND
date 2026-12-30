import { useEffect, useMemo, useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { ArrowLeft, Copy, Check, Download, Sparkles } from 'lucide-react';
import { getSnippetById, getPlaceholders, fillPlaceholders, downloadAsFile, recordCopy } from '../api.js';

export default function SharedView({ id }) {
  const [snippet, setSnippet] = useState(null);
  const [error, setError] = useState('');
  const [vars, setVars] = useState({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    getSnippetById(id)
      .then(setSnippet)
      .catch(() => setError('Snippet not found or deleted.'));
  }, [id]);

  const placeholders = useMemo(() => getPlaceholders(snippet?.code || ''), [snippet]);
  const finalCode = useMemo(() => fillPlaceholders(snippet?.code || '', vars), [snippet, vars]);

  if (error) {
    return (
      <main className="shared-page">
        <p>{error}</p>
        <a href="/" className="btn btn-primary"><ArrowLeft size={15} /> Back to CodeSnip</a>
      </main>
    );
  }

  if (!snippet) return <main className="shared-page"><p>Loading snippet...</p></main>;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(finalCode);
    recordCopy(snippet._id).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <main className="shared-page">
      <a href="/" className="back-link"><ArrowLeft size={15} /> Back to Vault</a>
      <div className="snippet-card">
        <div className="badge-row">
          <span className="badge lang-badge">{snippet.language}</span>
          <span className="badge subject-badge">{snippet.subject}</span>
        </div>
        <h2>{snippet.title}</h2>
        {snippet.description && <p className="card-desc">{snippet.description}</p>}

        {placeholders.length > 0 && (
          <div className="vars-box">
            <div className="vars-label"><Sparkles size={13} /> Smart Fill Variables</div>
            <div className="vars-grid">
              {placeholders.map((key) => (
                <input
                  key={key}
                  placeholder={key}
                  value={vars[key] || ''}
                  onChange={(e) => setVars((prev) => ({ ...prev, [key]: e.target.value }))}
                />
              ))}
            </div>
          </div>
        )}

        <SyntaxHighlighter language={snippet.language} style={vscDarkPlus} customStyle={{ borderRadius: '8px' }}>
          {finalCode}
        </SyntaxHighlighter>

        <div className="card-actions" style={{ marginTop: '14px' }}>
          <button className="btn btn-primary" onClick={handleCopy}>
            {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? 'Copied!' : 'Copy Code'}
          </button>
          <button className="btn btn-ghost" onClick={() => downloadAsFile(snippet, finalCode)}>
            <Download size={15} /> Download
          </button>
        </div>
      </div>
    </main>
  );
}
