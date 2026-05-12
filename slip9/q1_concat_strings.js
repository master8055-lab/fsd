// Q1: Node.js HTML form to concatenate two strings
// Run: node q1_concat_strings.js
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/html'});
  if (req.method === 'GET') {
    res.end(`<h2>String Concatenation</h2>
      <form method="POST" action="/concat">
        String 1: <input type="text" name="str1" placeholder="Enter string 1"><br><br>
        String 2: <input type="text" name="str2" placeholder="Enter string 2"><br><br>
        <input type="submit" value="Concatenate">
      </form>`);
  } else if (req.method === 'POST' && req.url === '/concat') {
    var body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      var p    = new URLSearchParams(body);
      var str1 = p.get('str1');
      var str2 = p.get('str2');
      var result = str1 + str2;
      res.end('<h3>String 1: ' + str1 + '</h3><h3>String 2: ' + str2 + '</h3><h3>Result: ' + result + '</h3><a href="/">Back</a>');
    });
  }
});

server.listen(3000, () => console.log('Server at http://localhost:3000'));