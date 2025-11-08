const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: 'Apple iPhone 15', price: 799 },
  { id: 2, name: 'Samsung Galaxy S24', price: 699 },
  { id: 3, name: 'Google Pixel 8', price: 599 }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/', (req, res) => {
  res.send('Products API is running');
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
