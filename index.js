const express = require('express');
const app = express();
const db = require('./utils/database.js');
const studentRoutes = require('./routes/studentsRoutes.js');

app.use(express.json());
app.use('/students', studentRoutes);

app.get('/', (req, res) => {
  res.send('Express + MySQL Server Running');
});

app.listen(4000, () => {
  console.log('Server running on port 4000');
});