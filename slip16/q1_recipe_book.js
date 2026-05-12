// Q1: Recipe Book using Node.js
// Run: node q1_recipe_book.js
const http = require('http');

const recipes = [
  { id:1, name:'Masala Chai',   ingredients:'Milk, Tea, Ginger, Sugar, Cardamom', time:'10 mins' },
  { id:2, name:'Poha',          ingredients:'Flattened Rice, Onion, Potato, Peas, Spices', time:'20 mins' },
  { id:3, name:'Veg Pulao',     ingredients:'Rice, Mixed Vegetables, Spices, Ghee', time:'30 mins' },
  { id:4, name:'Dal Tadka',     ingredients:'Lentils, Tomato, Onion, Garlic, Cumin', time:'25 mins' },
];

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/html'});
  if (req.url === '/') {
    var links = recipes.map(r => '<li><a href="/recipe/' + r.id + '">' + r.name + '</a></li>').join('');
    res.end('<h2>Recipe Book</h2><ul>' + links + '</ul>');
  } else if (req.url.startsWith('/recipe/')) {
    var id = parseInt(req.url.split('/')[2]);
    var r  = recipes.find(x => x.id === id);
    if (r) {
      res.end('<h2>' + r.name + '</h2><p><b>Ingredients:</b> ' + r.ingredients + '</p><p><b>Time:</b> ' + r.time + '</p><a href="/">Back</a>');
    } else {
      res.writeHead(404);
      res.end('<h3>Recipe not found.</h3><a href="/">Back</a>');
    }
  } else {
    res.writeHead(404);
    res.end('<h3>Page not found.</h3>');
  }
});

server.listen(3000, () => console.log('Recipe Book at http://localhost:3000'));