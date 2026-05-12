// Q1: Select all records from customers table
// Run: node q1_customers_mysql.js
// Setup: npm install mysql2
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost', user: 'root', password: '', database: 'shopdb'
});

db.connect(err => {
  if (err) { console.error('Connection Error:', err); return; }
  console.log('MySQL connected.');

  db.query(`CREATE TABLE IF NOT EXISTS customers (
    id      INT AUTO_INCREMENT PRIMARY KEY,
    name    VARCHAR(100),
    email   VARCHAR(100),
    city    VARCHAR(100),
    balance DECIMAL(10,2)
  )`, () => {
    db.query(`INSERT IGNORE INTO customers VALUES
      (1,'Amita Shah',   'amita@mail.com',   'Pune',   5000.00),
      (2,'Bharat Kumar', 'bharat@mail.com',  'Mumbai', 8500.00),
      (3,'Charu Mehta',  'charu@mail.com',   'Delhi',  3200.00)`, () => {
      db.query('SELECT * FROM customers', (err, rows) => {
        if (err) { console.error(err); return; }
        console.log('All Customers:');
        console.table(rows);
        db.end();
      });
    });
  });
});