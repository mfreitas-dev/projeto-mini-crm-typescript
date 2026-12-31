import { type ReactNode, createContext, useContext, useEffect, useReducer, useState } from 'react';
import type { Action, Client, ClientStatus } from './types';
import { request } from './api';

type ClientsContextType = {
  state: Client[];
  carregando: boolean;
  erroCarregamento: string | null; 
  criarCliente: (dados: Omit<Client, 'id' | 'criadoEm' | 'status'>) => Promise<void>;
  moverStatus: (id: string, status: ClientStatus) => Promise<void>;
  removerCliente: (id: string) => Promise<void>;
  importarLote: (lista: Omit<Client, 'id' | 'criadoEm' | 'status'>[]) => Promise<void>;
};

const ClientsContext = createContext<ClientsContextType | undefined>(undefined);

export function clientsReducer(state: Client[], action: Action): Client[] {
  switch (action.type) {
    case 'LOAD_CLIENTS':
      return action.payload;
    case 'ADD_CLIENT':
      return [...state, action.payload];
    case 'REMOVE_CLIENT':
      return state.filter((cliente) => cliente.id !== action.payload.id);
    case 'EDIT_CLIENT':
      return state.map((cliente) =>
        cliente.id === action.payload.id ? { ...cliente, ...action.payload } : cliente
      );
    case 'MOVE_STATUS':
      return state.map((cliente) =>
        cliente.id === action.payload.id ? { ...cliente, status: action.payload.status } : cliente
      );
    default: {
      const _exhaustiveCheck: never = action;
      void _exhaustiveCheck;
      return state;
    }
  }
}

type ClientsProviderProps = {
  children: ReactNode;
};

export function ClientsProvider({ children }: ClientsProviderProps) {
    const [state, dispatch] = useReducer(clientsReducer, []);
    const [carregando, setCarregando] = useState(true);
    const [erroCarregamento, setErroCarregamento] = useState<string | null>(null);

    useEffect(() => {
      request<Client[]>('/clients')
        .then((clientes) => {
          setErroCarregamento(null);
          if (clientes) dispatch({ type: 'LOAD_CLIENTS', payload: clientes });
        })
        .catch((e: unknown) => {
          setErroCarregamento(e instanceof Error ? e.message : 'Erro ao carregar clientes');
        })
        .finally(() => setCarregando(false));
    }, []);

    async function criarCliente(dados: Omit<Client, 'id' | 'criadoEm' | 'status'>) {
        const novo = await request<Client>('/clients', {
        method: 'POST',
        body: JSON.stringify(dados),
        });
        if (novo) dispatch({ type: 'ADD_CLIENT', payload: novo });
    }

    async function moverStatus(id: string, status: ClientStatus) {
        await request(`/clients/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
        });
        dispatch({ type: 'MOVE_STATUS', payload: { id, status } });
    }

    async function removerCliente(id: string) {
        await request(`/clients/${id}`, { method: 'DELETE' });
        dispatch({ type: 'REMOVE_CLIENT', payload: { id } });
    }

    async function importarLote(lista: Omit<Client, 'id' | 'criadoEm' | 'status'>[]) {
        const criados = await request<Client[]>('/clients/lote', {
            method: 'POST',
            body: JSON.stringify(lista),
        });
        if (criados) {
            criados.forEach((c) => dispatch({ type: 'ADD_CLIENT', payload: c }));
        }
    }

  return (
    <ClientsContext.Provider value={{ state, carregando, erroCarregamento, criarCliente, moverStatus, removerCliente, importarLote }}>
      {children}
    </ClientsContext.Provider>
  );
}

export function useClients(): ClientsContextType {
  const contexto = useContext(ClientsContext);
  if (!contexto) {
    throw new Error('useClients deve ser usado dentro do ClientsProvider');
  }
  return contexto;
}