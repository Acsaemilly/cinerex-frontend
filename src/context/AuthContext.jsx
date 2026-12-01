import { createContext, useContext, useState } from "react";
import * as authService from "../service/authService.js";
import * as api from "../service/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    // Restaura a sessão salva para que o token/usuário sobrevivam a um F5.
    const [token, setToken] = useState(() => api.getToken());
    const [usuario, setUsuario] = useState(() => api.getUsuario());

    async function entrar(email, senha) {
        const dados = await authService.login(email, senha);
        api.setToken(dados.token);
        setToken(dados.token);

        const perfil = await authService.me();
        api.setUsuario(perfil);
        setUsuario(perfil);
    }

    async function sair() {
        api.setUsuario(null);
        api.setToken(null);
        setUsuario(null);
        setToken(null);
    }

    const value = {
        token,
        usuario,
        entrar,
        sair
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
