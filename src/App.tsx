import { ClientsProvider } from "./ClientsContext";
import { Board } from "./components/Board";
import { ClientForm } from "./components/ClientForm";

function App() {
  return (
    <ClientsProvider>
      <ClientForm/>
      <Board />
    </ClientsProvider>
  );
}

export default App;