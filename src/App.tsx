import { useState } from "react";
import { ClientsProvider } from "./ClientsContext";
import { Board } from "./components/Board";
import { ClientForm } from "./components/ClientForm";
import { Login } from "./components/Login";

function App() {
  const [logado, setLogado] = useState(() => !!localStorage.getItem('token'));

  if (!logado) {
    return <Login onLogin={() => setLogado(true)} />;
  }
  return (
    <ClientsProvider>
      <ClientForm/>
      <Board />
    </ClientsProvider>
  );
}

export default App;