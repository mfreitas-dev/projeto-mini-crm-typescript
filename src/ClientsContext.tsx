import { loadState, saveState } from "./load_save_state";
import type { Action, Client } from "./types";
import { type Dispatch, type ReactNode, createContext, useContext, useEffect, useReducer } from 'react';

type ClientsContextType = {
  state: Client[];
  dispatch: Dispatch<Action>;
};

const ClientsContext = createContext<ClientsContextType | undefined>(undefined);

export function clientsReducer(state: Client[], action: Action): Client[] {
    switch (action.type){
        case 'ADD_CLIENT':
            return [...state, {...action.payload, id: crypto.randomUUID()}];
        case 'REMOVE_CLIENT':
            return state.filter((cliente) => cliente.id !== action.payload.id);
        case 'EDIT_CLIENT':
            return state.map((cliente) => 
            (cliente.id === action.payload.id) 
            ? {...cliente, ...action.payload } 
            : cliente
        );
        case 'MOVE_STATUS':
            return state.map((cliente) =>
                (cliente.id === action.payload.id)
                ? { ...cliente, status: action.payload.status }
                : cliente
                );
        default: {
            const _exhaustiveCheck: never = action;
            void _exhaustiveCheck
            return state;
        }
    };
};

type ClientsProviderProps = {
  children: ReactNode;
};

export function ClientsProvider({ children }: ClientsProviderProps){
    const [state, dispatch] = useReducer(clientsReducer, [], () => loadState<Client[]>('clients') ?? [] );

    useEffect(() => {
        saveState('clients', state)
    }, [state]);

    return (
        <ClientsContext.Provider value={{state,dispatch}}>
            {children}
        </ClientsContext.Provider>
    )
};

export function useClients(): ClientsContextType {
    const contextoClients = useContext(ClientsContext);
    if(!contextoClients){
        throw new Error("useClients deve ser usados dentro do ClientsProvider")
    };
    return contextoClients
};