// Q1: Create Movie database and table in MySQL using Node.js
// Run: node q1_movie_mysql.js
// Setup: npm install mysql2
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost', user: 'root', password: ''
});

db.connect(err => {
  if (err) { console.error('Connection Error:', err); return; }
  console.log('MySQL connected.');

  db.query('CREATE DATABASE IF NOT EXISTS moviedb', () => {
    console.log('Database "moviedb" created.');
    db.query('USE moviedb', () => {
      db.query(`CREATE TABLE IF NOT EXISTS Movies (
        movie_id INT AUTO_INCREMENT PRIMARY KEY,
        title    VARCHAR(200) NOT NULL,
        genre    VARCHAR(100),
        director VARCHAR(150),
        year     INT,
        rating   DECIMAL(3,1)
      )`, () => {
        console.log('Table "Movies" created.');
        db.query(`INSERT INTO Movies (title, genre, director, year, rating) VALUES
          ('Inception',     'Sci-Fi',  'Christopher Nolan', 2010, 8.8),
          ('The Godfather', 'Crime',   'Francis Ford',       1972, 9.2),
          ('Interstellar',  'Sci-Fi',  'Christopher Nolan', 2014, 8.6)`, () => {
          console.log('Sample movies inserted.');
          db.query('SELECT * FROM Movies', (err, rows) => {
            console.log('All Movies:');
            console.table(rows);
            db.end();
          });
        });
      });
    });
  });
});