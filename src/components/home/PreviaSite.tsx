import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getWhatsAppLink } from '../../data/constants';
import { Reveal } from './Reveal';
import { Ponto } from './Detalhes';
import fotoEstetica from '../../assets/previa/estetica.webp';
import fotoOdontologia from '../../assets/previa/odontologia.webp';
import fotoMedicina from '../../assets/previa/medicina.webp';
import fotoMulher from '../../assets/previa/saude-da-mulher.webp';
import fotoNutricao from '../../assets/previa/nutricao.webp';
import fotoPsicologia from '../../assets/previa/psicologia.webp';
import fotoAdvocacia from '../../assets/previa/advocacia.webp';
import fotoArquitetura from '../../assets/previa/arquitetura.webp';

gsap.registerPlugin(ScrollTrigger);

// ---------- Conteúdo por área (textos e cores de cada prévia) ----------
type Area = {
  id: string;
  nome: string;
  rotulo: string;
  titulo: string;
  texto: string;
  servicos: string[];
  botao: string;
  menu: string;
  fonte: string;
  cor: string; // cor principal padrão da área
  exemplo: string; // nome que aparece antes de a pessoa digitar
  foto: string;
  foco: string; // parte da foto que fica visível no computador
  focoCelular: string; // parte da foto que fica visível no celular
  layout: 'cheia' | 'dividida' | 'editorial'; // cada área tem uma diagramação
};

