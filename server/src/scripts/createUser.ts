import 'dotenv/config';
import bcrypt from 'bcrypt';
import { usersRepo } from '../queries/users.queries';
import pool from '../db';

async function createuserAdmin() {
        const email = process.argv[2];
        const senha = process.argv[3];
        const emailSanitizado = email?.trim().toLowerCase();
        const senhaSanitizada = senha?.trim();

        if(!emailSanitizado || !senhaSanitizada){
            throw new Error('Email ou senha inválidos/inexistentes');
        }

        if (!emailSanitizado.includes('@')) {
            throw new Error('Formato de email inválido');
        }

        const hash = await bcrypt.hash(senhaSanitizada, 10);

        const admin = usersRepo.criarUsuario(emailSanitizado, hash);
        console.log('Admin criado ==>' + ' ID: ' + (await admin).id + ' EMAIL: ' + (await admin).email)
};

createuserAdmin()
  .catch(console.error)
  .finally(() => pool.end());