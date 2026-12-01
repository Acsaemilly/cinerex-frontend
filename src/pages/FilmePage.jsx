import { useState, useEffect, useCallback } from 'react';
import Sidebar from '../components/Sidebar.jsx';
import FilmeCard from '../components/FilmeCard.jsx';
import FilmeModal from '../components/FilmeModal.jsx';
import * as filmeService from '../service/filmeService.js';
import { resolverFoto } from '../utils/posterFilme.js';

function FilmePage() {
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filmeEmEdicao, setFilmeEmEdicao] = useState(null);

  const carregarFilmes = useCallback(async () => {
    setCarregando(true);
    setErro(null);
    try {
      const listaApi = await filmeService.listarFilmes();
      setFilmes((listaApi || []).map((filme) => ({
        ...filme,
        foto: resolverFoto(filme),
      })));
    } catch (err) {
      // Sem fallback de dados locais: a página reflete sempre o banco.
      setErro(err.message || 'Não foi possível carregar o catálogo de filmes.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregarFilmes();
  }, [carregarFilmes]);

  const handleOpenAddModal = () => {
    setFilmeEmEdicao(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (filme) => {
    setFilmeEmEdicao(filme);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFilmeEmEdicao(null);
  };

  const handleSaveFilme = async (filmeForm) => {
    try {
      if (filmeEmEdicao) {
        await filmeService.atualizarFilme(filmeEmEdicao.id, filmeForm);
      } else {
        await filmeService.criarFilme(filmeForm);
      }
      await carregarFilmes();
      handleCloseModal();
    } catch (err) {
      // Mantém o modal aberto para o usuário corrigir sem "fingir" que salvou.
      alert(`Não foi possível salvar o filme: ${err.message}`);
    }
  };

  const handleDeleteFilme = async (id) => {
    const filmeAlvo = filmes.find((f) => f.id === id);
    const confirmou = window.confirm(
      `Deseja realmente remover o filme "${filmeAlvo?.nome || ''}"?`
    );
    if (!confirmou) return;

    try {
      await filmeService.deletarFilme(id);
      await carregarFilmes();
    } catch (err) {
      alert(`Não foi possível excluir o filme: ${err.message}`);
    }
  };

  return (
    <div className="d-flex min-vh-100" style={{ backgroundColor: '#181818' }}>
      {/* Sidebar de navegação */}
      <Sidebar />

      {/* Conteúdo Principal */}
      <main className="flex-grow-1 p-4 p-lg-5 overflow-auto">
        <div className="container-fluid">
          {/* Header */}
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-5 gap-3">
            <div>
              <h1
                className="font-poetsen text-danger m-0"
                style={{ fontSize: '2.2rem', letterSpacing: '0.5px' }}
              >
                Filmes em cartaz agora
              </h1>
              <p className="text-secondary small m-0 mt-1">
                Gerencie catálogo de filmes, classificações, diretores e ingressos
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenAddModal}
              className="btn btn-danger text-uppercase fw-bold px-4 py-2 shadow-sm rounded-2"
              style={{ fontSize: '0.95rem' }}
            >
              ADICIONAR
            </button>
          </div>

          {/* Grid de Filmes */}
          {carregando ? (
            <div className="text-center text-secondary py-5">
              <div className="spinner-border text-danger mb-3" role="status"></div>
              <p className="fs-5">Carregando catálogo de filmes...</p>
            </div>
          ) : erro ? (
            <div className="text-center text-secondary py-5">
              <i className="bi bi-exclamation-triangle fs-1 d-block mb-3 text-danger"></i>
              <p className="fs-5 text-danger">{erro}</p>
              <button
                type="button"
                className="btn btn-outline-danger mt-2"
                onClick={carregarFilmes}
              >
                Tentar novamente
              </button>
            </div>
          ) : filmes.length === 0 ? (
            <div className="text-center text-secondary py-5">
              <i className="bi bi-film fs-1 d-block mb-3"></i>
              <p className="fs-5">Nenhum filme em cartaz no momento.</p>
              <button
                type="button"
                className="btn btn-outline-danger mt-2"
                onClick={handleOpenAddModal}
              >
                Adicionar primeiro filme
              </button>
            </div>
          ) : (
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-xl-3 g-4 g-xl-5">
              {filmes.map((filme) => (
                <FilmeCard
                  key={filme.id}
                  filme={filme}
                  onEdit={handleOpenEditModal}
                  onDelete={handleDeleteFilme}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Modal de Adicionar / Editar Filme */}
      <FilmeModal
        show={isModalOpen}
        filmeToEdit={filmeEmEdicao}
        onClose={handleCloseModal}
        onSave={handleSaveFilme}
      />
    </div>
  );
}

export default FilmePage;
