import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import snippetRoutes from '../server/routes/snippetRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());

let isConnected = false;
async function connectDB() {
  if (isConnected) return;
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error('MONGODB_URI is not set');
  await mongoose.connect(uri);
  isConnected = true;
}

app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({ message: 'Database connection error', error: err.message });
  }
});

app.get('/api', (req, res) => res.json({ app: 'CodeSnip API', status: 'running' }));
app.use('/api/snippets', snippetRoutes);

export default app;
