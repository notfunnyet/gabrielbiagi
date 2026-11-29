import saara from '../assets/images/saara-odontologia.webp';
import sweets from '../assets/images/sweets-energy.webp';
import estrata from '../assets/images/estrata.webp';

/**
 * Projetos exibidos em "PROJETOS reais.".
 *
 * Campos:
 * - name:        nome original do projeto
 * - description: frase curta e objetiva
 * - stack:       tecnologias usadas (ex.: ['React', 'GSAP']). Lista vazia = oculto.
 * - url:         link público do projeto. Vazio = card sem link ("Link em breve").
 * - focus:       object-position da imagem dentro do card (ex.: '12% 0%').
 *
 * Para trocar uma imagem, substitua o arquivo em src/assets/images/ mantendo o
 * nome e atualize width/height abaixo.
 */
export const projects = [
  {
    id: 'saara-odontologia',
    name: 'Saara Odontologia',
    description:
      'Landing page para clínica odontológica, com especialidades, tratamentos e agendamento de avaliação.',
    stack: [], // ex.: ['HTML5', 'CSS3', 'JavaScript']
    url: '', // ← COLE AQUI o link do projeto. Ex.: 'https://saara.exemplo.com'
    image: saara,
    width: 1600,
    height: 865,
    focus: '12% 0%', // ponto da imagem que fica visível quando o card corta a screenshot
    alt: 'Página inicial da Saara Odontologia: título “O sorriso certo começa com escuta e precisão.” ao lado da foto de uma paciente em atendimento.',
  },
  {
    id: 'acai-lab',
    name: 'Açaí Lab',
    description: 'Landing page para uma marca de açaí, com destaque para os produtos e benefícios e opções de monta o próprio açaí.',
    stack: [], // ex.: ['React', 'GSAP']
    url: 'https://acai-lab-steel.vercel.app/', // ← COLE AQUI o link do projeto
    image: sweets,
    width: 1600,
    height: 792,
    focus: '50% 0%',
    alt: 'Página do Açaí Lab: lata vermelha sabor morango à frente da palavra MORANGO, com morangos ao redor sobre fundo rosa.',
  },
  {
    id: 'estrata',
    name: 'Estrata',
    description:
      'Site institucional para uma consultoria empresarial fictícia: planejamento estratégico, eficiência operacional e governança.',
    stack: [], // ex.: ['React', 'Three.js']
    url: 'https://estrata-six.vercel.app/', // ← COLE AQUI o link do projeto
    image: estrata,
    width: 1600,
    height: 876,
    focus: '18% 0%',
    alt: 'Página inicial da Estrata: título “Estruturamos o crescimento de empresas que pensam longe.” ao lado de uma estrutura 3D em camadas.',
  },
];
