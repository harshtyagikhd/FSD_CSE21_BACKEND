import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

let users = [
  { id: 1, name: 'Harsh Tyagi', email: 'harshtyagikhd@gmail.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
];

// GET - fetch all users
app.get('/users', (req, res) => {
  res.json(users);
});

// GET - fetch one user by ID
app.get('/users/:id', (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id, 10));
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
});

// POST - create a new user
app.post('/users', (req, res) => {
  const newUser = {
    id: users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1,
    name: req.body.name,
    email: req.body.email,
  };
  users.push(newUser);
  res.status(201).json(newUser);
});

// PUT - update a user by ID
app.put('/users/:id', (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id, 10));
  if (!user) return res.status(404).json({ message: 'User not found' });
  user.name = req.body.name ?? user.name;
  user.email = req.body.email ?? user.email;
  res.json({ message: 'User updated successfully', user });
});

// DELETE - delete a user by ID
app.delete('/users/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const exists = users.some((u) => u.id === id);
  if (!exists) return res.status(404).json({ message: 'User not found' });
  users = users.filter((u) => u.id !== id);
  res.json({ message: 'User deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
