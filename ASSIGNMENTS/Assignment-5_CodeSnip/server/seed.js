import 'dotenv/config';
import mongoose from 'mongoose';
import Snippet from './models/Snippet.js';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/codesnipDB';

const starterSnippets = [
{
    title: 'Express Server Starter',
    language: 'javascript',
    subject: 'FSD Lab',
    tags: ['express', 'node', 'backend', 'starter'],
    description: 'Minimal Node + Express API server with CORS and JSON parsing.',
    isFavorite: true,
    copies: 14,
    code: `import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || {{PORT}};

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ message: '{{APP_NAME}} is running!' }));

app.listen(PORT, () => console.log(\`Server on http://localhost:\${PORT}\`));`,
  },
  {
    title: 'Mongoose Connect & Model',
    language: 'javascript',
    subject: 'FSD Lab',
    tags: ['mongodb', 'mongoose', 'schema', 'database'],
    description: 'Connect to MongoDB and define a simple Mongoose schema/model.',
    isFavorite: true,
    copies: 11,
    code: `import mongoose from 'mongoose';

await mongoose.connect('mongodb://127.0.0.1:27017/{{DB_NAME}}');
console.log('MongoDB Connected');

const {{MODEL_VAR}}Schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('{{MODEL}}', {{MODEL_VAR}}Schema);`,
  },
  {
    title: 'Express REST CRUD Routes',
    language: 'javascript',
    subject: 'FSD Lab',
    tags: ['rest', 'crud', 'express', 'api'],
    description: 'Standard GET, POST, PUT, DELETE routes for any Mongoose model.',
    isFavorite: true,
    copies: 18,
    code: `app.get('/{{ROUTE}}', async (req, res) => {
  res.json(await {{MODEL}}.find());
});

app.post('/{{ROUTE}}', async (req, res) => {
  const item = await {{MODEL}}.create(req.body);
  res.status(201).json(item);
});

app.put('/{{ROUTE}}/:id', async (req, res) => {
  const item = await {{MODEL}}.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
});

app.delete('/{{ROUTE}}/:id', async (req, res) => {
  await {{MODEL}}.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted successfully' });
});`,
  },
  {
    title: 'React Fetch Data (useEffect)',
    language: 'javascript',
    subject: 'Web UI',
    tags: ['react', 'hooks', 'fetch', 'api'],
    description: 'Fetch JSON data on mount with loading and error handling.',
    isFavorite: false,
    copies: 9,
    code: `import { useEffect, useState } from 'react';

export function useFetchData() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('{{API_URL}}')
      .then((res) => res.json())
      .then((json) => setData(json))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading };
}`,
  },
  {
    title: 'React Live Search Filter',
    language: 'javascript',
    subject: 'Web UI',
    tags: ['react', 'search', 'filter', 'state'],
    description: 'Case-insensitive real-time search filter over any list.',
    isFavorite: false,
    copies: 7,
    code: `const [query, setQuery] = useState('');

const filtered = items.filter((item) =>
  item.{{FIELD}}.toLowerCase().includes(query.toLowerCase())
);

return (
  <>
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search..."
    />
    {filtered.map((item) => <div key={item.id}>{item.{{FIELD}}}</div>)}
  </>
);`,
  },
  {
    title: 'JWT Auth Middleware (Express)',
    language: 'javascript',
    subject: 'FSD Lab',
    tags: ['auth', 'jwt', 'security', 'middleware'],
    description: 'Protect private routes by verifying a Bearer JWT token.',
    isFavorite: false,
    copies: 6,
    code: `import jwt from 'jsonwebtoken';

export function protect(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) return res.status(401).json({ message: 'No token provided' });

  try {
    req.user = jwt.verify(token, process.env.{{JWT_SECRET_VAR}});
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
}`,
  },
  {
    title: 'C++ Binary Search',
    language: 'cpp',
    subject: 'DSA',
    tags: ['dsa', 'binary-search', 'cpp', 'interview'],
    description: 'Classic O(log n) binary search on a sorted vector.',
    isFavorite: true,
    copies: 12,
    code: `#include <vector>
using namespace std;

int binarySearch(const vector<int>& arr, int target) {
    int left = 0, right = (int)arr.size() - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
  },
  {
    title: 'C++ BFS Graph Traversal',
    language: 'cpp',
    subject: 'DSA',
    tags: ['dsa', 'bfs', 'graph', 'queue'],
    description: 'Breadth-First Search using an adjacency list and queue.',
    isFavorite: false,
    copies: 5,
    code: `#include <vector>
#include <queue>
using namespace std;

void bfs(int start, const vector<vector<int>>& adj, vector<bool>& vis) {
    queue<int> q;
    vis[start] = true;
    q.push(start);

    while (!q.empty()) {
        int node = q.front();
        q.pop();
        for (int next : adj[node]) {
            if (!vis[next]) {
                vis[next] = true;
                q.push(next);
            }
        }
    }
}`,
  },
  {
    title: 'Python Flask Quick API',
    language: 'python',
    subject: 'FSD Lab',
    tags: ['python', 'flask', 'api', 'backend'],
    description: 'Minimal JSON API endpoint using Flask.',
    isFavorite: false,
    copies: 4,
    code: `from flask import Flask, jsonify

app = Flask(__name__)

@app.route('/api/{{ENDPOINT}}')
def hello():
    return jsonify({"message": "Hello from {{APP_NAME}}!"})

if __name__ == '__main__':
    app.run(port={{PORT}}, debug=True)`,
  },
  {
    title: 'SQL Essential Queries',
    language: 'sql',
    subject: 'DBMS',
    tags: ['sql', 'dbms', 'queries', 'joins'],
    description: 'Quick SELECT, JOIN, GROUP BY, and ORDER BY exam cheat sheet.',
    isFavorite: false,
    copies: 8,
    code: `-- Filter & sort
SELECT name, marks FROM {{TABLE}} WHERE marks >= 75 ORDER BY marks DESC;

-- Count per group
SELECT dept, COUNT(*) AS total FROM {{TABLE}} GROUP BY dept HAVING COUNT(*) > 5;

-- Inner join
SELECT s.name, c.title
FROM students s
INNER JOIN courses c ON s.course_id = c.id;`,
  },
  {
    title: 'CSS Center Anything (Flexbox)',
    language: 'css',
    subject: 'Web UI',
    tags: ['css', 'flexbox', 'center', 'layout'],
    description: 'Clean 4-line Flexbox snippet to center a card or modal.',
    isFavorite: false,
    copies: 10,
    code: `.{{CLASS_NAME}} {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}`,
  },
  {
    title: 'Git Daily Commands Cheat Sheet',
    language: 'bash',
    subject: 'Git & CLI',
    tags: ['git', 'github', 'cli', 'commands'],
    description: 'Most-used daily Git commands for staging, branching, and syncing.',
    isFavorite: false,
    copies: 15,
    code: `git status
git add .
git commit -m "{{MESSAGE}}"
git push origin {{BRANCH}}

# Create & switch to new branch
git checkout -b {{NEW_BRANCH}}

# Undo last commit (keep changes)
git reset --soft HEAD~1`,
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    await Snippet.deleteMany({});
    await Snippet.insertMany(starterSnippets);
    console.log(`Seeded ${starterSnippets.length} commonly used snippets!`);
  } catch (err) {
    console.error('Seed failed:', err.message);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
