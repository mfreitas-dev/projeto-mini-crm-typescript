import { useState } from "react";
import type { Client } from "../types";
import { useClients } from "../ClientsContext";

export function ClientForm(){
    const [formData, setFormData] = useState<Omit<Client, 'id' | 'criadoEm'>>({
        nome: '',
        empresa: '',
        contato: '',
        valorEstimado: 0,
        status: 'lead',
        notas: '',
    });

    function handleChange(campo: keyof typeof formData, valor: string | number) {
        setFormData((prev) => ({ ...prev, [campo]: valor }));
    };

    const {dispatch} = useClients();

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        dispatch({
            type: 'ADD_CLIENT',
            payload: { ...formData, criadoEm: new Date().toISOString() },
        });
    };

    return(
        <div className="ClientForm">
            <form onSubmit={(event) => handleSubmit(event)}>
                <label htmlFor="">Nome do cliente:</label>
                <input type="text" value={formData.nome} onChange={(e) => handleChange('nome', e.target.value)} required />

                <label htmlFor="">Empresa do cliente:</label>
                <input type="text" value={formData.empresa} onChange={(e) => handleChange('empresa', e.target.value)} required />

                <label htmlFor="">Contato do cliente:</label>
                <input type="text" value={formData.contato} onChange={(e) => handleChange('contato', e.target.value)} required />

                <label htmlFor="">Valor do investimento:</label>
                <input type="text" value={formData.valorEstimado} onChange={(e) => handleChange('valorEstimado', e.target.value)} required />

                <label htmlFor="">Observ. do cliente:</label>
                <input type="text" value={formData.notas} onChange={(e) => handleChange('notas', e.target.value)} />

                <button type="submit">Adicionar novo cliente</button>
            </form>
        </div>
    )
};