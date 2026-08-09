import { ClientsProvider } from "./ClientsContext";
import { Board } from "./components/board";

function App() {
  return (
    <ClientsProvider>
      <Board />
    </ClientsProvider>
  );
}

export default App;