const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/StudentDB';

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  rollno: { type: Number, required: true },
});

const Student = mongoose.model('Student', studentSchema);

app.post('/add-student', async (req, res) => {
  try {
    const student = new Student({
      name: req.body.name,
      email: req.body.email,
      rollno: Number(req.body.rollno),
    });
    await student.save();
    res.send('Student saved successfully!');
  } catch (err) {
    res.status(500).send('Error saving student');
  }
});

app.get('/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching students' });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
