import { useNavigate } from 'react-router';

const CLASSIFICACAO_CONFIG = {
  LIVRE: { label: 'Livre', bg: '#00A859', text: '#fff' },
  DEZ: { label: '10', bg: '#0095DA', text: '#fff' },
  DOZE: { label: '12', bg: '#FFCC00', text: '#000' },
  CATORZE: { label: '14', bg: '#F58220', text: '#fff' },
  DEZESSEIS: { label: '16', bg: '#E52421', text: '#fff' },
  DEZOITO: { label: '18', bg: '#000000', text: '#fff' },
};

function FilmeCard({ filme, onEdit, onDelete }) {
  const navigate = useNavigate();
  const classif = CLASSIFICACAO_CONFIG[filme.classificacao] || null;
  const precoFormatado =
    filme.preco != null
      ? Number(filme.preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
      : null;

  return (
    <div className="col">
      <div className="card h-100 bg-white border-0 rounded-4 shadow-sm p-3 d-flex flex-column justify-content-between">
        <div>
          {/* Imagem do Cartaz */}
          <div
            className="w-100 overflow-hidden rounded-3 mb-3 bg-secondary-subtle position-relative d-flex align-items-center justify-content-center"
            style={{ height: '300px', cursor: 'pointer' }}
            onClick={() => navigate(`/filmes/${filme.id}/sessoes`, { state: { filme } })}
            title="Clique para ver sessões"
          >
            {filme.foto ? (
              <img
                src={filme.foto}
                alt={filme.nome}
                className="w-100 h-100 object-fit-cover rounded-3"
              />
            ) : (
              <div className="text-center text-muted p-3">
                <i className="bi bi-film fs-1 d-block mb-2 text-danger"></i>
                <span className="small fw-semibold">{filme.nome}</span>
                <span className="d-block text-secondary small mt-1">Ver sessões</span>
              </div>
            )}

            {classif && (
              <span
                className="position-absolute top-0 start-0 m-2 px-2 py-1 rounded fw-bold shadow-sm"
                style={{
                  backgroundColor: classif.bg,
                  color: classif.text,
                  fontSize: '0.75rem',
                  letterSpacing: '0.5px',
                }}
              >
                {classif.label}
              </span>
            )}
          </div>

          {/* Título */}
          <h5
            className="fw-bold text-dark mb-1 text-truncate"
            title={filme.nome}
            style={{ fontSize: '1.1rem', cursor: 'pointer' }}
            onClick={() => navigate(`/filmes/${filme.id}/sessoes`, { state: { filme } })}
          >
            {filme.nome}
          </h5>

          {/* Diretor e Ano */}
          <div className="small text-secondary mb-2 text-truncate" title={filme.diretor}>
            {filme.diretor && <span>{filme.diretor}</span>}
            {filme.diretor && filme.ano && <span> • </span>}
            {filme.ano && <span>{filme.ano}</span>}
          </div>

          {/* Preço e Duração */}
          <div className="d-flex justify-content-between align-items-center mb-2">
            {precoFormatado ? (
              <span className="fw-bold text-danger fs-6">{precoFormatado}</span>
            ) : (
              <span className="text-muted small">-</span>
            )}

            {filme.duracao && (
              <span className="small text-muted">{filme.duracao} min</span>
            )}
          </div>
        </div>

        {/* Rodapé de Ações */}
        <div className="d-flex justify-content-between align-items-center px-1 pt-2 border-top">
          <button
            type="button"
            className="btn btn-outline-danger btn-sm rounded-pill px-3 py-1 fw-medium"
            onClick={() => navigate(`/filmes/${filme.id}/sessoes`, { state: { filme } })}
          >
            <i className="bi bi-calendar-event me-1"></i>
            Sessões
          </button>

          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-link text-dark p-0 border-0"
              onClick={() => onEdit(filme)}
              title="Editar filme"
              style={{ fontSize: '1.25rem' }}
            >
              <i className="bi bi-pencil-fill"></i>
            </button>

            <button
              type="button"
              className="btn btn-link text-danger p-0 border-0"
              onClick={() => onDelete(filme.id)}
              title="Excluir filme"
              style={{ fontSize: '1.25rem' }}
            >
              <i className="bi bi-trash3-fill"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilmeCard;
