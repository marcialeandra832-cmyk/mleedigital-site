// Linha audiovisual da MLee Digital (página /audiovisual).
// Para trocar um preço, mude aqui: a página inteira usa estes valores.

// Vídeos da galeria ficam em public/audiovisual/.
// Para acrescentar um trabalho novo (ex.: comercial cinematográfico ou GIF 3D):
// coloque o .mp4 vertical (1080x1920 ou 720x1280) e uma imagem .jpg de capa na pasta
// e acrescente um item nesta lista.
export type TrabalhoAudiovisual = {
  id: string;
  tipo: string;
  area: string;
  video: string;
  capa: string;
  comSom: boolean;
  formato: 'vertical' | 'quadrado';
};

// Reels: aparecem na galeria "Trabalhos"
export const trabalhosAudiovisual: TrabalhoAudiovisual[] = [
  { id: 'reel-estetica', tipo: 'Reel realista', area: 'Estética', video: '/audiovisual/reel-estetica.mp4', capa: '/audiovisual/reel-estetica.jpg', comSom: true, formato: 'vertical' },
  { id: 'reel-dentistas', tipo: 'Reel realista', area: 'Odontologia', video: '/audiovisual/reel-dentistas.mp4', capa: '/audiovisual/reel-dentistas.jpg', comSom: true, formato: 'vertical' },
  { id: 'comercial-cosmeticos', tipo: 'Comercial cinematográfico', area: 'Cosméticos', video: '/audiovisual/comercial-cosmeticos.mp4', capa: '/audiovisual/comercial-cosmeticos.jpg', comSom: true, formato: 'vertical' },
];

// GIFs: aparecem na seção "GIFs e animações"
export const gifsExemplos: TrabalhoAudiovisual[] = [
  { id: 'gif-estetica', tipo: 'GIF com motion', area: 'Estética', video: '/audiovisual/gif-estetica.mp4', capa: '/audiovisual/gif-estetica.jpg', comSom: false, formato: 'vertical' },
  { id: 'gif-premium-3d', tipo: 'GIF premium 3D', area: 'Estética', video: '/audiovisual/gif-premium-3d.mp4', capa: '/audiovisual/gif-premium-3d.jpg', comSom: false, formato: 'quadrado' },
];

export const servicosAudiovisual = [
  {
    nome: 'Reels realistas com IA',
    preco: 'R$ 297',
    precoRotulo: 'por reel',
    texto: 'Vídeos curtos para o Instagram com cenas da sua área, que parecem filmadas no seu consultório.',
    itens: ['Pessoas e modelos realistas', 'Cenários personalizados', 'Fotos transformadas em vídeo', 'Movimentos de câmera de cinema', 'Roteiro e publicidade'],
    mensagem: 'Olá Márcia! Quero um orçamento de reel realista com IA para o meu Instagram.',
  },
  {
    nome: 'GIFs e animações',
    preco: 'R$ 97',
    precoRotulo: 'a partir de',
    texto: 'Peças animadas para stories, avisos e anúncios, com movimento que prende o olhar.',
    itens: ['GIFs animados', 'Motion graphics', 'Textos em movimento', 'Efeitos 3D', 'Produtos e imagens animadas'],
    mensagem: 'Olá Márcia! Quero um orçamento de GIFs animados para o meu Instagram.',
  },
  {
    nome: 'Comerciais cinematográficos',
    preco: 'R$ 697',
    precoRotulo: 'a partir de',
    texto: 'Produção maior, para lançamento, campanha ou anúncio, com várias cenas e acabamento de cinema.',
    itens: ['Publicidade feita com IA', 'Cenas cinematográficas', 'Apresentação de produtos', 'Campanhas personalizadas', 'Efeitos especiais e roteiro'],
    mensagem: 'Olá Márcia! Quero um orçamento de comercial cinematográfico com IA.',
  },
];

export const gifsAudiovisual = [
  { nome: 'GIF simples', preco: 'R$ 97', texto: 'Imagem com texto e animação leve. Para avisos, datas e stories.' },
  { nome: 'GIF com motion', preco: 'R$ 147', texto: 'Textos em movimento, transições e elementos animados.' },
  { nome: 'GIF premium 3D', preco: 'R$ 247', texto: 'Efeitos 3D, profundidade e o seu produto ou imagem em destaque.' },
  { nome: 'Pacote com 4 GIFs com motion', preco: 'R$ 497', texto: 'Quatro GIFs com motion. Separados, sairiam R$ 588.', destaque: true },
];

export const planosAudiovisual = [
  { nome: 'Presença', reels: 4, preco: 'R$ 997', porReel: 'R$ 249', ritmo: 'Um vídeo novo por semana', destaque: false },
  { nome: 'Autoridade', reels: 8, preco: 'R$ 1.797', porReel: 'R$ 225', ritmo: 'Dois vídeos novos por semana', destaque: true },
  { nome: 'Premium', reels: 12, preco: 'R$ 2.497', porReel: 'R$ 208', ritmo: 'Três vídeos novos por semana', destaque: false },
];
