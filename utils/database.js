let mysql = require('mysql2');               

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Pratiksha@18',
  database: 'Testdb'
});

db.connect((err) => {
  if (err) {
    console.error('MySQL connection failed:', err.message);
    return;
  }
  const creationQuery = `CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100)
  )`;
    db.execute(creationQuery, (err) => {
      if (err) {
        console.error('Error creating table:', err.message);
      }
      console.log('student table created!')
    });
  console.log('MySQL connected');
});

module.exports = db;