// Importar módulos
var express = require('express');
var { engine } = require('express-handlebars');
var bodyParser = require('body-parser');
const fetch = (...args) => import('node-fetch').then(mod => mod.default(...args));

// App
var app = express();

// Body-parser
app.use(bodyParser.urlencoded({extended : false}));
app.use(bodyParser.json());

// Template
app.engine('handlebars', engine({ defaultLayout: 'principal' }));
app.set('view engine', 'handlebars');

// Especificar arquivos estáticos
app.use(express.static(__dirname + '/publico'));

// Rotas
app.get('/', function (req, res){
    // res.render('inicio');
    fetch('http://localhost:3000/clientes', {method: 'GET'})
    .then(resposta => resposta.json())
    .then(resposta => res.render('inicio', {dados: resposta}))
});

// Rota de Cadastrar
app.post('/cadastrar', function(req, res){
    let nome = req.body.nome;
    let idade = req.body.idade;

    let dados = {'nome': nome, 'idade': idade};

    fetch('http://localhost:3000/clientes', {
        method: 'POST',
        body: JSON.stringify(dados),
        headers: {'Content-Type': 'application/json'}
    })
    .then(res.redirect('/'));
});

// Rota de Selecionar
app.get('/selecionar/:id', function(req, res){
    let id = req.params.id;

    fetch('http://localhost:3000/clientes/' + id, {method: 'GET'})
    .then(resposta => {
        if (!resposta.ok) {
            throw new Error('Cliente não encontrado');
        }
        return resposta.json();
    })
    .then(resposta => res.render('selecionar', {dados: resposta}))
    .catch(erro => res.render('selecionar', {erro: erro.message}));
});

// Rota de Editar
app.post('/editar', function(req, res){
    let nome = req.body.nome;
    let idade = req.body.idade;
    let id = req.body.id;

    fetch('http://localhost:3000/clientes/' + id, {
        method:'PUT',
        body: JSON.stringify({'nome': nome, 'idade': idade}),
        headers: {'Content-Type':'application/json'}
    })
    .then(res.redirect('/'));
});

// Rota de Remover
app.get('/remover/:id', function(req, res){
    let id = req.params.id;

    fetch('http://localhost:3000/clientes/' + id, {method: 'DELETE'})
    .then(res.redirect('/'));
});

// Servidor
app.listen(8080);
