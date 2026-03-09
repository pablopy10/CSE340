const express = require('express');
const app = express();
const port = 3000;

// Set up EJS
app.set('view engine', 'ejs');
app.set('views', './views');

// Serve static files
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
    res.render('index');
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});