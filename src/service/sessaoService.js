import * as api from "../service/api.js";

export async function listarSessoes() {
    return await api.send("/sessoes");
}

export async function criarSessao(sessao) {
    return await api.send("/sessoes", "POST", JSON.stringify(sessao));
}

export async function deletarSessao(id) {
    return await api.send(`/sessoes/${id}`, "DELETE");
}