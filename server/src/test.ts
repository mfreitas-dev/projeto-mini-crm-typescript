import pool from "./db";
import { clientsRepo } from "./queries/clients.queries";

async function main() {
  const novo = await clientsRepo.criarCliente('matheus','teste','testc',999,'a');
  console.log(novo);

}

main()
  .catch(console.error)
  .finally(() => pool.end());