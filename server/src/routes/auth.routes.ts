import { Router, Request, Response } from 'express';
import { usersRepo } from '../queries/users.queries';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const UsersRouter = Router();

UsersRouter.post('/', async (req: Request, res: Response) => {
    try {
        const {email,senha} = req.body;
        const emailSanitizado = email?.trim().toLowerCase();
        const senhaSanitizada = senha?.trim();
        if(emailSanitizado === '' || senhaSanitizada === ''){
            return res.status(400).json({erro: 'Email ou senha inválido'})
        }
        if (!emailSanitizado.includes('@')) {
            return res.status(400).json({erro: 'Formato de Email inválido'})
        }

        const user = await usersRepo.buscarPorEmail(email);
        if (!user) {
            return res.status(401).json({erro: 'Credenciais inválidas'})
        };
        const senhaBate = await bcrypt.compare(senha, user?.password_hash);
        if (!senhaBate) {
            return res.status(401).json({erro: 'Credenciais inválidas'})
        };

        const token = jwt.sign(  
            { id: user.id},
            process.env.JWT_SECRET as string,
            { expiresIn: '2d' }
        );
        return res.json({token})

    } catch (error) {
        console.error(error);    
        return res.status(500).json({ erro: 'Erro ao criar Usuário' });
    }
});
