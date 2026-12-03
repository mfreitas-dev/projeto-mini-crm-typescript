import 'dotenv/config';
import express from 'express';

const app = express();
const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`=== AVISO 01: Servidor rodando em http://localhost:${PORT} ===`);
});