import * as api from "../service/api";

// Ajuste aqui se o endpoint do backend for diferente (ex: "/salas")
const PATH = "/sala";

function sanitizarPayloadSala(sala, { incluirStatus = false } = {}) {
    const payload = {
        nome: sala.nome?.trim(),
        numeroAssentos: Number(sala.numeroAssentos),
        tipoSala: sala.tipoSala,
    };

    // Sala nova sempre nasce NORMAL no backend; status só é enviado na edição
    if (incluirStatus) {
        payload.status = sala.status;
    }

    return payload;
}

export async function listarSalas() {
    return await api.send(PATH);
}

export async function buscarSalaPorId(id) {
    return await api.send(`${PATH}/${id}`);
}

export async function criarSala(sala) {
    const payload = sanitizarPayloadSala(sala);
    return await api.send(PATH, "POST", JSON.stringify(payload));
}

export async function atualizarSala(id, sala) {
    const payload = sanitizarPayloadSala(sala, { incluirStatus: true });
    return await api.send(`${PATH}/${id}`, "PUT", JSON.stringify(payload));
}

export async function deletarSala(id) {
    return await api.send(`${PATH}/${id}`, "DELETE");
}