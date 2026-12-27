import { useState } from "react";
import type { UserLogin } from "../types";
import { request } from "../api";

type LoginProps = { onLogin: () => void };

export function Login({ onLogin }: LoginProps){
    const [formData, setFormData] = useState<UserLogin>({
        email: '',
        senha: '',
    });
    const [erro, setErro] = useState('')

    function handleChange(campo: keyof typeof formData, valor: string) {
        setFormData((prev) => ({ ...prev, [campo]: valor }));
    };

    async function handleSubmit(e: React.SubmitEvent) {
        e.preventDefault();
        setErro('');
        
        try {
            const body = JSON.stringify({ email: formData.email, senha: formData.senha });
            const resposta = await request<{ token: string }>('/auth/', {method: 'POST', body: body});
            if(resposta){
                localStorage.setItem('token', resposta.token)
            };
            onLogin();
        } catch (error) {
            setErro('Email ou senha inválidos. Tente novamente');
            setFormData({
                email: '',
                senha: '',
            });             
        };   
    };

    return(
        <div className="ClientForm">
            {erro && <p>{erro}</p>}
            <form onSubmit={(event) => handleSubmit(event)}>
                <div className="form-group">
                    <label htmlFor="inputEmail">Email:</label>
                    <input id="inputEmail" 
                    type="email" 
                    value={formData.email} 
                    onChange={(e) => handleChange('email', e.target.value)} required autoComplete="email" />
                </div>
                <div className="form-group">
                    <label htmlFor="inputSenha">Senha:</label>
                    <input id="inputSenha" 
                    type="password" value={formData.senha} 
                    onChange={(e) => handleChange('senha', e.target.value)} required autoComplete="current-password" />
                </div>
                <button type="submit">Fazer Login</button>
            </form>
        </div>
    )
};