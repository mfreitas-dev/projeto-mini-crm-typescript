import pool from "../db";

export type Status = 'lead' | 'proposta' | 'negociacao' | 'fechado' | 'perdido';

export interface Client {
    id: string,
    criadoEm: Date,
    nome: string,
    empresa: string,
    contato: string,
    valorEstimado: number,
    status: Status,
    notas: string,
};

export interface ClientRow {
    id: string,
    criado_em: Date,
    nome: string,
    empresa: string,
    contato: string,
    valor_estimado: string,
    status: Status,
    notas: string,
};

function rowToClient(row: ClientRow): Client {
    const id = row.id;
    const criadoEm = row.criado_em;
    const nome = row.nome;
    const empresa = row.empresa;
    const contato = row.contato;
    const valorEstimado = Number(row.valor_estimado);
    const status = row.status;
    const notas = row.notas;

    return {id,criadoEm,nome,empresa,contato,valorEstimado,status,notas}
};

export const clientsRepo = {

    async criarCliente(
        nome: string,
        empresa: string,
        contato: string,
        valor_estimado: number,
        notas: string
        ): Promise<Client> {
        const result = await pool.query<ClientRow>(
            "INSERT INTO clients (nome,empresa,contato,valor_estimado,notas) VALUES($1,$2,$3,$4,$5) RETURNING *"
            ,[nome,empresa,contato,valor_estimado,notas]);
        const row = result.rows[0];
        if (!row) throw new Error('INSERT não retornou a linha criada');
        return rowToClient(row);
    },

    async criarClientesEmLote(lista: Omit<Client, 'id' | 'criadoEm' | 'status'>[]): Promise<Client[]> {
        const client = await pool.connect();
        try {
            await client.query('BEGIN');

            const criados: Client[] = [];
            for (const c of lista) {
                const result = await client.query<ClientRow>(
                    `INSERT INTO clients (nome, empresa, contato, valor_estimado, notas) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
                    [c.nome, c.empresa, c.contato, c.valorEstimado, c.notas]
                );
                const row = result.rows[0];
                if (!row) throw new Error('INSERT não retornou a linha criada');
                criados.push(rowToClient(row));
            };
            
            await client.query('COMMIT');
            return criados;
        } catch (error) {
            await client.query('ROLLBACK');
            throw error;
        } finally {
            client.release();
        }
    },

    async listarClientes(): Promise<Client[]> {
        const result = await pool.query<ClientRow>(
            'SELECT * FROM clients ORDER BY criado_em DESC');
        return result.rows.map(rowToClient);
    },

    async buscarPorId(id: string): Promise<Client | null> {
        const result = await pool.query<ClientRow>(
            'SELECT * FROM clients WHERE id = $1'
            , [id]);
        const row = result.rows[0];
        return row ? rowToClient(row) : null;
    },

    async atualizarStatus(status: Status, id: string): Promise<Client | null> {
        const result = await pool.query<ClientRow>(
        'UPDATE clients SET status = $1 WHERE id=$2 RETURNING *',
        [status, id]
        );
        const row = result.rows[0];
        return row ? rowToClient(row) : null;
    },

    async atualizarNotas(notas: string, id: string): Promise<Client | null> {
        const result = await pool.query<ClientRow>(
        'UPDATE clients  SET notas = $1 WHERE id=$2 RETURNING *',
        [notas, id]
        );
        const row = result.rows[0];
        return row ? rowToClient(row) : null;
    },

    async deletarCliente(id: string): Promise<boolean> {
        const result = await pool.query(
            'DELETE FROM clients WHERE id = $1'
            , [id]);
        return (result.rowCount ?? 0) > 0;
    },
}