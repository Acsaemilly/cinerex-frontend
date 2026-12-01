import * as api from "../service/api";

async function listarFilmes() {
    return await api.send("/filmes");
}

async function buscarFilmePorId(id) {
    return await api.send(`/filmes/${id}`);
}

async function criarFilme(filme) {
    const resposta = await api.send("/filmes", "POST", JSON.stringify(filme));

    const location = resposta.headers.get("Location");
    const id = location ? Number(location.split("/").pop()) : null;
    return { id, ...payload, foto: filme.foto, descricao: filme.descricao, duracao: filme.duracao, genero: filme.genero };
}

async function atualizarFilme(id, filme) {
    const resposta = await api.send(`/filmes/${id}`, "PUT", JSON.stringify(filme));
    return { id, ...payload, foto: filme.foto, descricao: filme.descricao, duracao: filme.duracao, genero: filme.genero };
}

async function deletarFilme(id) {
    const resposta = await api.send(`/filmes/${id}`, "DELETE");
}

export {
    listarFilmes,
    buscarFilmePorId,
    criarFilme,
    atualizarFilme,
    deletarFilme
};
