import { useClients } from "../ClientsContext";
import type { Client, ClientStatus } from "../types";

type CardProps = {
  client: Client;
};

export function ClientCard({client}: CardProps){
    const {moverStatus, removerCliente} = useClients();
    const statusLabels: Record<ClientStatus, string> = {
        lead: 'Lead',
        proposta: 'Proposta',
        negociacao: 'Negociação',
        fechado: 'Fechado',
        perdido: 'Perdido',
    };

    function proximoStatus(client: Client): void {
        const ORDEM: ClientStatus[] = ['lead', 'proposta', 'negociacao', 'fechado'];

        if(client.status === "fechado" || client.status === "perdido"){
            return 
        } else {
          const localAtual = ORDEM.findIndex((status) => status === client.status);
          moverStatus(client.id, ORDEM[localAtual+1]);
        }
    };

    return (
        <div className="client-card">
            <h3>Cliente: {client.nome}</h3>
            <p>Empresa: {client.empresa}</p>
            <p>Contato: {client.contato}</p>
            <p>Status: {statusLabels[client.status]}</p>
            <button onClick={() => proximoStatus(client)}>Avançar status</button>
            <button id="botaoPerdido" onClick={() => moverStatus(client.id,"perdido")}
                >Não quis seguir</button>
            <button id="botaoPerdido" onClick={() => removerCliente(client.id)}
                >Remover Cliente</button>
            <p>Valor Estimado: R$ {client.valorEstimado}</p>
            <p>Primeiro contato: {new Date(client.criadoEm).toLocaleDateString('pt-BR')}</p>
            {client.notas && <p>Observações: {client.notas}</p>}
        </div>
    )
};