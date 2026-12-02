import express from 'express';

const app = express();

app.use(express.json());


app.get('/', (req, res) => {
  res.status(200).send("bem vindo a api de estoque");
});



















export default app;