// Cliente HTTP autenticado. O token é definido pelo AuthContext (login/logout).
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1";

export function getToken() {
    return localStorage.getItem("cinerex_token");
}

export function setToken(token) {
    localStorage.setItem("cinerex_token", token);
}

export function getUsuario() {
    return JSON.parse(localStorage.getItem("cinerex_usuario"));
}

export function setUsuario(usuario) {
    localStorage.setItem("cinerex_usuario", JSON.stringify(usuario));
}

export async function send(path, method = "GET", body) {
    const token = getToken();
    const obj = {
        method,
        body,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        }
    };
    const res = await fetch(`${BASE_URL}${path}`, obj);
    console.log(path);
    console.log(obj);

    if (!res.ok) {
        // Token expirado/inválido: descarta a sessão e volta para o início (rota protegida leva ao login)
        if (res.status === 401 && token) {
            token = null;
            // Limpa a sessão salva pelo AuthContext, senão o F5 restauraria o token expirado (loop)
            localStorage.removeItem("cinerex_token");
            localStorage.removeItem("cinerex_usuario");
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

    return res.status === 204 ? null : res.json();
}