import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

function sendPage(res, file) {
  fs.readFile(path.join(__dirname, 'pages', file), 'utf-8', (err, data) => {
    if (err) return res.status(500).send('Error reading HTML file');
    res.type('html').send(data);
  });
}

app.get('/', (req, res) => sendPage(res, 'home.html'));
app.get('/about', (req, res) => sendPage(res, 'about.html'));
app.get('/contact', (req, res) => sendPage(res, 'contact.html'));

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