const areas: Area[] = [
  {
    id: 'estetica',
    nome: 'Estética',
    rotulo: 'Estética avançada',
    titulo: 'Resultados naturais, com a segurança de quem entende de pele.',
    texto: 'Protocolos personalizados para realçar o que já é seu, sem exageros.',
    servicos: ['Harmonização facial', 'Limpeza de pele profunda', 'Bioestimuladores'],
    botao: 'Agendar avaliação',
    menu: 'Tratamentos',
    fonte: '"Cormorant Garamond", serif',
    cor: '#A86B5C',
    exemplo: 'Dra. Ana Lima',
    foto: fotoEstetica,
    foco: '50% 30%',
    focoCelular: '50% 30%',
    layout: 'dividida',
  },
  {
    id: 'odonto',
    nome: 'Odontologia',
    rotulo: 'Odontologia',
    titulo: 'Seu sorriso cuidado com precisão e sem pressa.',
    texto: 'Tratamentos planejados do primeiro exame ao resultado final.',
    servicos: ['Clareamento dental', 'Lentes de contato dental', 'Implantes'],
    botao: 'Agendar consulta',
    menu: 'Tratamentos',
    fonte: '"Inter", sans-serif',
    cor: '#1F6F80',
    exemplo: 'Dra. Ana Lima',
    foto: fotoOdontologia,
    foco: '50% 40%',
    focoCelular: '88% 40%',
    layout: 'cheia',
  },
  {
    id: 'medicina',
    nome: 'Medicina',
    rotulo: 'Consultório médico',
    titulo: 'Cuidado médico atento, do diagnóstico ao acompanhamento.',
    texto: 'Consultas com tempo para ouvir, explicar e decidir junto com você.',
    servicos: ['Consultas', 'Check-up completo', 'Acompanhamento'],
    botao: 'Agendar consulta',
    menu: 'Tratamentos',
    fonte: '"Playfair Display", serif',
    cor: '#2C4675',
    exemplo: 'Dra. Ana Lima',
    foto: fotoMedicina,
    foco: '50% 25%',
    focoCelular: '50% 25%',
    layout: 'dividida',
  },
  {
    id: 'mulher',
    nome: 'Saúde da mulher',
    rotulo: 'Saúde da mulher',
    titulo: 'Cuidado integral em todas as fases da vida da mulher.',
    texto: 'Prevenção, acolhimento e informação clara em cada consulta.',
    servicos: ['Ginecologia preventiva', 'Pré-natal', 'Climatério e menopausa'],
    botao: 'Agendar consulta',
    menu: 'Tratamentos',
    fonte: '"Playfair Display", serif',
    cor: '#9A4560',
    exemplo: 'Dra. Ana Lima',
    foto: fotoMulher,
    foco: '50% 35%',
    focoCelular: '74% 40%',
    layout: 'cheia',
  },
  {
    id: 'nutri',
    nome: 'Nutrição',
    rotulo: 'Nutrição',
    titulo: 'Alimentação que cabe na sua rotina e no seu objetivo.',
    texto: 'Planos feitos para a sua vida real, com acompanhamento de perto.',
    servicos: ['Reeducação alimentar', 'Emagrecimento', 'Nutrição esportiva'],
    botao: 'Agendar consulta',
    menu: 'Tratamentos',
    fonte: '"Inter", sans-serif',
    cor: '#5E7F45',
    exemplo: 'Ana Lima Nutrição',
    foto: fotoNutricao,
    foco: '50% 62%',
    focoCelular: '62% 50%',
    layout: 'editorial',
  },
  {
    id: 'psico',
    nome: 'Psicologia',
    rotulo: 'Psicologia',
    titulo: 'Um espaço seguro para cuidar da sua saúde emocional.',
    texto: 'Atendimento presencial e online, no seu tempo.',
    servicos: ['Terapia individual', 'Atendimento online', 'Terapia de casal'],
    botao: 'Agendar sessão',
    menu: 'Atendimentos',
    fonte: '"Cormorant Garamond", serif',
    cor: '#6E5A8A',
    exemplo: 'Ana Lima Psicologia',
    foto: fotoPsicologia,
    foco: '50% 60%',
    focoCelular: '50% 60%',
    layout: 'dividida',
  },
  {
    id: 'advocacia',
    nome: 'Advocacia',
    rotulo: 'Advocacia',
    titulo: 'Orientação jurídica clara, do primeiro contato à solução.',
    texto: 'Atendimento próximo e explicações sem juridiquês.',
    servicos: ['Direito de família', 'Direito trabalhista', 'Contratos e consultoria'],
    botao: 'Agendar consulta',
    menu: 'Atuação',
    fonte: '"Playfair Display", serif',
    cor: '#2E3A59',
    exemplo: 'Ana Lima Advocacia',
    foto: fotoAdvocacia,
    foco: '50% 60%',
    focoCelular: '30% 50%',
    layout: 'cheia',
  },
  {
    id: 'arquitetura',
    nome: 'Arquitetura',
    rotulo: 'Arquitetura e interiores',
    titulo: 'Projetos que traduzem o jeito como você quer viver.',
    texto: 'Do primeiro esboço à obra pronta, com acompanhamento de perto.',
    servicos: ['Projeto residencial', 'Interiores', 'Consultoria de reforma'],
    botao: 'Solicitar orçamento',
    menu: 'Projetos',
    fonte: '"Cormorant Garamond", serif',
    cor: '#7A6A55',
    exemplo: 'Ana Lima Arquitetura',
    foto: fotoArquitetura,
    foco: '50% 58%',
    focoCelular: '70% 50%',
    layout: 'editorial',
  },
];

const coresExtras = ['#B08A4E', '#C27C7C', '#3E6B5A', '#2F2F2F', '#B5654A', '#4F6D9A'];

// ---------- Ajudantes ----------
function misturar(hex: string, alvo: string, peso: number) {
  const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const a = h(hex);
  const b = h(alvo);
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * peso));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

// Texto claro ou escuro, conforme a cor escolhida, para o botão continuar legível
function textoSobre(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.36 ? '#111819' : '#ffffff';
}

function paleta(cor: string) {
  return {
    '--acc': cor,
    '--sobre': textoSobre(cor),
    '--fundo': misturar(cor, '#ffffff', 0.92),
    '--linha': misturar(cor, '#ffffff', 0.66),
    '--tinta': misturar(cor, '#0b0d0e', 0.8),
    '--texto': misturar(cor, '#33383a', 0.8),
  } as CSSProperties;
}

function dominio(nome: string) {
  const base = nome
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  return `${base || 'seunegocio'}.com.br`;
}

// Áreas que se alternam sozinhas até a pessoa mexer em alguma coisa
const demonstracao = ['odonto', 'advocacia', 'arquitetura', 'estetica'];

