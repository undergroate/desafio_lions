import express from 'express';
import tratarErro from './middlewares/erro.middleware.js';
import { criarErro } from './utils/criarerro.js';
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).send("bem vindo a api de estoque");
});

app.get('/teste-erro', (req, res) => {
  throw criarErro('Erro de teste', 400);
});















app.use(tratarErro);

export default app;