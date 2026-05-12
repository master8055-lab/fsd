// Q1: User Login System using Node.js + MySQL
// Run: node q1_user_login.js
// Setup: npm install mysql2
const http  = require('http');
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost', user: 'root', password: '', database: 'logindb'
});

db.connect(err => {
  if (err) { console.error('DB Error:', err); return; }
  console.log('MySQL connected.');
  db.query(`CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50), password VARCHAR(50)
  )`, () => {
    db.query("INSERT IGNORE INTO users VALUES (1,'admin','admin123')", () => {});
  });
});

const server = http.createServer((req, res) => {
  if (req.method === 'GET') {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`<h2>User Login</h2>
      <form method="POST" action="/login">
        Username: <input name="username"><br><br>
        Password: <input type="password" name="password"><br><br>
        <input type="submit" value="Login">
      </form>`);
  } else if (req.method === 'POST' && req.url === '/login') {
    var body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      var p    = new URLSearchParams(body);
      var user = p.get('username');
      var pass = p.get('password');
      db.query('SELECT * FROM users WHERE username=? AND password=?', [user, pass], (err, rows) => {
        res.writeHead(200, {'Content-Type': 'text/html'});
        if (rows && rows.length > 0)
          res.end('<h3>Login Successful! Welcome, ' + user + '</h3>');
        else
          res.end('<h3>Invalid credentials. <a href="/">Try again</a></h3>');
      });
    });
  }
});

server.listen(3000, () => console.log('Server at http://localhost:3000'));