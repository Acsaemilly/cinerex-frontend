const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1";

async function login(email, senha) {
    const resposta = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha })
    });

    if (!resposta.ok) {
        const dados = await resposta.json().catch(() => ({}));
        throw new Error(dados.detail || dados.erro || dados.message || "Falha ao autenticar no servidor");
    }

    return await resposta.json();
}

async function me(token) {
    const resposta = await fetch(`${BASE_URL}/auth/me`, {
        method: "GET",
        headers: { "Authorization": `Bearer ${token}`}
    });

    if (!resposta.ok) {
        throw new Error("Falha ao obter o usuario autenticado");
    }

    return await resposta.json();
}

export { login, me };