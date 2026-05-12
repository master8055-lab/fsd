// Q2: File download as attachment using Express.js
// Run: node q2_express_download.js
// Setup: npm install express
// Create a file to download: echo "Sample file content for download." > sample.txt
const express = require('express');
const path    = require('path');
const app     = express();

app.get('/', (req, res) => {
  res.send(`<h2>File Download Demo</h2>
    <p><a href="/download">Click here to download sample.txt</a></p>`);
});

app.get('/download', (req, res) => {
  var filePath = path.join(__dirname, 'sample.txt');
  res.download(filePath, 'sample.txt', (err) => {
    if (err) {
      res.status(404).send('File not found. Please create sample.txt first.');
    }
  });
});

app.listen(3000, () => console.log('Express server at http://localhost:3000'));