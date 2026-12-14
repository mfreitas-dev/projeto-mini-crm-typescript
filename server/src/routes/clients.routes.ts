import { Router, Request, Response } from 'express';
import { clientsRepo } from '../queries/clients.queries';

const clientsRouter = Router();

clientsRouter.post('/', async (req: Request, res: Response) => {
  try {
    const { nome,empresa,contato,valor_estimado,notas } = req.body;
    if (!nome || !empresa || !contato || !valor_estimado) return res.status(400).json({ erro: 'Dados insuficientes para cadastro' });
    if (typeof nome !== 'string'){return res.status(400).json({ erro: 'Campo Nome inválido' })};
    if (typeof empresa !== 'string'){return res.status(400).json({ erro: 'Campo Empresa inválido' })};
    if (typeof contato !== 'string'){return res.status(404).json({ erro: 'Campo Contato inválido' })};

    let notas_correta;
    if(!notas){ 
        notas_correta = ''
    } else {
        notas_correta = notas
    };
    const valorEstimado = Number(valor_estimado);
    if (!Number.isFinite(valorEstimado) || valorEstimado < 0) return res.status(400).json({ erro: 'Valor inválido' });

    const novaCliente = await clientsRepo.criarCliente(nome,empresa,contato,valorEstimado,notas_correta);
    return res.status(201).json(novaCliente);
  } catch (error) {
    console.error(error);    
    return res.status(500).json({ erro: 'Erro ao criar cliente' });
  }
});

clientsRouter.get('/', async (_req: Request, res: Response) => {
  try {
    const clientes = await clientsRepo.listarclientes();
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