/* here we're importing your express app
const server = require('./app');

// We're telling the app to listen for network requests on port 3000
server.listen(3000, function() {
  console.log('Server is listening on http://localhost:3000');
});
*/

// server/index.js
// import the express app (app should export an Express application)
const app = require('./app');

// choose a port (tests use the app directly, but this makes `npm start` work)
const PORT = process.env.PORT || 3000;

// start the server when running `npm start`
app.listen(PORT, function () {
  console.log(`Server is listening on http://localhost:${PORT}`);
});

