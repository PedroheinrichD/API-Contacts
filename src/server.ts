import express from 'express'
import mainRouter from './routes/index.js';
import inserirContatoRouter from './routes/inserirContato.js';
import listarContatosRouter from './routes/listarContatos.js';
import deleteContatoRouter from './routes/deleteContact.js';

const app = express();
app.use(express.json()); // define a saída como json por padrao

app.use('/', mainRouter);
app.use('/contato', inserirContatoRouter); // POST
app.use('/contatos', listarContatosRouter); // GET
app.use('/contato', deleteContatoRouter); // DELETE

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
}); 