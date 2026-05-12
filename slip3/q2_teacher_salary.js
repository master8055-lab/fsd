// Q2: Select all Teachers with salary > 20000
// Run: node q2_teacher_salary.js
// Setup: npm install mysql2
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost', user: 'root', password: '', database: 'schooldb'
});

db.connect(err => {
  if (err) { console.error('DB Error:', err); return; }
  console.log('MySQL connected.');

  db.query(`CREATE TABLE IF NOT EXISTS Teacher (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    subject VARCHAR(100),
    salary DECIMAL(10,2)
  )`, () => {
    db.query("INSERT IGNORE INTO Teacher VALUES (1,'Mr. Sharma','Maths',25000),(2,'Ms. Patil','Science',18000),(3,'Mr. Kulkarni','English',30000)", () => {
      db.query('SELECT * FROM Teacher WHERE salary > 20000', (err, rows) => {
        if (err) { console.error(err); return; }
        console.log('Teachers with salary > 20000:');
        console.table(rows);
        db.end();
      });
    });
  });
});