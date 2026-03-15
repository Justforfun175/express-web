const express = require('express');
const app = express();
const port = 4000;

app.use(express.static('public'));

app.get('/', function(req, res) {
    res.sendFile(__dirname + '/public/index.html');
});

app.listen(port, function() {
    console.log("Server running at http://localhost:4000");
});