import type { Client, ClientStatus } from "../types";
import { ClientCard } from "./ClientCard";

type ColumnProps = {
  status: ClientStatus;
  clients: Client[];
};

export function Column({status, clients}: ColumnProps){
    const statusLabels: Record<ClientStatus, string> = {
        lead: 'Lead',
        proposta: 'Proposta',
        negociacao: 'Negociação',
        fechado: 'Fechado',
        perdido: 'Perdido',
    };

    return (
        <div className="column" data-status={status}>
            <h3>Clientes com status: {statusLabels[status]}</h3>
            <h4>Valor Total da categoria: R$ {clients.reduce((acumulador, item) => acumulador + Number(item.valorEstimado), 0)}</h4>
            {clients.map((client) => (
                <ClientCard key={client.id} client={client} />
            ))}
        </div>
    )
};