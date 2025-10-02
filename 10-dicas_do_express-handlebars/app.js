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
    let pessoas = [
        {"nome": "Camilly", "idade": 22},
        {"nome": "João", "idade": 25},
        {"nome": "Maria", "idade": 30}
    ]
    res.render('inicio', {gostandoDeNode : false, dados: pessoas});
});

// Rota sobre
app.get('/sobre', function (req, res){
    res.render('sobre');
});

// Criando o servidor
app.listen(8080);