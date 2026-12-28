import { useState } from "react";
import { ClientsProvider } from "./ClientsContext";
import { Board } from "./components/Board";
import { ClientForm } from "./components/ClientForm";
import { Login } from "./components/Login";
import { ImportarLote } from "./components/ImportarLote";

function App() {
  const [logado, setLogado] = useState(() => !!localStorage.getItem('token'));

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