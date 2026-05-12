// Q2: Read two file names, append first file content into second file
// Run: node q2_append_file.js
const fs       = require('fs');
const http     = require('http');
const readline = require('readline');

var server = http.createServer(function(req, res) {
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.write(`
    <h2>Append File Content</h2>
    <form method="POST" action="/append">
      File 1 (source): <input type="text" name="file1" placeholder="source.txt"><br><br>
      File 2 (dest):   <input type="text" name="file2" placeholder="dest.txt"><br><br>
      <input type="submit" value="Append">
    </form>
  `);
  res.end();
});

server.on('request', function(req, res) {
  if (req.method === 'POST' && req.url === '/append') {
    var body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      var params = new URLSearchParams(body);
      var file1  = params.get('file1');
      var file2  = params.get('file2');
      try {
        var content = fs.readFileSync(file1, 'utf8');
        fs.appendFileSync(file2, content);
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end('<h3>Content of ' + file1 + ' appended to ' + file2 + ' successfully!</h3>');
      } catch(e) {
        res.writeHead(500, {'Content-Type': 'text/html'});
        res.end('<h3>Error: ' + e.message + '</h3>');
      }
    });
  }
});

server.listen(3000, () => console.log('Server running at http://localhost:3000'));