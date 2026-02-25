const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Contact form handler
app.post('/contact', (req, res) => {
  console.log('Contact form submission:', req.body);
  res.json({ success: true, message: 'Thank you! Marcela will be in touch soon.' });
});

// Valuation form handler
app.post('/valuation', (req, res) => {
  console.log('Valuation request:', req.body);
  res.json({ success: true, message: 'Thank you! Your free CMA request has been received.' });
});

// Fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
