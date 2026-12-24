import 'dotenv/config';
import bcrypt from 'bcrypt';
import { usersRepo } from '../queries/users.queries';
import pool from '../db';

async function createUserAdmin() {
        const email = process.argv[2];
        const senha = process.argv[3];
        const emailSanitizado = email?.trim().toLowerCase();

        if(!emailSanitizado || !senha){
            throw new Error('Email ou senha inválidos/inexistentes');
        }

        if (!emailSanitizado.includes('@')) {
            throw new Error('Formato de email inválido');
        }

        const hash = await bcrypt.hash(senha, 10);

        const admin = await usersRepo.criarUsuario(emailSanitizado, hash);
        console.log('Admin criado ==>' + ' ID: ' + admin.id + ' EMAIL: ' + admin.email)
};

createUserAdmin()
  .catch(console.error)
  .finally(() => pool.end());