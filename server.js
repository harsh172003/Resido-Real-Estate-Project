const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Example in-memory data
let listings = [
  { id: 1, title: 'Modern Apartment', price: 1200 },
  { id: 2, title: 'Cozy Cottage', price: 900 },
];

let projects = [
  { id: 1, name: 'Skyline Towers', status: 'Ongoing' },
  { id: 2, name: 'Green Villas', status: 'Completed' },
];

// Get listings
app.get('/api/listings', (req, res) => {
  res.json(listings);
});

// Get projects
app.get('/api/projects', (req, res) => {
  res.json(projects);
});

// Handle form submission
app.post('/api/form', (req, res) => {
  const formData = req.body;
  // Here you would normally save to a database
  console.log('Form submitted:', formData);
  res.json({ success: true, message: 'Form received!' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
