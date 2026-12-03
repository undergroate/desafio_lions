import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import conetarBanco from './config/database.js';
await conetarBanco();

const PORT = process.env.PORT || 3000;



app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});