// Importar o Express
var express = require('express')

// App
var app = express();

// Rotas
app.get('/', function(req, res){
    res.sendFile(__dirname + '/pagina.html');
})

// Criando servidor
app.listen(8080);