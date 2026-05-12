// Q1: eLearning System using Node.js
// Run: node q1_elearning.js
const http = require('http');

const courses = [
  { id: 1, title: 'Full Stack Development', instructor: 'Prof. Sharma', duration: '60 hrs' },
  { id: 2, title: 'Data Structures',        instructor: 'Prof. Patil',  duration: '45 hrs' },
  { id: 3, title: 'Machine Learning',       instructor: 'Prof. Joshi',  duration: '50 hrs' },
];

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/html'});
  if (req.url === '/' || req.url === '/courses') {
    var rows = courses.map(c =>
      '<tr><td>' + c.id + '</td><td>' + c.title + '</td><td>' + c.instructor + '</td><td>' + c.duration + '</td></tr>'
    ).join('');
    res.end(`<h2>eLearning System</h2>
      <table border="1"><tr><th>ID</th><th>Course</th><th>Instructor</th><th>Duration</th></tr>
      ${rows}</table>`);
  } else {
    res.end('<h3>Page Not Found</h3><a href="/">Go Home</a>');
  }
});

server.listen(3000, () => console.log('eLearning at http://localhost:3000'));