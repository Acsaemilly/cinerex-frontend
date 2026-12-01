import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from "react-router";
import Sidebar from "../components/Sidebar";
import AdicionarSessaoModal from '../components/AdicionarSessaoModal';
import * as api from "../service/api";
import * as sessaoService from "../service/sessaoService";
import * as ingressoService from "../service/ingressoService";
import * as salaService from "../service/salaService";
import * as filmeService from "../service/filmeService";

function SessoesCard({ sala, sessoes, onDelete, onCriarIngresso }) {
    const linhas = sessoes.map((sessao) => (
        <div key={sessao.id} className="border-bottom py-2">
            <div className="d-flex flex-row justify-content-between align-items-center">
                <p className="m-0 fw-semibold text-dark">#{sessao.id} [{sessao.data}] {sessao.horario}</p>
                <div className='d-flex flex-row gap-2'>
                    <i
                        className="bi bi-trash text-danger"
                        aria-hidden="true"
                        style={{ cursor: "pointer", fontSize: "1.2rem" }}
                        title="Excluir sessão"
                        onClick={() => onDelete(sessao.id)}
                    />
                    <i
                        className="bi bi-card-text text-primary"
                        aria-hidden="true"
                        style={{ cursor: "pointer", fontSize: "1.2rem" }}
                        title="Criar ingresso"
                        onClick={() => onCriarIngresso(sessao.id)}
                    />
                </div>
            </div>
        </div>
    ));

    return (
        <div className="d-flex flex-column m-2 border border-danger border-2 rounded-3 shadow-sm p-3 bg-white">
            <h5 className="text-danger fw-bold">{sala}</h5>
            {linhas}
        </div>
    );
}

function SessoesCards({ sessoes, onDelete, onCriarIngresso }) {
    const agrupados = Object.groupBy(sessoes, ({ sala }) => sala);

    return Object.entries(agrupados).map(([sala, sessoesAgrupadas]) => (
        <SessoesCard
            key={sala}
            sala={sala}
            sessoes={sessoesAgrupadas}
            onDelete={onDelete}
            onCriarIngresso={onCriarIngresso}
        />
    ));
}

