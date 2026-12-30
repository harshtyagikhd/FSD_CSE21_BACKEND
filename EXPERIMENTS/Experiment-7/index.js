import 'dotenv/config';
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const dbName = 'studentDB';
const collectionName = 'students';

const client = new MongoClient(uri);

try {
  await client.connect();
  const db = client.db(dbName);

  const existing = await db.listCollections({ name: collectionName }).toArray();
  if (existing.length === 0) {
    await db.createCollection(collectionName);
    console.log(`Created collection "${collectionName}" in database "${dbName}".`);
  } else {
    console.log(`Collection "${collectionName}" already exists in database "${dbName}".`);
  }

  await db.command({ ping: 1 });
  console.log(`Connected and verified "${dbName}.${collectionName}" successfully!`);
} catch (error) {
  console.error('MongoDB setup failed:', error.message);
  process.exitCode = 1;
} finally {
  await client.close();
}
