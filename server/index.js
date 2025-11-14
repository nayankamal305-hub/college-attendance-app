const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb+srv://your-db-url', { useNewUrlParser: true, useUnifiedTopology: true });

const UserSchema = new mongoose.Schema({
  name: String,
  role: String, // student/teacher/admin
  email: String,
  passwordHash: String
});
const AttendanceSchema = new mongoose.Schema({
  userId: String,
  subjectId: String,
  date: String,
  status: String
});
const ClassroomSchema = new mongoose.Schema({
  subjectId: String,
  teacherId: String,
  location: { latitude: Number, longitude: Number, radius: Number },
  time: { start: String, end: String }
});

const User = mongoose.model('User', UserSchema);
const Attendance = mongoose.model('Attendance', AttendanceSchema);
const Classroom = mongoose.model('Classroom', ClassroomSchema);

app.post('/register', async (req, res) => {
  // Create user. Hash password client-side ideally.
  const user = new User(req.body);
  await user.save();
  res.json(user);
});

app.post('/login', async (req, res) => {
  // Compare hash
  const user = await User.findOne({ email: req.body.email });
  if (!user || user.passwordHash !== req.body.passwordHash) return res.status(401).send('Unauthorized');
  res.json(user);
});

app.post('/attendance', async (req, res) => {
  // Save attendance
  const att = new Attendance(req.body);
  await att.save();
  res.json(att);
});

app.get('/export', async (req, res) => {
  // Export as JSON (could use CSV package)
  const records = await Attendance.find({});
  res.json(records);
});

app.post('/setclassroom', async (req, res) => {
  // Teacher sets geofence, class times
  const c = new Classroom(req.body);
  await c.save();
  res.json(c);
});

app.listen(4000, () => console.log('Server running on 4000'));
