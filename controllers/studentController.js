const db = require('../utils/database');

const addEntries = (req, res) => {
let {email,name} = req.body;

const insertQuery = 'INSERT INTO students (email, name) VALUES (?, ?)';
db.execute(insertQuery, [email, name], (err, results) => {
  if (err) {
    return res.status(500).json({ error: err.message });
  }
  res.status(201).json({ message: 'Student added successfully', studentId: results.insertId });

});

}

const updateEntries = (req, res) => {
  // Implementation for updating entries will go here
  const {id} = req.params;
  const {name} = req.body;
    const updateQuery = 'UPDATE students SET name = ? WHERE id = ?';
    db.execute(updateQuery, [name, id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      } else if (results.affectedRows === 0) {
        return res.status(404).json({ message: 'Student not found' });
      } else {
        return res.status(200).json({ message: 'Student updated successfully' });
      }         
    });
}

const deleteEntries = (req, res) => {
  const { id } = req.params;    
    const deleteQuery = 'DELETE FROM students WHERE id = ?';
    db.execute(deleteQuery, [id], (err, results) => {
      if (err) {
        return res.status(500).json({ error: err.message });    
        } else if (results.affectedRows === 0) {
        return res.status(404).json({ message: 'Student not found' });
        } else {
        return res.status(200).json({ message: 'Student deleted successfully' });
        }
    });
}

module.exports = {addEntries , updateEntries , deleteEntries};