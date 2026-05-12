// Q2: Build Your Own Node.js Module + HTTP Server
// Run: node q2_main.js
const http    = require('http');
const myModule = require('./modules');

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/html'});
  var dt = myModule.getDateTime();
  res.end(`<h2>Custom Node.js Module Demo</h2>
    <p>Date: <strong>${dt.date}</strong></p>
    <p>Time: <strong>${dt.time}</strong></p>
    <p>Full: <strong>${dt.full}</strong></p>
    <p>${myModule.greet('Student')}</p>`);
});

server.listen(3000, () => console.log('Server at http://localhost:3000'));