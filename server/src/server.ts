import 'dotenv/config';
import express from 'express';
import cors from "cors";
import clientsRouter from './routes/clients.routes';
import { UsersRouter } from './routes/auth.routes';
import { authMiddleware } from './middleware/auth';

const PORT = process.env.PORT;
const app = express();

app.use(cors({origin: "https://projeto-mini-crm-typescript.vercel.app/"}));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

app.use("/auth", UsersRouter);
app.use("/clients", authMiddleware, clientsRouter);

app.listen(PORT, () => {
  console.log(`=== Servidor rodando em http://localhost:${PORT} ===`);
});