// ---------- Site dentro do computador ----------
function SiteComputador({ area, nome, local }: { area: Area; nome: string; local: string }) {
  return (
    <div key={area.id} className={`pv-site pv-site--${area.layout}`} style={{ '--fonte': area.fonte } as CSSProperties}>
      <div className="pv-foto"><img src={area.foto} alt="" style={{ objectPosition: area.foco }} /></div>
      <div className="pv-menu">
        <span className="pv-marca">{nome}</span>
        <span className="pv-links"><span>{area.menu}</span><span>Sobre</span><span>Contato</span></span>
      </div>
      <div className="pv-chamada">
        <p className="pv-rotulo">{area.rotulo}{local ? ` em ${local}` : ''}</p>
        <p className="pv-titulo">{area.titulo}</p>
        <div className="pv-apoio">
          <p className="pv-texto">{area.texto}</p>
          <span className="pv-botao">{area.botao}</span>
        </div>
      </div>
      <div className="pv-servicos">
        {area.servicos.map((s) => <span key={s}>{s}</span>)}
      </div>
    </div>
  );
}

// ---------- Site dentro do celular ----------
function SiteCelular({ area, nome, local }: { area: Area; nome: string; local: string }) {
  return (
    <div key={area.id} className="pv-cel" style={{ '--fonte': area.fonte } as CSSProperties}>
      <div className="pv-foto"><img src={area.foto} alt="" style={{ objectPosition: area.focoCelular }} /></div>
      <div className="pv-cel-menu"><span className="pv-marca">{nome}</span><i /></div>
      <div className="pv-cel-chamada">
        <p className="pv-rotulo">{area.rotulo}{local ? ` em ${local}` : ''}</p>
        <p className="pv-titulo">{area.titulo}</p>
        <span className="pv-botao">{area.botao}</span>
      </div>
    </div>
  );
}

