import * as api from "./api.js";

// FilmeController: @RequestMapping("/api/v1/filmes") (a base /api/v1 já está no api.js)
const PATH = "/filmes";

function sanitizarPayloadFilme(filme) {
    const duracao = filme.duracao === '' || filme.duracao == null
        ? null
        : Number(filme.duracao);

    return {
        nome: filme.nome?.trim(),
        classificacao: filme.classificacao,
        ano: Number(filme.ano),
        diretor: filme.diretor?.trim(),
        preco: Number(filme.preco),
        // Campos opcionais aceitos pelo backend (RequestPostFilme/RequestPutFilme)
        duracao: duracao != null && duracao > 0 ? duracao : null,
        descricao: filme.descricao?.trim() || null,
        genero: filme.genero?.trim() || null,
        distribuicao: filme.distribuicao?.trim() || null,
        foto: filme.foto || null
    };
}

export async function listarFilmes() {
    return await api.send(PATH);
}

export async function buscarFilmePorId(id) {
    return await api.send(`${PATH}/${id}`);
}

export async function criarFilme(filme) {
    // Backend responde 201 sem corpo; a lista é recarregada em seguida.
    return await api.send(PATH, "POST", JSON.stringify(sanitizarPayloadFilme(filme)));
}

export async function atualizarFilme(id, filme) {
    return await api.send(`${PATH}/${id}`, "PUT", JSON.stringify(sanitizarPayloadFilme(filme)));
}

export async function deletarFilme(id) {
    return await api.send(`${PATH}/${id}`, "DELETE");
}
