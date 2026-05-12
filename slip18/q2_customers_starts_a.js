// Q2: Select customers whose name starts with 'A'
// Run: node q2_customers_starts_a.js
// Setup: npm install mysql2
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost', user: 'root', password: '', database: 'shopdb'
});

db.connect(err => {
  if (err) { console.error('Error:', err); return; }
  console.log('MySQL connected.');

  db.query(`CREATE TABLE IF NOT EXISTS customers (
    id    INT AUTO_INCREMENT PRIMARY KEY,
    name  VARCHAR(100),
    email VARCHAR(100),
    city  VARCHAR(100)
  )`, () => {
    db.query(`INSERT IGNORE INTO customers VALUES
      (1,'Amita Shah',   'amita@mail.com',   'Pune'),
      (2,'Bharat Kumar', 'bharat@mail.com',  'Mumbai'),
      (3,'Anjali Reddy', 'anjali@mail.com',  'Hyderabad'),
      (4,'Arun Mehta',   'arun@mail.com',    'Delhi'),
      (5,'Charu Joshi',  'charu@mail.com',   'Nagpur')`, () => {
      db.query("SELECT * FROM customers WHERE name LIKE 'A%'", (err, rows) => {
        console.log("Customers whose name starts with 'A':");
        console.table(rows);
        db.end();
      });
    });
  });
});