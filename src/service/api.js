// Cliente HTTP autenticado. O token é definido pelo AuthContext (login/logout).
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1";

export function getToken() {
    return localStorage.getItem("cinerex_token");
}

export function setToken(token) {
    if (token) {
        localStorage.setItem("cinerex_token", token);
    } else {
        localStorage.removeItem("cinerex_token");
    }
}

export function getUsuario() {
    try {
        return JSON.parse(localStorage.getItem("cinerex_usuario"));
    } catch {
        return null;
    }
}

export function setUsuario(usuario) {
    if (usuario) {
        localStorage.setItem("cinerex_usuario", JSON.stringify(usuario));
    } else {
        localStorage.removeItem("cinerex_usuario");
    }
}

export function deleteToken() {
    localStorage.removeItem("cinerex_token");
}

export function deleteStoredUser() {
    localStorage.removeItem("cinerex_usuario");
}

export async function send(path, method = "GET", body) {
    console.log(`${method} ${BASE_URL}${path} ${body}`);
    let token = getToken();
    const obj = {
        method,
        body,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        }
    };
    const res = await fetch(`${BASE_URL}${path}`, obj);

    if (!res.ok) {
        // Token expirado/inválido: descarta a sessão e volta para o início (rota protegida leva ao login)
        if (res.status === 401 && token) {
            setToken(null);
            setUsuario(null);
            window.location.href = "/";
            return new Promise(() => {}); // página vai recarregar; evita alert de erro
        }

        let mensagem = `Erro ${res.status}`;
        try {
            const corpo = await res.json();
            if (corpo.erros) mensagem = Object.values(corpo.erros).join("\n");
            else mensagem = corpo.detail || corpo.message || corpo.mensagem || mensagem;
        } catch { /* sem corpo */ }

        const erro = new Error(mensagem);
        erro.status = res.status;
        throw erro;
    }

    if (res.status === 204) return null;

    // Alguns endpoints (ex.: POST /filmes) respondem 201 sem corpo.
    const texto = await res.text();
    return texto ? JSON.parse(texto) : null;
}
