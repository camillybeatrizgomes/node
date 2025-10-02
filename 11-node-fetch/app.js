// Importar o express
var express = require('express');

// Importar o node-fetch
const fetch = (...args) => import('node-fetch').then(mod => mod.default(...args));

// App
var app = express();

// Rota
app.get('/', function(req, res){
    fetch('https://jsonplaceholder.typicode.com/users')
    .then(resposta => resposta.json())
    .then(resposta => console.table(resposta));

    res.end();
});

// Servidor
app.listen(8080);