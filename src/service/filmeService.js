const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1";

function getHeaders(token) {
    const headers = { "Content-Type": "application/json" };
    const resolvedToken = token || localStorage.getItem("cinerex_token");
    if (resolvedToken) {
        headers["Authorization"] = `Bearer ${resolvedToken}`;
    }
    return headers;
}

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

async function listarFilmes(token) {
    const resposta = await fetch(`${BASE_URL}/filmes`, {
        method: "GET",
        headers: getHeaders(token)
    });

    if (!resposta.ok) {
        const erro = await resposta.json().catch(() => ({}));
        throw new Error(erro.detail || erro.message || erro.erro || "Falha ao listar filmes");
    }

    return await resposta.json();
}

async function buscarFilmePorId(id, token) {
    const resposta = await fetch(`${BASE_URL}/filmes/${id}`, {
        method: "GET",
        headers: getHeaders(token)
    });

    if (!resposta.ok) {
        const erro = await resposta.json().catch(() => ({}));
        throw new Error(erro.detail || erro.message || erro.erro || "Falha ao buscar filme");
    }

    return await resposta.json();
}

async function criarFilme(filme, token) {
    const payload = sanitizarPayloadFilme(filme);
    const resposta = await fetch(`${BASE_URL}/filmes`, {
        method: "POST",
        headers: getHeaders(token),
        body: JSON.stringify(payload)
    });

    if (!resposta.ok) {
        const erro = await resposta.json().catch(() => ({}));
        throw new Error(erro.detail || erro.message || erro.erro || "Falha ao cadastrar filme");
    }

    const location = resposta.headers.get("Location");
    const id = location ? Number(location.split("/").pop()) : null;
    return { id, ...payload, foto: filme.foto, descricao: filme.descricao, duracao: filme.duracao, genero: filme.genero };
}

async function atualizarFilme(id, filme, token) {
    const payload = sanitizarPayloadFilme(filme);
    const resposta = await fetch(`${BASE_URL}/filmes/${id}`, {
        method: "PUT",
        headers: getHeaders(token),
        body: JSON.stringify(payload)
    });

    if (!resposta.ok) {
        const erro = await resposta.json().catch(() => ({}));
        throw new Error(erro.detail || erro.message || erro.erro || "Falha ao atualizar filme");
    }

    return { id, ...payload, foto: filme.foto, descricao: filme.descricao, duracao: filme.duracao, genero: filme.genero };
}

async function deletarFilme(id, token) {
    const resposta = await fetch(`${BASE_URL}/filmes/${id}`, {
        method: "DELETE",
        headers: getHeaders(token)
    });

    if (!resposta.ok) {
        const erro = await resposta.json().catch(() => ({}));
        throw new Error(erro.detail || erro.message || erro.erro || "Falha ao excluir filme");
    }

    return true;
}

export {
    listarFilmes,
    buscarFilmePorId,
    criarFilme,
    atualizarFilme,
    deletarFilme,
    BASE_URL
};
