// Q1: Node.js Employee Registration Form Validation
// Run: node q1_employee_validation.js
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/html'});
  if (req.method === 'GET') {
    res.end(`<h2>Employee Registration</h2>
      <form method="POST" action="/register">
        Name:       <input name="name"    placeholder="Full Name"><br><br>
        Email:      <input name="email"   placeholder="Email"><br><br>
        Mobile:     <input name="mobile"  placeholder="10-digit"><br><br>
        Department: <input name="dept"    placeholder="Department"><br><br>
        Salary:     <input name="salary"  placeholder="Salary"><br><br>
        <input type="submit" value="Register">
      </form>`);
  } else if (req.method === 'POST' && req.url === '/register') {
    var body = '';
    req.on('data', c => body += c);
    req.on('end', () => {
      var p      = new URLSearchParams(body);
      var name   = p.get('name')   || '';
      var email  = p.get('email')  || '';
      var mobile = p.get('mobile') || '';
      var dept   = p.get('dept')   || '';
      var salary = p.get('salary') || '';
      var errors = [];

      if (!/^[A-Za-z ]+$/.test(name.trim()))             errors.push('Name must contain letters only.');
      if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) errors.push('Invalid email.');
      if (!/^[6-9]\d{9}$/.test(mobile))                 errors.push('Mobile: 10 digits starting 6-9.');
      if (!dept.trim())                                    errors.push('Department is required.');
      if (!/^\d{4,9}(\.\d{1,2})?$/.test(salary))     errors.push('Salary must be a valid number.');

      if (errors.length > 0) {
        res.end('<h3>Validation Errors:</h3><ul>' + errors.map(e => '<li>' + e + '</li>').join('') + '</ul><a href="/">Back</a>');
      } else {
        res.end('<h3>Employee Registered Successfully!</h3><p>Name: ' + name + ' | Dept: ' + dept + '</p><a href="/">Back</a>');
      }
    });
  }
});

server.listen(3000, () => console.log('Server at http://localhost:3000'));