import { useState } from "react";
import { useClients } from "../ClientsContext";
import type { Client } from "../types";
import { Column } from "./Column";

export function Board() {
    const {state} = useClients();
    const [filtronome, setFiltronome] = useState<string>("");

    const filtradosLead: Client[] = state.filter((client) => 
        ((client.status === 'lead') && (client.nome.toLowerCase().includes(filtronome.toLowerCase()))));
    const filtradosProposta: Client[] = state.filter((client) => 
        ((client.status === 'proposta') && (client.nome.toLowerCase().includes(filtronome.toLowerCase()))));
    const filtradosNegociacao: Client[] = state.filter((client) => 
        ((client.status === 'negociacao') && (client.nome.toLowerCase().includes(filtronome.toLowerCase()))));
    const filtradosFechado: Client[] = state.filter((client) => 
        ((client.status === 'fechado') && (client.nome.toLowerCase().includes(filtronome.toLowerCase()))));
    const filtradosPerdido: Client[] = state.filter((client) => 
        ((client.status === 'perdido') && (client.nome.toLowerCase().includes(filtronome.toLowerCase()))));

    return (
        <div className="board">
            <h2>Busca por nome:</h2>
            <input onChange={(event) => setFiltronome(event.target.value)} 
                type="text" id="input_filtronome" placeholder="Digite o nome do cliente" />
            <div className="columns">
                <Column status="lead" clients={filtradosLead} />
                <Column status="proposta" clients={filtradosProposta} />
                <Column status="negociacao" clients={filtradosNegociacao} />
                <Column status="fechado" clients={filtradosFechado} />
                <Column status="perdido" clients={filtradosPerdido} />
            </div>
        </div>
    )
};