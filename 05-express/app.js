// Importar o express
var express = require('express');

// Criando variável para ter acesso as funcionalidades do Express
var app = express();

// Criando rota
app.get('/', function(req, res){
    res.write('Utilizando o Express');
    res.end();
})

// Configurando a porta e iniciando o servidor
app.listen(8080);
