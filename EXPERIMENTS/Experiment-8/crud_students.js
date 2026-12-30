import 'dotenv/config';
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);

try {
  await client.connect();
  const db = client.db('studentDB');
  const students = db.collection('students');

  // Clear previous test run so output stays predictable
  await students.deleteMany({});

  // 1. Insert 5 student records
  const insertResult = await students.insertMany([
    { name: 'Harsh Tyagi', rollno: 2500320100534, course: 'CSE-21', age: 20 },
    { name: 'Aman Verma', rollno: 2500320100501, course: 'CSE-21', age: 22 },
    { name: 'Riya Sharma', rollno: 2500320100502, course: 'CSE-21', age: 21 },
    { name: 'Karan Singh', rollno: 2500320100503, course: 'IT', age: 19 },
    { name: 'Neha Gupta', rollno: 2500320100504, course: 'CSE-21', age: 23 },
  ]);
  console.log(`1. Inserted ${insertResult.insertedCount} student records.`);

  // 2. Find all students older than 20
  const olderThan20 = await students.find({ age: { $gt: 20 } }).toArray();
  console.log('2. Students older than 20:', olderThan20);

  // 3. Update a student's age using $set
  await students.updateOne({ name: 'Harsh Tyagi' }, { $set: { age: 21 } });
  const updatedStudent = await students.findOne({ name: 'Harsh Tyagi' });
  console.log('3. Updated student using $set:', updatedStudent);

  // 4. Delete one student
  await students.deleteOne({ name: 'Karan Singh' });
  const remainingCount = await students.countDocuments();
  console.log(`4. Deleted 1 student. Remaining records: ${remainingCount}`);
} catch (err) {
  console.error('MongoDB operation failed:', err.message);
  process.exitCode = 1;
} finally {
  await client.close();
}
