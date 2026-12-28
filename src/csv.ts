import type { Client } from './types';

export function parseCsv(texto: string): Omit<Client, 'id' | 'criadoEm' | 'status'>[] {
  const linhas = texto.trim().split('\n').map((line) => line.trim()).filter(Boolean);
  const [cabecalho, ...dados] = linhas;
  const colunas = cabecalho.split(',');

  return dados.map((linha) => {
    const valores = linha.split(',');
    const registro: Record<string, string> = {};
    colunas.forEach((col, i) => {
      registro[col] = valores[i] ?? '';
    });
    return {
      nome: registro.nome,
      empresa: registro.empresa,
      contato: registro.contato,
      valorEstimado: Number(registro.valorEstimado),
      notas: registro.notas ?? '',
    };
  });
};