import { ClientsProvider } from "./ClientsContext";
import { Board } from "./components/Board";

function App() {
  return (
    <ClientsProvider>
      <Board />
    </ClientsProvider>
  );
}

export default App;