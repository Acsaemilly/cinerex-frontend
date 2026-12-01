import { createContext, useContext, useState } from "react";
import * as authService from "../service/authService.js";
import { definirToken } from "../service/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(() => {
        const salvo = localStorage.getItem("cinerex_usuario");
        try {
            return salvo ? JSON.parse(salvo) : null;
        } catch {
            return null;
        }
    });
    const [token, setToken] = useState(() => {
        const salvo = localStorage.getItem("cinerex_token") || null;
        definirToken(salvo); // sessão restaurada (F5): entrega o token ao cliente da API
        return salvo;
    });

    async function entrar(email, senha) {
        const dados = await authService.login(email, senha);
        const jwt = dados.token;
        definirToken(jwt); // usado pelas chamadas /ingressos, /funcionarios etc.
        setToken(jwt);
        localStorage.setItem("cinerex_token", jwt);

        try {
            const perfil = await authService.me(jwt);
            setUsuario(perfil);
            localStorage.setItem("cinerex_usuario", JSON.stringify(perfil));
        } catch (err) {
            console.warn("Não foi possível carregar dados do usuário autenticado:", err.message);
            // Salva objeto básico a partir do email
            const fallbackUser = { email };
            setUsuario(fallbackUser);
            localStorage.setItem("cinerex_usuario", JSON.stringify(fallbackUser));
        }
    }

    async function sair() {
        definirToken(null);
        setUsuario(null);
        setToken(null);
        localStorage.removeItem("cinerex_token");
        localStorage.removeItem("cinerex_usuario");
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