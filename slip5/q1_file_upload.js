// Q1: Node.js HTML form with file upload field
// Run: node q1_file_upload.js
// Setup: npm install formidable
const http      = require('http');
const formidable = require('formidable');
const fs        = require('fs');
const path      = require('path');

const server = http.createServer((req, res) => {
  if (req.method === 'GET') {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end(`<h2>File Upload Form</h2>
      <form method="POST" action="/upload" enctype="multipart/form-data">
        Select File: <input type="file" name="uploadedFile"><br><br>
        <input type="submit" value="Upload">
      </form>`);
  } else if (req.method === 'POST' && req.url === '/upload') {
    const form = new formidable.IncomingForm({ uploadDir: './', keepExtensions: true });
    form.parse(req, (err, fields, files) => {
      if (err) { res.end('Upload error: ' + err); return; }
      var fname = files.uploadedFile ? files.uploadedFile.originalFilename : 'unknown';
      res.writeHead(200, {'Content-Type': 'text/html'});
      res.end('<h3>File Uploaded Successfully: ' + fname + '</h3><a href="/">Upload Another</a>');
    });
  }
});

server.listen(3000, () => console.log('Server at http://localhost:3000'));