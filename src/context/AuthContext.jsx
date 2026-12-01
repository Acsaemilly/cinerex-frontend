import { createContext, useContext, useState } from "react";
import * as authService from "../service/authService.js";
import * as api from "../service/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    async function entrar(email, senha) {
        const dados = await authService.login(email, senha);
        const token = dados.token;
        api.setToken(token);
        const perfil = await authService.me(token);
        api.setUsuario(perfil);
    }

    async function sair() {
        api.setUsuario(null);
        api.setToken(null);
    }

    const value = {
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