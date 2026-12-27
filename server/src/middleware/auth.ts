import 'dotenv/config';
import { NextFunction , Request, Response } from 'express';
import jwt from 'jsonwebtoken';

export function authMiddleware(req: Request, res: Response, next: NextFunction){
    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.includes('Bearer ')){
        return res.status(401).json({erro: "Requisicao sem token"})
    };

    const token = authHeader.split(" ")[1];
    if (!token) {
        return res.status(401).json({ erro: "Requisicao sem token" });
    };

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
        throw new Error('O JWT_SECRET não está configurado');
    }

    try {
        const validacao = jwt.verify(token, jwtSecret);
        next();
    } catch (error) {
        console.error(error);
        return res.status(401).json({ erro: 'Token invalido' });
    }

};

