// Pôsteres locais do catálogo inicial.
// São usados apenas como imagem de apresentação: a fonte de verdade dos dados
// é sempre a API. O backend pode devolver `foto` nula ou um caminho local que
// não existe no build de produção (ex.: "/src/assets/...").
import posterDevoradores from '../assets/posters/devoradores.png';
import posterObsessao from '../assets/posters/obsessao.jpg';
import posterFnaf2 from '../assets/posters/fnaf2.jpg';
import posterHomemAranha from '../assets/posters/homem_aranha.jpg';
import posterExterminio from '../assets/posters/exterminio.jpg';

const POSTERS_POR_NOME = {
  'Devoradores de Estrelas': posterDevoradores,
  'Obsessão': posterObsessao,
  'Cinco Noites no Freddy 2': posterFnaf2,
  'Homem Aranha: Um novo dia': posterHomemAranha,
  'Extermínio: A evolução': posterExterminio,
};

// Só aceita URLs realmente utilizáveis no navegador (http(s), data: ou blob:).
// Caminhos internos do projeto caem no pôster empacotado pelo Vite.
const FOTO_EXTERNA = /^(https?:|data:|blob:)/i;

export function resolverFoto(filme) {
  const foto = filme?.foto?.trim();
  if (foto && FOTO_EXTERNA.test(foto)) return foto;

  const posterLocal = POSTERS_POR_NOME[filme?.nome?.trim()];
  return posterLocal || foto || null;
}
