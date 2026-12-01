import * as api from "../service/api";

async function login(email, senha) {
    return await api.send("/auth/login", "POST", JSON.stringify({ email, senha }));
}

async function me() {
    return await api.send("/auth/me");
}

export { login, me };
