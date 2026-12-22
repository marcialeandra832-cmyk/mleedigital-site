// Sites reais usados no topo e na seção de projetos da página inicial.
// Para adicionar uma cliente: coloque a capa em src/assets/clientes/ e acrescente um item aqui.
import sorayAbbud from '../assets/clientes/soray-abbud.webp';
import mariaJunqueira from '../assets/clientes/maria-junqueira.webp';
import danielleCarvao from '../assets/clientes/danielle-carvao.webp';
import vivianeMengatto from '../assets/clientes/viviane-mengatto.webp';
import nicoleBordignon from '../assets/clientes/nicole-bordignon.webp';
import matrizGrill from '../assets/clientes/matriz-grill.webp';
import resenhaEBrasa from '../assets/clientes/resenha-e-brasa.webp';
import nowTravel from '../assets/clientes/now-travel-experience.webp';
import oneViagens from '../assets/clientes/one-viagens.webp';

export type ClienteDestaque = {
  cliente: string;
  area: string;
  img: string;
  link?: string; // endereço do site no ar
  slug?: string; // página "Como foi feito" no portfólio
};

export const clientesDestaque: ClienteDestaque[] = [
  { cliente: 'Dra. Soray Abbud', area: 'Estética avançada', img: sorayAbbud, link: 'https://www.drasorayabbud.com.br/', slug: 'dra-soraya-abbud' },
  { cliente: 'NOW Travel Experience', area: 'Turismo e expedições em grupo', img: nowTravel, link: 'https://www.nowtravelexperience.com/', slug: 'now-travel-experience' },
  { cliente: 'Dra. Danielle Carvão', area: 'Odontologia e rejuvenescimento facial', img: danielleCarvao, link: 'https://dradanicarvao.com.br/', slug: 'dra-danielle-carvao' },
  { cliente: 'One Viagens Corporate', area: 'Viagens e eventos corporativos', img: oneViagens, link: 'https://oneviagenscorporate.com/', slug: 'one-viagens-corporate' },
  { cliente: 'Dra. Viviane Mengatto', area: 'Estética avançada', img: vivianeMengatto, link: 'https://www.dravivianemengatto.com.br/', slug: 'dra-viviane-mengatto' },
  { cliente: 'Dra. Maria Junqueira', area: 'Biomedicina estética', img: mariaJunqueira, link: 'https://dramariajunqueira.mleedigital.com.br/', slug: 'dra-maria-junqueira' },
  { cliente: 'Nicole Bordignon', area: 'Sobrancelhas e maquiagem', img: nicoleBordignon, link: 'https://nicolebordignon.mleedigital.com.br/', slug: 'nicole-bordignon' },
  { cliente: 'Matriz Grill', area: 'Restaurante e bar', img: matrizGrill, link: 'https://www.matrizgrillvideira.com.br/', slug: 'matriz-grill' },
  { cliente: 'Resenha e Brasa', area: 'Cardápio digital e sistema de pedidos', img: resenhaEBrasa, link: 'https://resenhaebrasa.vercel.app/', slug: 'resenha-e-brasa' },
];
