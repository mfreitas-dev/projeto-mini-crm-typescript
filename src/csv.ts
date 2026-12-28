import type { Client } from './types';

export function parseCsv(texto: string): Omit<Client, 'id' | 'criadoEm' | 'status'>[] {
  const linhas = texto.trim().split('\n').map((l) => l.trim()).filter(Boolean);
  const [cabecalho, ...dados] = linhas;
  const colunas = cabecalho.split(',').map((c) => c.trim());

  return dados.map((linha) => {
    const valores = linha.split(',').map((v) => v.trim());
    const registro: Record<string, string> = {};
    colunas.forEach((col, i) => {
      registro[col] = valores[i] ?? '';
    });

    const empresa = registro.empresa ?? '';
    return {
      nome: registro.nome || empresa,
      empresa,
      contato: registro.contato ?? '',
      valorEstimado: Number(registro.valorEstimado),
      notas: registro.notas ?? '',
    };
  });
}