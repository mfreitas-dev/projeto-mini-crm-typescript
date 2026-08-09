import { useClients } from "../ClientsContext";
import type { Client, ClientStatus } from "../types";

type CardProps = {
  client: Client;
};

export function ClientCard({client}: CardProps){
    const {dispatch} = useClients();

    function proximoStatus(client: Client): void {
        const ORDEM: ClientStatus[] = ['lead', 'proposta', 'negociacao', 'fechado'];

        if(client.status === "fechado" || client.status === "perdido"){
            return 
        } else {
          const localAtual = ORDEM.findIndex((status) => status === client.status);
          dispatch({ type: 'MOVE_STATUS', 
                     payload: { id: client.id, status: ORDEM[localAtual+1] } })
        }
    };

    return (
        <>
        <h3>Cliente: {client.nome}</h3>
        <p>Empresa: {client.empresa}</p>
        <p>Contato: {client.contato}</p>
        <p>Status: {client.status}</p>
        <button onClick={() => proximoStatus(client)}>Avançar status</button>
        <p>Valor Estimado: {client.valorEstimado}</p>
        <p>Primeiro contato: {new Date(client.criadoEm).toLocaleDateString('pt-BR')}</p>
        </>
    )
}