export default function FilmeSessoesPage() {
    const navigate = useNavigate();
    const { filmeId } = useParams();
    const location = useLocation();

    const [ salas, setSalas ] = useState([]);
    const [ filme, setFilme ] = useState(location.state?.filme || null);
    const [ sessoes, setSessoes ] = useState([]);
    const [ modalAberto, setModalAberto ] = useState(false);
    const [ carregandoFilme, setCarregandoFilme ] = useState(!location.state?.filme);

    useEffect(() => {
        salaService.listarSalas().then(salasCarregadas => setSalas(salasCarregadas));
        sessaoService.listarSessoes().then(sessoesCarregadas => setSessoes(
            sessoesCarregadas.filter(sessao => sessao.filme == filme.nome)
        ));
    }, []);

    function onDelete(id) {
        sessaoService.deletarSessao(id).then(() => {
            setSessoes(sessoes.filter((sessao) => sessao.id !== id));
        });
    }

    function onCriarIngresso(id) {
        alert(`Ingresso para a sessao ${id} criado!`);
        ingressoService.criarIngresso(false, id);
    }

    async function onSalvar(sessao) {
        const oFilme = await filmeService.buscarFilmePorId(filmeId);
        const salaEscolhida = salas.find(sala => sala.nome == sessao.sala);
        const dataISO = sessao.data.split("/").reverse().join("-");
        let [horaString, minutoString] = sessao.horario.split(":");
        let hora = Number(horaString);
        let minuto = Number(minutoString);
        minuto += oFilme.duracao;
        while (minuto >= 60) {
            minuto -= 60;
            hora++;
        }
        const obj = {
            filmeId: Number(filmeId),
            salaId: salaEscolhida.id,
            inicio: `${dataISO} ${sessao.horario}`,
            fim: `${dataISO} ${hora.toLocaleString("en-US", { minimumIntegerDigits: 2, useGrouping: false })}:${minuto.toLocaleString("en-US", { minimumIntegerDigits: 2, useGrouping: false })}`
        };
        sessaoService.criarSessao(obj).then(sessaoCriada => setSessoes(sessoes.concat(sessaoCriada)));
    }

    if (carregandoFilme) {
        return (
            <div className="d-flex flex-row min-vh-100" style={{ backgroundColor: "#191919" }}>
                <Sidebar />
                <main className="d-flex flex-column flex-grow-1 text-light justify-content-center align-items-center">
                    <div className="spinner-border text-danger mb-3" role="status"></div>
                    <p>Carregando informações da sessão...</p>
                </main>
            </div>
        );
    }

    if (!filme) {
        return (
            <div className="d-flex flex-row min-vh-100" style={{ backgroundColor: "#191919" }}>
                <Sidebar />
                <main className="d-flex flex-column flex-grow-1 text-light justify-content-center align-items-center">
                    <h4>Filme não encontrado</h4>
                    <p className="text-secondary">
                        {erroFilme || "O filme solicitado não foi localizado."}
                    </p>
                    <button className="btn btn-danger mt-3" onClick={() => navigate('/filmes')}>
                        Voltar para Filmes
                    </button>
                </main>
            </div>
        );
    }

    return (
        <div className="d-flex flex-row min-vh-100">
            <Sidebar />
            <main className="d-flex flex-column flex-grow-1 text-light" style={{ backgroundColor: "#191919"}}>
                <div className="d-flex m-4 m-lg-5 justify-content-between align-items-center">
                    <h1 className="text-danger font-poetsen m-0">Sessões do Filme</h1>
                    <button
                        className="btn btn-danger text-uppercase fw-bold rounded-2 px-4 py-2"
                        onClick={() => setModalAberto(true)}
                    >
                        ADICIONAR SESSÃO
                    </button>
                </div>

                <div className="d-flex flex-column flex-grow-1 justify-content-start align-items-center px-4 pb-5">
                    <div className="d-flex flex-column flex-md-row text-bg-light p-4 w-100 max-w-4xl rounded-4 shadow" style={{ maxWidth: '950px' }}>
                        <div className="d-flex flex-column align-items-center align-items-md-start mb-3 mb-md-0" style={{ minWidth: "220px" }}>
                            {filme.foto ? (
                                <img
                                    src={filme.foto}
                                    width="200px"
                                    className="rounded-3 shadow-sm object-fit-cover"
                                    style={{ height: "290px" }}
                                    alt={filme.nome}
                                />
                            ) : (
                                <div
                                    className="bg-dark text-white rounded-3 d-flex flex-column align-items-center justify-content-center p-3 shadow-sm"
                                    style={{ width: "200px", height: "290px" }}
                                >
                                    <i className="bi bi-film fs-1 text-danger mb-2"></i>
                                    <span className="small text-center fw-bold">{filme.nome}</span>
                                </div>
                            )}

                            <div className="mt-3">
                                <button
                                    type="button"
                                    className="btn btn-link text-dark p-0 d-flex align-items-center gap-2 text-decoration-none"
                                    onClick={() => navigate('/filmes')}
                                    title="Voltar aos filmes"
                                >
                                    <i className="bi bi-arrow-left-circle-fill fs-4 text-danger"></i>
                                    <span className="fw-semibold">Voltar aos Filmes</span>
                                </button>
                            </div>
                        </div>

                        <div className="ps-md-4 d-flex flex-column flex-grow-1 w-100">
                            <h3 className="fw-bold text-dark mb-1">{filme.nome}</h3>
                            <div className="small text-secondary mb-3">
                                {filme.diretor && <span><strong>Diretor:</strong> {filme.diretor}</span>}
                                {filme.diretor && filme.ano && <span> • </span>}
                                {filme.ano && <span><strong>Ano:</strong> {filme.ano}</span>}
                                {filme.preco != null && (
                                    <span className="ms-2 badge bg-danger fs-7">
                                        R$ {Number(filme.preco).toFixed(2).replace('.', ',')}
                                    </span>
                                )}
                            </div>

                            <h5 className="text-secondary fw-semibold mb-2">Salas e Horários Disponíveis</h5>
                            {sessoes.length === 0 ? (
                                <p className="text-muted fst-italic">Nenhuma sessão agendada para este filme.</p>
                            ) : (
                                <SessoesCards sessoes={sessoes} onDelete={onDelete} onCriarIngresso={onCriarIngresso} />
                            )}
                        </div>
                    </div>
                </div>

                {modalAberto && (
                    <AdicionarSessaoModal
                        onSalvar={onSalvar}
                        onFechar={() => setModalAberto(false)}
                    />
                )}
            </main>
        </div>
    );
}
