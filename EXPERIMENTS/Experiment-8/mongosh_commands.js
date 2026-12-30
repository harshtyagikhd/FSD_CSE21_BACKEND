// Equivalent mongosh shell commands for studentDB.students

use('studentDB');

// 1. Insert 5 student records
db.students.insertMany([
  { name: 'Harsh Tyagi', rollno: 2500320100534, course: 'CSE-21', age: 20 },
  { name: 'Aman Verma', rollno: 2500320100501, course: 'CSE-21', age: 22 },
  { name: 'Riya Sharma', rollno: 2500320100502, course: 'CSE-21', age: 21 },
  { name: 'Karan Singh', rollno: 2500320100503, course: 'IT', age: 19 },
  { name: 'Neha Gupta', rollno: 2500320100504, course: 'CSE-21', age: 23 },
]);

// 2. Find all students older than 20
db.students.find({ age: { $gt: 20 } });

// 3. Update a student's age using $set
db.students.updateOne({ name: 'Harsh Tyagi' }, { $set: { age: 21 } });

// 4. Delete one student
db.students.deleteOne({ name: 'Karan Singh' });
