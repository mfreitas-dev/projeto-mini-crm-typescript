import { useState, useEffect } from "react";
import { ClientsProvider } from "./ClientsContext";
import { Board } from "./components/Board";
import { ClientForm } from "./components/ClientForm";
import { Login } from "./components/Login";
import { ImportarLote } from "./components/ImportarLote";
import { AUTH_EXPIRED_EVENT } from "./api";

function tokenValido(): boolean {
  const token = localStorage.getItem('token');
  if (!token) return false;
  try {
    const partes = token.split('.');
    const meio = partes[1];
    if (!meio) return false;
    const base64 = meio.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const payload = JSON.parse(atob(padded));
    return typeof payload.exp === 'number' && payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

function App() {
  const [logado, setLogado] = useState(() => tokenValido());

  useEffect(() => {
    const expirou = () => setLogado(false);
    window.addEventListener(AUTH_EXPIRED_EVENT, expirou);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, expirou);
  }, []);

  if (!logado) {
    return <Login onLogin={() => setLogado(true)} />;
  }
  return (
    <ClientsProvider>
      <ClientForm/>
      <ImportarLote />
      <Board />
    </ClientsProvider>
  );
}

export default App;