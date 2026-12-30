import 'dotenv/config';
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error('MONGODB_URI is not set. Create a .env file from .env.example.');
  process.exitCode = 1;
} else {
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const database = client.db('fsd');
    await database.command({ ping: 1 });
    console.log(`Connected to MongoDB database "${database.databaseName}".`);
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}
