const { Template } = require('ejs');
const express = require('express');
const app = express();
const port = 8000;
const path = require('path');
app.use(express.urlencoded({ extended: true }));

//static files
app.use(express.static(path.join(__dirname, 'css')));
app.use(express.static(path.join(__dirname, 'js')));
app.use(express.static(path.join(__dirname, 'node_modules')));

// ejs Template
app.set('view engine', 'ejs');

//routes
app.get('/', (req, res) => {
    res.render('landing.ejs');
});
app.get('/num', (req, res) => {
    res.render('num_calc.ejs');
});

app.get('/age', (req, res) => {
    res.render('age_calc.ejs');
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});