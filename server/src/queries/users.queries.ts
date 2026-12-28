import pool from "../db";

export interface UserRow {
    id: number,
    email: string,
    password_hash: string,
};

export type UserPublic = Pick<UserRow, 'id' | 'email'>;

export const usersRepo = {

    async buscarPorEmail(email: string): Promise<UserRow | null> {
        const result = await pool.query<UserRow>(
            'SELECT * FROM users WHERE email = $1'
            , [email]);
        return result.rows[0] ?? null
    },

    async criarUsuario(email: string, password_hash: string): Promise<UserPublic> {
        const result = await pool.query<UserRow>(
            'INSERT INTO users (email,password_hash) VALUES ($1,$2) RETURNING id,email'
            , [email, password_hash]);
        const row = result.rows[0];
        if (!row) throw new Error('INSERT não retornou a linha criada');
        return row
    },
}