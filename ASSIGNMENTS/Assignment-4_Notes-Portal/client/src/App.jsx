import { useState } from 'react';

function App() {
  const [search, setSearch] = useState('');

  const documents = [
    'FSD-Node.pdf',
    'React-Notes.pdf',
    'JavaScript-Notes.pdf',
  ];

  const filteredDocuments = documents.filter((file) =>
    file.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '520px', margin: '40px auto', padding: '24px' }}>
      <h2>FSD Notes Portal</h2>
      <input
        type="text"
        placeholder="Search notes"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: '100%', padding: '10px', marginBottom: '16px', boxSizing: 'border-box' }}
      />

      {filteredDocuments.length === 0 ? (
        <p>No matching notes found.</p>
      ) : (
        filteredDocuments.map((file) => (
          <p key={file} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', border: '1px solid #ddd', borderRadius: '6px' }}>
            <span>{file}</span>
            <a href={`http://localhost:5000/files/${encodeURIComponent(file)}`}>
              Download
            </a>
          </p>
        ))
      )}

      <p style={{ marginTop: '24px', fontSize: '12px', color: '#666' }}>
        Submitted by Harsh Tyagi | Roll No: 2500320100534 | CSE-21
      </p>
    </div>
  );
}

export default App;
