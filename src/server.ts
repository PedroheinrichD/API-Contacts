import express from 'express'
import mainRouter from './routes/index.js';
import inserirContatoRouter from './routes/inserirContato.js';

const app = express();
app.use(express.json()); // define a saída como json por padrao

app.use('/', mainRouter)
app.use('/contatos', inserirContatoRouter)

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
}); 