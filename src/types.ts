export type Client = {
    id: string, 
    nome: string,
    empresa: string, 
    contato: string, 
    valorEstimado: number, 
    status: ClientStatus, 
    criadoEm: string, 
    notas: string
};

export type ClientStatus = 'lead' | 'proposta' | 'negociacao' | 'fechado' | 'perdido';

export type Action = 
    { type: 'ADD_CLIENT'; payload: Client } | 
    { type: 'MOVE_STATUS'; payload: { id: string; status: ClientStatus } } |
    { type: 'EDIT_CLIENT'; payload: { id: string } & Partial<Client> } |
    { type: 'REMOVE_CLIENT'; payload: {id: string} } |
    { type: 'LOAD_CLIENTS'; payload: Client[] };

export interface UserLogin {
    email: string,
    senha: string,
};