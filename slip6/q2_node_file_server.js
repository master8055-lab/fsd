// Q2: Node.js file server - returns file content or 404
// Run: node q2_node_file_server.js
// Create sample files: echo "Hello World" > index.html
const http = require('http');
const fs   = require('fs');
const path = require('path');
const url  = require('url');

const server = http.createServer((req, res) => {
  var filePath = '.' + req.url;
  if (filePath === './') filePath = './index.html';

  var ext = path.extname(filePath);
  var contentTypes = {
    '.html': 'text/html',
    '.js':   'text/javascript',
    '.css':  'text/css',
    '.txt':  'text/plain',
    '.json': 'application/json',
  };
  var contentType = contentTypes[ext] || 'text/plain';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, {'Content-Type': 'text/html'});
      res.end('<h1>404 - File Not Found: ' + req.url + '</h1>');
      return;
    }
    res.writeHead(200, {'Content-Type': contentType});
    res.end(data);
  });
});

server.listen(3000, () => console.log('File server at http://localhost:3000'));