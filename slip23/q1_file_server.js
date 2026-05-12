// Q1: Interact with file system, serve web page from file
// Run: node q1_file_server.js
// Create: echo "<h1>Hello from File!</h1><p>Served by Node.js</p>" > webpage.html
const http = require('http');
const fs   = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  var filePath = '.' + req.url;
  if (filePath === './') filePath = './webpage.html';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, {'Content-Type': 'text/html'});
        res.end('<h2>404 Not Found: ' + req.url + '</h2>');
      } else {
        res.writeHead(500);
        res.end('Server Error: ' + err.code);
      }
      return;
    }
    var ext          = path.extname(filePath);
    var contentTypes = {'.html':'text/html','.txt':'text/plain','.css':'text/css','.js':'text/javascript'};
    res.writeHead(200, {'Content-Type': contentTypes[ext] || 'text/plain'});
    res.end(data);
    console.log('Served: ' + filePath);
  });
});

server.listen(3000, () => {
  console.log('File System Server at http://localhost:3000');
  // Create a sample webpage.html if not exists
  if (!fs.existsSync('webpage.html')) {
    fs.writeFileSync('webpage.html', '<h1>Hello from File!</h1><p>Served by Node.js file system.</p><p>Current path: ' + __dirname + '</p>');
    console.log('Created sample webpage.html');
  }
});