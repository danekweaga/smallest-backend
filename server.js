//Load express
const express = require('express');
// create app
const app = express();
//create port
const port = 3000;

app.get('/api/health', (req, res) => {
    res.json({status: 'ok'});
  });

  app.get('/api/about', (req, res) => {
    res.json({message: 'This is the about page'});
  });

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });