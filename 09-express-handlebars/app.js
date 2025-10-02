// Importando o express e o express-handlebars
var express = require('express');
var { engine } = require('express-handlebars');

// App
var app = express();

// Configuração do express-handlebars
app.engine('handlebars', engine({ defaultLayout: 'principal' }));
app.set('view engine', 'handlebars');

// Criando a rota principal
app.get('/', function (req, res){
    res.render('inicio');
});

// Rota sobre
app.get('/sobre', function (req, res){
    res.render('sobre');
});

// Criando o servidor
app.listen(8080);