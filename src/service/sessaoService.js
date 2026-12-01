import * as api from "../service/api";

export async function listarSessoes() {
    return await api.send("/sessoes");
}