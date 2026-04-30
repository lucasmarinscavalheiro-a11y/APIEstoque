const express = require ('express');
const rotasprodutos = require ('./routes/produtos')
const app = express ();
const port = 3000 
app.use(express.json());
app.use('/produtos',rotasprodutos);
app.use('/',(req, res) => {
    res.json({
        mensagem : 'API de estoque rodando',
        endpoints:{
            listartodos:'GET /produtos',
            buscarPorid: 'GET /produtos/:id',
            cadastrar: 'POST / produtos',
            atualizar: 'PUT /produtos/:id ',
            deletar: ' DELETE /produtos/:id'
        }
    });
});

app.listen(port, () => {
    console.log('servidor rodando em https://localhost:${PORT}');
});