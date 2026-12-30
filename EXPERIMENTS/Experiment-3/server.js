import http from 'http';

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/plain',
    'X-Student-Name': 'Harsh Tyagi',
    'X-Roll-No': '2500320100534',
    'X-Class': 'CSE-21',
  });
  res.end('Hello World\n');
});

server.listen(PORT, () => {
  console.log(`HTTP server running at http://localhost:${PORT}/`);
});
