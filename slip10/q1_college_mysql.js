// Q1: Create college database and table in MySQL using Node.js
// Run: node q1_college_mysql.js
// Setup: npm install mysql2
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost', user: 'root', password: ''
});

db.connect(err => {
  if (err) { console.error('Connection Error:', err); return; }
  console.log('MySQL connected.');

  db.query('CREATE DATABASE IF NOT EXISTS collegedb', (err) => {
    if (err) throw err;
    console.log('Database "collegedb" created.');

    db.query('USE collegedb', () => {
      db.query(`CREATE TABLE IF NOT EXISTS Department (
        dept_id   INT AUTO_INCREMENT PRIMARY KEY,
        dept_name VARCHAR(100) NOT NULL,
        hod       VARCHAR(100),
        students  INT
      )`, (err) => {
        if (err) throw err;
        console.log('Table "Department" created.');

        db.query(`INSERT INTO Department (dept_name, hod, students) VALUES
          ('Computer Science', 'Dr. Sharma', 120),
          ('Electronics',      'Dr. Patil',   90),
          ('Mechanical',       'Dr. Joshi',  110)`, (err) => {
          if (err) throw err;
          console.log('Sample records inserted.');

          db.query('SELECT * FROM Department', (err, rows) => {
            if (err) throw err;
            console.log('All Departments:');
            console.table(rows);
            db.end();
          });
        });
      });
    });
  });
});