// ---------- Componente ----------
export function PreviaSite() {
  const [nome, setNome] = useState('');
  const [cidade, setCidade] = useState('');
  const [areaId, setAreaId] = useState('estetica');
  const [corEscolhida, setCorEscolhida] = useState<string | null>(null);
  const [mexeu, setMexeu] = useState(false);
  const palco = useRef<HTMLDivElement>(null);
  const cena = useRef<HTMLDivElement>(null);

  const area = areas.find((a) => a.id === areaId)!;
  const cor = corEscolhida ?? area.cor;
  const cores = useMemo(() => paleta(cor), [cor]);
  const nomeFinal = nome.trim() || area.exemplo;
  const local = cidade.trim();
  const msg = `Olá Márcia! Montei a prévia do site para "${nomeFinal}" (${area.nome}${local ? `, ${local}` : ''}) e quero conversar sobre o meu.`;

  // As telas se levantam ao rolar e acompanham o mouse
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(cena.current, { rotateX: 24, y: 70, scale: 0.94 }, {
        rotateX: 0, y: 0, scale: 1, ease: 'none',
        scrollTrigger: { trigger: palco.current, start: 'top 95%', end: 'top 40%', scrub: 0.6 },
      });
    });
    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (min-width: 1024px)', () => {
      const el = palco.current!;
      const giro = el.querySelector('.pv-giro');
      const rx = gsap.quickTo(giro, 'rotationX', { duration: 0.9, ease: 'power3' });
      const ry = gsap.quickTo(giro, 'rotationY', { duration: 0.9, ease: 'power3' });
      const mover = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 7);
        rx(((e.clientY - r.top) / r.height - 0.5) * -5);
      };
      const sair = () => { rx(0); ry(0); };
      el.addEventListener('pointermove', mover);
      el.addEventListener('pointerleave', sair);
      return () => { el.removeEventListener('pointermove', mover); el.removeEventListener('pointerleave', sair); };
    });
    return () => mm.revert();
  }, []);

  // Mostra algumas áreas sozinho enquanto a pessoa ainda não mexeu
  useEffect(() => {
    if (mexeu || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0;
    let timer: number | undefined;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(timer);
      if (!e.isIntersecting) return;
      timer = window.setInterval(() => {
        const id = demonstracao[i % demonstracao.length];
        const img = new Image();
        img.src = areas.find((a) => a.id === id)!.foto;
        img.decode().catch(() => undefined).then(() => setAreaId((atual) => (timer === undefined ? atual : id)));
        i += 1;
        if (i >= demonstracao.length) window.clearInterval(timer);
      }, 4200);
    }, { threshold: 0.45 });
    io.observe(palco.current!);
    return () => { io.disconnect(); window.clearInterval(timer); timer = undefined; };
  }, [mexeu]);

  const parar = () => setMexeu(true);
  const adiantarFoto = (src: string) => { new Image().src = src; };

  return (
    <section id="previa" className="pv scroll-mt-20" style={cores} onPointerDown={parar} onFocus={parar}>
      <div className="pv-luz" aria-hidden="true" />
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">

        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs uppercase tracking-[0.3em] text-[#CC8A80] mb-5">Experimente</p>
            <h2 className="font-serif text-[44px] sm:text-[72px] lg:text-[84px] leading-[0.95] tracking-[-0.02em] text-balance">Veja o seu site antes de contratar.</h2>
          </div>
          <p className="lg:col-span-4 text-[17px] text-[#F4EFE8]/70 leading-relaxed">
            Complete a frase e escolha a sua área. A prévia muda na hora, do jeito que o seu cliente veria.
          </p>
        </Reveal>

        {/* Frase que a pessoa completa */}
        <div className="pv-frase">
          <label>
            <span>Meu negócio é</span>
            <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder={area.exemplo} size={Math.max((nome || area.exemplo).length, 6)} maxLength={40} aria-label="Nome do seu negócio" autoComplete="off" />
          </label>
          <label>
            <span>e atendo em</span>
            <input value={cidade} onChange={(e) => setCidade(e.target.value)} placeholder="São Paulo-SP" size={Math.max((cidade || 'São Paulo-SP').length, 6)} maxLength={30} aria-label="Cidade" autoComplete="off" />
          </label>
        </div>

        <div className="pv-escolhas">
          <div className="pv-areas" role="group" aria-label="Sua área">
            {areas.map((a) => (
              <button key={a.id} type="button" aria-pressed={a.id === areaId} onPointerEnter={() => adiantarFoto(a.foto)}
                onClick={() => { parar(); setAreaId(a.id); setCorEscolhida(null); }}>
                {a.nome}
              </button>
            ))}
          </div>
          <div className="pv-cores" role="group" aria-label="Cor da sua marca">
            <span>Sua cor</span>
            {[area.cor, ...coresExtras].map((c, i) => (
              <button key={c + i} type="button" aria-label={i === 0 ? 'Cor sugerida para a área' : `Cor ${c}`} aria-pressed={cor === c}
                onClick={() => { parar(); setCorEscolhida(i === 0 ? null : c); }} style={{ background: c }} />
            ))}
            <label title="Escolher outra cor">
              +<input type="color" value={cor} onChange={(e) => { parar(); setCorEscolhida(e.target.value); }} aria-label="Escolher outra cor" />
            </label>
          </div>
        </div>

        {/* Telas */}
        <div ref={palco} className="pv-palco">
          <div ref={cena} className="pv-cena">
            <div className="pv-giro">
              <div className="pv-tela">
                <div className="pv-endereco"><span>{dominio(nomeFinal)}</span></div>
                <div className="pv-janela"><SiteComputador area={area} nome={nomeFinal} local={local} /></div>
              </div>
              <div className="pv-telefone">
                <div className="pv-visor"><SiteCelular area={area} nome={nomeFinal} local={local} /></div>
              </div>
            </div>
          </div>
        </div>

        <div className="pv-fim">
          <p className="text-[15px] text-[#F4EFE8]/65 leading-relaxed max-w-md">
            Isto é uma prévia rápida. O seu site é feito do zero, com as suas fotos, os seus textos e a identidade da sua marca.
          </p>
          <a href={getWhatsAppLink(msg)} target="_blank" rel="noopener noreferrer" className="group link-ponto font-serif text-[28px] sm:text-[36px] leading-tight">
            Quero o meu site assim <Ponto />
          </a>
        </div>
      </div>
    </section>
  );
}
