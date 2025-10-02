// Importar o Express
var express = require('express')

// App
var app = express();

// Especificar local do CSS e da imagem
app.use(express.static(__dirname + '/publico'));

// Rotas
app.get('/', function(req, res){
    res.sendFile(__dirname + '/pagina.html');
})

// Criando servidor
app.listen(8080);