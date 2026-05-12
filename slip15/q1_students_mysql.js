// Q1: Select all records from students table
// Run: node q1_students_mysql.js
// Setup: npm install mysql2
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost', user: 'root', password: '', database: 'schooldb'
});

db.connect(err => {
  if (err) { console.error('Error:', err); return; }
  console.log('MySQL connected.');

  db.query(`CREATE TABLE IF NOT EXISTS students (
    id     INT AUTO_INCREMENT PRIMARY KEY,
    name   VARCHAR(100),
    branch VARCHAR(100),
    marks  INT,
    email  VARCHAR(100)
  )`, () => {
    db.query(`INSERT IGNORE INTO students VALUES
      (1,'Aakash Patil',   'CS', 85, 'aakash@mail.com'),
      (2,'Bhavana Sharma', 'IT', 78, 'bhavana@mail.com'),
      (3,'Chetan More',    'CS', 92, 'chetan@mail.com')`, () => {
      db.query('SELECT * FROM students', (err, rows) => {
        console.log('All Students:');
        console.table(rows);
        db.end();
      });
    });
  });
});