// Estudo de caso da One Viagens Corporate (página /portfolio/one-viagens-corporate/).
import { Caso } from '../../types';
import telaServicos from '../../assets/casos/one/tela-servicos.webp';
import telaClientes from '../../assets/casos/one/tela-clientes.webp';
import telaFundador from '../../assets/casos/one/tela-fundador.webp';
import telaLazer from '../../assets/casos/one/tela-lazer.webp';
import celularCapa from '../../assets/casos/one/celular-capa.webp';
import celularServicos from '../../assets/casos/one/celular-servicos.webp';
import celularLazer from '../../assets/casos/one/celular-lazer.webp';
import celularContato from '../../assets/casos/one/celular-contato.webp';

export const casoOne: Caso = {
  resumo: 'Site de página única para uma agência de viagens e eventos corporativos do Rio de Janeiro, com serviços, clientes atendidos e pedido de cotação pelo WhatsApp.',
  ficha: [
    { rotulo: 'Área', valor: 'Viagens e eventos corporativos' },
    { rotulo: 'Local', valor: 'Rio de Janeiro, RJ' },
    { rotulo: 'Entrega', valor: 'Site institucional de página única' },
    { rotulo: 'No ar desde', valor: 'Dezembro de 2026' },
  ],
  palco: { fundo: '#1B1D20', moldura: '#4A86B4' },
  video: { src: '/showreel/one-desktop.mp4', poster: '/showreel/one-desktop.jpg' },
  capaCelular: celularCapa,
  contexto: [
    'A One Viagens Corporate cuida de passagens, hospedagem, transporte e eventos para empresas, artistas e produtoras. À frente está o Thiago Lúcas, com mais de 15 anos de turismo.',
    'O conteúdo estava em uma apresentação institucional em PDF. O trabalho foi transformar esse material em um site que uma empresa consegue avaliar em poucos minutos: o que a One faz, quem já atendeu e como pedir uma cotação. As viagens de lazer ganharam uma seção própria, sem tirar o foco do corporativo.',
  ],
  cores: {
    texto: 'Grafite e azul para o tom corporativo, com amarelo suave só nos pontos de atenção.',
    paleta: [
      { nome: 'Grafite', hex: '#1B1D20', escura: true },
      { nome: 'Azul', hex: '#4A86B4', escura: true },
      { nome: 'Amarelo', hex: '#D4C46A' },
      { nome: 'Prata', hex: '#C9CBCF' },
      { nome: 'Gelo', hex: '#F5F4F0' },
    ],
  },
  fonte: {
    nome: 'Prata',
    uso: 'Nos títulos, uma letra clássica e firme. Nos textos e botões, Raleway.',
    amostra: 'Você foca nos negócios. Nós cuidamos do caminho até lá.',
    css: '"Prata", serif',
    link: 'https://fonts.googleapis.com/css2?family=Prata&display=swap',
    peso: 400,
  },
  telas: [
    {
      img: telaServicos,
      titulo: 'Serviços para empresas',
      texto: 'Seis serviços em uma lista que abre conforme a pessoa escolhe, cada um com o seu pedido de cotação.',
    },
    {
      img: telaClientes,
      titulo: 'Quem já confiou',
      texto: 'Clientes separados por tipo: artistas, produtoras culturais, fundos de investimento e entidades.',
    },
    {
      img: telaFundador,
      titulo: 'Quem está à frente',
      texto: 'A história e a formação do fundador, para a empresa saber com quem vai falar.',
    },
    {
      img: telaLazer,
      titulo: 'Viagens de lazer',
      texto: 'As expedições em grupo da parceira NOW Travel Experience e destinos sob medida, cada um com botão para o WhatsApp.',
    },
  ],
  celular: {
    texto: 'No celular, os serviços viram cartões e o formulário leva o pedido já organizado para o WhatsApp.',
    fundo: '#D4C46A',
    telas: [
      { img: celularServicos, legenda: 'Serviços' },
      { img: celularLazer, legenda: 'Viagens de lazer' },
      { img: celularContato, legenda: 'Pedido de cotação' },
    ],
  },
  entregas: [
    'Site institucional de página única, na identidade da marca',
    'Seis serviços corporativos com pedido de cotação',
    'Seção de clientes atendidos e faixa de operadoras parceiras',
    'Apresentação do fundador',
    'Área de viagens de lazer em parceria com a NOW Travel Experience',
    'Formulário que chega pronto no WhatsApp',
    'Contagem de visitas e configuração para aparecer no Google',
    'Domínio próprio: oneviagenscorporate.com',
    'Versão para computador e para celular',
  ],
};
