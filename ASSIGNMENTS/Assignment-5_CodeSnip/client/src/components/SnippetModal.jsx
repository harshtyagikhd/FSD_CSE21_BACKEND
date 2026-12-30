import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const LANGUAGES = ['javascript', 'cpp', 'python', 'sql', 'html', 'css', 'bash'];
const SUBJECTS = ['FSD Lab', 'DSA', 'DBMS', 'Web UI', 'Git & CLI', 'Exam Prep'];

export default function SnippetModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState({
    title: '',
    language: 'javascript',
    subject: 'FSD Lab',
    tags: '',
    description: '',
    code: '',
  });

  useEffect(() => {
    if (initial) {
      setForm({
        title: initial.title || '',
        language: initial.language || 'javascript',
        subject: initial.subject || 'FSD Lab',
        tags: (initial.tags || []).join(', '),
        description: initial.description || '',
        code: initial.code || '',
      });
    }
  }, [initial]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...form,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{initial ? 'Edit Snippet' : 'Add New Snippet'}</h2>
          <button className="icon-btn" onClick={onClose}><X size={18} /></button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <label>Title *</label>
          <input
            required
            placeholder="e.g. Express JWT Middleware"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <div className="form-row">
            <div>
              <label>Language *</label>
              <select value={form.language} onChange={(e) => setForm({ ...form, language: e.target.value })}>
                {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label>Subject / Folder</label>
              <select value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <label>Tags (comma separated)</label>
          <input
            placeholder="express, auth, middleware"
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
          />

          <label>Short Description</label>
          <input
            placeholder="What does this snippet do?"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <label>Code * <span className="hint">(Tip: use {'{{PORT}}'} or {'{{NAME}}'} for Smart Fill!)</span></label>
          <textarea
            required
            rows={8}
            placeholder="Paste your reusable code here..."
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value })}
          />

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">{initial ? 'Update Snippet' : 'Save Snippet'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
