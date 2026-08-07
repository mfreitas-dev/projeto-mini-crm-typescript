import type { Action, Client } from "./types";
import { Dispatch, createContext } from 'react';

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
            return state;
        }
    };
};

type ClientsProviderProps = {
  children: ReactNode;
};

export function ClientsProvider({ children }: ClientsProviderProps){

}