// Estudo de caso da NOW Travel Experience (página /portfolio/now-travel-experience/).
import { Caso } from '../../types';
import telaExpedicoes from '../../assets/casos/now/tela-expedicoes.webp';
import telaGlobo from '../../assets/casos/now/tela-globo.webp';
import telaEgito from '../../assets/casos/now/tela-egito.webp';
import telaRoteiro from '../../assets/casos/now/tela-roteiro.webp';
import telaGrupos from '../../assets/casos/now/tela-grupos.webp';
import telaMedida from '../../assets/casos/now/tela-medida.webp';
import celularCapa from '../../assets/casos/now/celular-capa.webp';
import celularExpedicoes from '../../assets/casos/now/celular-expedicoes.webp';
import celularMarrocos from '../../assets/casos/now/celular-marrocos.webp';
import celularGlobo from '../../assets/casos/now/celular-globo.webp';

export const casoNow: Caso = {
  resumo: 'Site para uma agência de expedições em pequenos grupos. Cada viagem tem a sua página, com roteiro dia a dia, hotéis, o que inclui, valor e conversa direta no WhatsApp.',
  ficha: [
    { rotulo: 'Área', valor: 'Turismo, expedições em grupo' },
    { rotulo: 'Local', valor: 'Rio de Janeiro e São Paulo' },
    { rotulo: 'Entrega', valor: 'Site completo + postagens mensais' },
    { rotulo: 'No ar desde', valor: 'Dezembro de 2026' },
  ],
  palco: { fundo: '#12263A', moldura: '#8F6B26' },
  video: { src: '/showreel/now-desktop.mp4', poster: '/showreel/now-desktop.jpg' },
  capaCelular: celularCapa,
  contexto: [
    'A NOW Travel Experience é a agência da Hanny, com cerca de 20 anos de turismo. Ela leva pequenos grupos para Marrocos, Lençóis Maranhenses, Grécia com Turquia, Egito e Singapura com Tailândia.',
    'Uma expedição não se decide só por uma foto bonita. A pessoa quer saber o que faz em cada dia, onde dorme, o que está incluído e quem vai junto. O site foi feito do zero para responder isso antes da primeira mensagem, com a mesma identidade do Instagram da marca.',
  ],
  cores: {
    texto: 'Azul profundo e areia, com dourado nos botões e detalhes, a partir das cores da própria marca.',
    paleta: [
      { nome: 'Azul profundo', hex: '#12263A', escura: true },
      { nome: 'Ouro velho', hex: '#8F6B26', escura: true },
      { nome: 'Dourado', hex: '#D19F58' },
      { nome: 'Areia', hex: '#EFE6D8' },
      { nome: 'Creme', hex: '#FAF7F2' },
    ],
  },
  fonte: {
    nome: 'Instrument Serif',
    uso: 'Nos títulos, uma letra estreita e elegante, com cara de revista de viagem. Nos textos, Manrope.',
    amostra: 'Você sonha o destino. A gente cuida do caminho.',
    css: '"Instrument Serif", serif',
    link: 'https://fonts.googleapis.com/css2?family=Instrument+Serif&display=swap',
    peso: 400,
  },
  telas: [
    {
      img: telaExpedicoes,
      titulo: 'Próximas saídas',
      texto: 'As cinco expedições passam de lado conforme a pessoa rola a página, com data, duração e botão para pedir o roteiro.',
    },
    {
      img: telaGlobo,
      titulo: 'Globo interativo',
      texto: 'A pessoa toca em uma expedição e o globo gira até o destino.',
    },
    {
      img: telaGrupos,
      titulo: 'Quem já viajou',
      texto: 'Fotos reais do grupo no Marrocos e a nota da agência no Google.',
    },
    {
      img: telaEgito,
      titulo: 'Uma página por expedição',
      texto: 'Duração, data de saída, tamanho do grupo e valor aparecem logo na abertura, com o WhatsApp ao lado.',
    },
    {
      img: telaRoteiro,
      titulo: 'Roteiro dia a dia',
      texto: 'Cada dia da viagem em ordem, com os momentos principais. Depois vêm hotéis, o que inclui, documentos e dúvidas.',
    },
    {
      img: telaMedida,
      titulo: 'Viagens sob medida',
      texto: 'Para quem quer viajar no próprio ritmo, um formulário que chega organizado no WhatsApp da agência.',
    },
  ],
  celular: {
    texto: 'No celular, as informações da viagem ficam juntas logo abaixo da foto, e o botão do WhatsApp acompanha a leitura.',
    fundo: '#D19F58',
    telas: [
      { img: celularExpedicoes, legenda: 'Próximas saídas' },
      { img: celularMarrocos, legenda: 'Página da expedição' },
      { img: celularGlobo, legenda: 'Globo interativo' },
    ],
  },
  entregas: [
    'Site completo, feito do zero, com a identidade da marca',
    'Cinco páginas de expedição com roteiro, hospedagem, itens incluídos e perguntas frequentes',
    'Páginas de história, viagens sob medida, parcerias e contato',
    'WhatsApp com mensagem pronta para cada expedição',
    'Lista de espera para as viagens sem data marcada',
    'Configuração para aparecer no Google',
    'Domínio próprio: nowtravelexperience.com',
    'Postagens mensais para o Instagram, com artes, carrosséis, reels e legendas',
    'Versão para computador e para celular',
  ],
};
