import { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar.jsx';
import SalaRow from '../components/SalaRow.jsx';
import SalaModal from '../components/SalaModal.jsx';
import * as salaService from '../service/salaService';

function SalaPage() {
  const [salas, setSalas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erroCarga, setErroCarga] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [salaEmEdicao, setSalaEmEdicao] = useState(null);

  useEffect(() => {
    let ativo = true;
    salaService
      .listarSalas()
      .then((dados) => {
        if (ativo) setSalas(dados);
      })
      .catch((e) => {
        if (ativo) setErroCarga(e.message);
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, []);

  const handleOpenAddModal = () => {
    setSalaEmEdicao(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (sala) => {
    setSalaEmEdicao(sala);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSalaEmEdicao(null);
  };

  const handleSaveSala = async (salaForm) => {
    try {
      if (salaEmEdicao) {
        const atualizada = await salaService.atualizarSala(salaEmEdicao.id, salaForm);
        setSalas((prev) => prev.map((s) => (s.id === atualizada.id ? atualizada : s)));
      } else {
        const criada = await salaService.criarSala(salaForm);
        setSalas((prev) => [...prev, criada]);
      }
      handleCloseModal();
    } catch (e) {
      // Mantém o modal aberto para o usuário corrigir
      alert(e.message);
    }
  };

  const handleDeleteSala = async (id) => {
    const salaAlvo = salas.find((s) => s.id === id);
    if (!window.confirm(`Deseja realmente remover a Sala ${salaAlvo?.numero}?`)) return;

    try {
      await salaService.deletarSala(id);
      setSalas((prev) => prev.filter((s) => s.id !== id));
    } catch (e) {
      alert(e.message);
    }
  };

  return (
    <div className="d-flex min-vh-100" style={{ backgroundColor: '#181818' }}>
      <Sidebar />

      <main className="flex-grow-1 p-4 p-lg-5 overflow-auto">
        <div className="container-fluid">
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-5 gap-3">
            <h1
              className="font-poetsen text-danger m-0"
              style={{ fontSize: '2.2rem', letterSpacing: '0.5px' }}
            >
              Salas do cinema
            </h1>

            <button
              type="button"
              onClick={handleOpenAddModal}
              className="btn btn-danger text-uppercase fw-bold px-4 py-2 shadow-sm rounded-2"
              style={{ fontSize: '0.95rem' }}
            >
              ADICIONAR
            </button>
          </div>

          {carregando ? (
            <p className="text-center text-secondary py-5">Carregando salas...</p>
          ) : erroCarga ? (
            <p className="text-center text-danger py-5">{erroCarga}</p>
          ) : salas.length === 0 ? (
            <div className="text-center text-secondary py-5">
              <i className="bi bi-door-open fs-1 d-block mb-3"></i>
              <p className="fs-5">Nenhuma sala cadastrada no momento.</p>
              <button
                type="button"
                className="btn btn-outline-danger mt-2"
                onClick={handleOpenAddModal}
              >
                Adicionar primeira sala
              </button>
            </div>
          ) : (
            <div className="d-flex flex-column">
              {salas
                .slice()
                .sort((a, b) => a.numero - b.numero)
                .map((sala) => (
                  <SalaRow
                    key={sala.id}
                    sala={sala}
                    onEdit={handleOpenEditModal}
                    onDelete={handleDeleteSala}
                  />
                ))}
            </div>
          )}
        </div>
      </main>

      <SalaModal
        show={isModalOpen}
        salaToEdit={salaEmEdicao}
        onClose={handleCloseModal}
        onSave={handleSaveSala}
      />
    </div>
  );
}

export default SalaPage;