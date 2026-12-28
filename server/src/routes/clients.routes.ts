import { Router, Request, Response } from 'express';
import { Client, clientsRepo } from '../queries/clients.queries';

const clientsRouter = Router();

clientsRouter.post('/', async (req: Request, res: Response) => {
  try {
    const { nome, empresa, contato, valorEstimado, notas } = req.body ?? {};

    if (!nome || !empresa || !contato || valorEstimado === undefined) {
      return res.status(400).json({ erro: 'Dados insuficientes para cadastro' });
    }

    const valor = Number(valorEstimado);
    if (!Number.isFinite(valor) || valor < 0) {
      return res.status(400).json({ erro: 'Valor inválido' });
    };

    const novoCliente = await clientsRepo.criarCliente(
      nome, empresa, contato, valor, notas ?? ''
    );
    return res.status(201).json(novoCliente);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro ao criar cliente' });
  }
});

clientsRouter.post('/lote', async (req: Request, res: Response) => {
  try {
    const lista: Omit<Client, 'id' | 'criadoEm' | 'status'>[] = req.body;

    if (!Array.isArray(lista) || lista.length === 0) {
      return res.status(400).json({ erro: 'Envie uma lista com pelo menos um cliente' });
    };

    for (const [i, cliente] of lista.entries()) {
      const linha = i + 1;
      if (!cliente.nome || !cliente.empresa || !cliente.contato || cliente.valorEstimado === undefined) {
        return res.status(400).json({ erro: `Linha ${linha}: dados insuficientes` });
      };
      const valor = Number(cliente.valorEstimado);
      if (!Number.isFinite(valor) || valor < 0) {
        return res.status(400).json({ erro: `Linha ${linha}: Valor estimado inválido` });
      };
      if (typeof cliente.notas !== 'string') {
        return res.status(400).json({ erro: `Linha ${linha}: notas inválidas` });
      };
    };

    const criados = await clientsRepo.criarClientesEmLote(lista);
    return res.status(201).json(criados);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ erro: 'Erro ao criar clientes em lote' });
  }
});

clientsRouter.get('/', async (_req: Request, res: Response) => {
  try {
    const clientes = await clientsRepo.listarClientes();
    return res.json(clientes);
  } catch (error) {
    console.error(error); 
    return res.status(500).json({ erro: 'Erro ao buscar clientes' });
  }
});



clientsRouter.get('/:id', async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const cliente = await clientsRepo.buscarPorId(id);

    if (!cliente) return res.status(404).json({ erro: 'cliente não encontrado' });
    return res.json(cliente);
  } catch (error) {
    console.error(error); 
    return res.status(500).json({ erro: 'Erro ao buscar cliente' });
  }
});

clientsRouter.delete('/:id', async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const deletou = await clientsRepo.deletarCliente(id);

    if (!deletou) return res.status(404).json({ erro: 'Cliente não encontrado' });
    return res.status(204).send();
  } catch (error) {
    console.error(error); 
    return res.status(500).json({ erro: 'Erro ao deletar cliente' });
  }
});

clientsRouter.patch('/:id/status', async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const { status } = req.body;
    const status_validos = ['lead','proposta','negociacao','fechado','perdido'];
    if(!(status_validos.includes(status))){ return res.status(400).json({ erro: 'Status inválido' })}

    const clienteAtualizada = await clientsRepo.atualizarStatus(status,id);
    if (!clienteAtualizada) return res.status(404).json({ erro: 'Cliente não encontrado' });

    return res.json(clienteAtualizada);
  } catch (error) {
    console.error(error); 
    return res.status(500).json({ erro: 'Erro ao atualizar status do cliente' });
  }
});

clientsRouter.patch('/:id/notas', async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const { notas } = req.body;
    if (typeof notas === 'string'){return res.status(400).json({ erro: 'Campo Notas adicionais inválidas' })}

    const clienteAtualizada = await clientsRepo.atualizarNotas(notas,id);
    if (!clienteAtualizada) return res.status(404).json({ erro: 'Cliente não encontrado' });

    return res.json(clienteAtualizada);
  } catch (error) {
    console.error(error); 
    return res.status(500).json({ erro: 'Erro ao atualizar notas do cliente' });
  }
});

export default clientsRouter