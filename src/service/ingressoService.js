import * as api from "../service/api";

export async function listarIngressos() {
    return await api.send("/ingressos");
}

export async function criarIngresso(meia, sessaoId) {
    return await api.send("/ingressos", "POST", JSON.stringify({ meia, sessaoId }));
}