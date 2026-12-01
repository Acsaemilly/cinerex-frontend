import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import Sidebar from "../components/Sidebar";
import * as filmeService from "../service/filmeService.js";
import { resolverFoto } from "../utils/posterFilme.js";

function FilmeSessaoCard({ filme }) {
    const navigate = useNavigate();
    const precoFormatado = filme.preco != null
        ? Number(filme.preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
        : null;

    return (
        <div
            className="card bg-light text-black border-0 rounded-3 p-3 h-100 shadow-sm"
            role="button"
            onClick={() => navigate(`/filmes/${filme.id}/sessoes`, { state: { filme } })}
            style={{ cursor: "pointer" }}
        >
            {filme.foto ? (
                <img
                    className="card-img-top rounded-2 object-fit-cover"
                    src={filme.foto}
                    alt={`Pôster de ${filme.nome}`}
                    style={{ height: "260px" }}
                />
            ) : (
                <div
                    className="bg-secondary-subtle rounded-2 d-flex flex-column align-items-center justify-content-center"
                    style={{ height: "260px" }}
                >
                    <i className="bi bi-film fs-1 text-danger mb-2"></i>
                    <span className="small text-muted">Sem foto</span>
                </div>
            )}

            <div className="card-body px-0 pb-0">
                <h5 className="card-title text-truncate fw-bold" title={filme.nome}>
                    {filme.nome}
                </h5>
                <p className="card-text text-secondary small mb-1 text-truncate">
                    {filme.diretor && <span>{filme.diretor}</span>}
                    {filme.diretor && filme.ano && <span> • </span>}
                    {filme.ano && <span>{filme.ano}</span>}
                </p>
                {precoFormatado && (
                    <span className="fw-bold text-danger">
                        {precoFormatado}
                    </span>
                )}
            </div>
        </div>
    );
}

function FilmeSessoesCards({ filmes }) {
    return filmes.map((filme) => (
        <FilmeSessaoCard key={filme.id} filme={filme} />
    ));
}

export default function SessoesPage() {
    const [filmes, setFilmes] = useState([]);
    const [erro, setErro] = useState(null);

    useEffect(() => {
        let ativo = true;
        filmeService.listarFilmes()
            .then((lista) => {
                if (ativo) {
                    setFilmes((lista || []).map((f) => ({
                        ...f,
                        foto: resolverFoto(f)
                    })));
                }
            })
            .catch((e) => {
                if (ativo) setErro(e.message || "Não foi possível carregar os filmes.");
            });
        return () => {
            ativo = false;
        };
    }, []);

    return (
        <div className="d-flex min-vh-100" style={{ backgroundColor: "#181818" }}>
            <div className="flex-shrink-0">
                <Sidebar />
            </div>

            <main className="flex-grow-1 p-4 p-lg-5" style={{ minWidth: 0 }}>
                <div className="d-flex w-100 justify-content-between align-items-center">
                    <h1 className="text-danger font-poetsen">Sessões por Filme</h1>
                </div>

                {erro && (
                    <div className="alert alert-danger mt-4" role="alert">
                        {erro}
                    </div>
                )}

                <div
                    className="d-grid gap-4 mt-5"
                    style={{
                        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                    }}
                >
                    <FilmeSessoesCards filmes={filmes} />
                </div>
            </main>
        </div>
    );
}
