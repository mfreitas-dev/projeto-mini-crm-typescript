import { useState } from 'react';
import { parseCsv } from '../csv';
import { useClients } from '../ClientsContext';

export function ImportarLote() {
  const [texto, setTexto] = useState('');
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);
  const { importarLote } = useClients();

  async function handleImportar() {
    setErro('');
    setEnviando(true);
    try {
      const lista = parseCsv(texto);
      await importarLote(lista);
      setTexto('');
    } catch (error) {
      setErro(error instanceof Error ? error.message : 'Erro ao importar');
    } finally {
      setEnviando(false);
    }
  }

return (
  <div className="ImportarLote">
    <details>
      <summary>Importar clientes em lote</summary>
      <textarea
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        rows={6}
        placeholder="Cole aqui o CSV"
      />
      {erro && <p className="ImportarLote-erro">{erro}</p>}
      <button onClick={handleImportar} disabled={enviando || !texto.trim()}>
        {enviando ? 'Importando...' : 'Importar clientes'}
      </button>
    </details>
  </div>
);
}