/* import files and packages up here


// create your express server below
var app;

// add your routes and middleware below

//finally export the express application
module.exports = app; */

// import files and packages up here
const express = require('express');
const data = require('./data.json');

// create your express server below
const app = express();

// add your routes and middleware below
app.get('/', (req, res) => {
  res.status(200).send('<h1>Top Spots API is running</h1>');
});

app.get('/data', (req, res) => {
  res.status(200).json(data);
});

// finally export the express application
module.exports = app;

