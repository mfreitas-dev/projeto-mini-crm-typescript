import { useClients } from "../ClientsContext";
import type { Client } from "../types";
import { Column } from "./Column";

export function Board() {
    const {state} = useClients();

    const filtradosLead: Client[] = state.filter((client) => client.status === 'lead');
    const filtradosProposta: Client[] = state.filter((client) => client.status === 'proposta');
    const filtradosNegociacao: Client[] = state.filter((client) => client.status === 'negociacao');
    const filtradosFechado: Client[] = state.filter((client) => client.status === 'fechado');
    const filtradosPerdido: Client[] = state.filter((client) => client.status === 'perdido');

    return (
        <div className="board">
            <Column status="lead" clients={filtradosLead} />
            <Column status="proposta" clients={filtradosProposta} />
            <Column status="negociacao" clients={filtradosNegociacao} />
            <Column status="fechado" clients={filtradosFechado} />
            <Column status="perdido" clients={filtradosPerdido} />
        </div>
    )
}