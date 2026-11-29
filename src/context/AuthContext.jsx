import { createContext, useContext, useState } from "react";
import * as authService from "../service/authService.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(null);
    const [token, setToken] = useState(null);

    async function entrar(email, senha) {
        const dados = await authService.login(email, senha);
        setToken(dados.token);
        setUsuario(await authService.me());
    }

    async function sair() {
        setUsuario(null);
        setToken(null);
    }

    const value = {
        usuario,
        token,
        autenticado: usuario !== null,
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
