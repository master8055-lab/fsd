// Q1: Simple Web Server using Node.js
// Run: node q1_simple_webserver.js
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/html'});
  if (req.url === '/') {
    res.end('<h1>Welcome to My Node.js Web Server!</h1><ul><li><a href="/about">About</a></li><li><a href="/contact">Contact</a></li></ul>');
  } else if (req.url === '/about') {
    res.end('<h1>About Page</h1><p>This is a simple web server built with Node.js.</p><a href="/">Home</a>');
  } else if (req.url === '/contact') {
    res.end('<h1>Contact Page</h1><p>Email: admin@example.com</p><a href="/">Home</a>');
  } else {
    res.writeHead(404);
    res.end('<h1>404 - Page Not Found</h1><a href="/">Home</a>');
  }
});

server.listen(3000, () => {
  console.log('Web server running at http://localhost:3000');
});