// Q1: Create student database and table in MySQL
// Run: node q1_student_mysql.js
// Setup: npm install mysql2
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost', user: 'root', password: ''
});

db.connect(err => {
  if (err) { console.error('Error:', err); return; }
  console.log('MySQL connected.');

  db.query('CREATE DATABASE IF NOT EXISTS studentdb', () => {
    console.log('Database "studentdb" created.');
    db.query('USE studentdb', () => {
      db.query(`CREATE TABLE IF NOT EXISTS Student (
        roll_no  INT PRIMARY KEY,
        name     VARCHAR(100) NOT NULL,
        branch   VARCHAR(100),
        semester INT,
        marks    DECIMAL(5,2),
        email    VARCHAR(100)
      )`, () => {
        console.log('Table "Student" created.');
        db.query(`INSERT IGNORE INTO Student VALUES
          (1, 'Aakash Patil',   'Computer Science', 2, 85.5, 'aakash@mail.com'),
          (2, 'Bhavana Sharma', 'IT',                2, 78.0, 'bhavana@mail.com'),
          (3, 'Chetan More',    'Computer Science', 2, 91.0, 'chetan@mail.com')`, () => {
          console.log('Records inserted.');
          db.query('SELECT * FROM Student', (err, rows) => {
            console.log('All Students:');
            console.table(rows);
            db.end();
          });
        });
      });
    });
  });
});