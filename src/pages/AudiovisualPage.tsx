import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Volume2, VolumeX } from 'lucide-react';
import { SEOHead } from '../components/layout/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { FAQAccordion } from '../components/common/FAQAccordion';
import { CTASection } from '../components/common/CTASection';
import { Reveal } from '../components/home/Reveal';
import { Ponto, LinhasPortal } from '../components/home/Detalhes';
import { botaoClaro } from '../components/common/TopoInterno';
import { getWhatsAppLink } from '../data/constants';
import { trabalhosAudiovisual, gifsExemplos, servicosAudiovisual, gifsAudiovisual, planosAudiovisual, type TrabalhoAudiovisual } from '../data/audiovisual';

const MSG_ORCAMENTO = 'Olá Márcia! Vi a página de vídeos com IA e quero um orçamento para o meu Instagram.';

// Vídeo vertical em moldura de celular: toca sozinho quando aparece na tela e pausa quando sai.
// O som começa desligado (regra dos navegadores); o botão liga e desliga.
function VideoVertical({ trabalho, prioridade = false, className = '', etiqueta }: { trabalho: TrabalhoAudiovisual; prioridade?: boolean; className?: string; etiqueta?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [mudo, setMudo] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const alternarSom = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMudo(v.muted);
    if (!v.muted) { v.currentTime = 0; v.play().catch(() => {}); }
  };

  return (
    <div className={`relative ${trabalho.formato === 'quadrado' ? 'aspect-[424/400]' : 'aspect-[9/16]'} rounded-[26px] p-[7px] bg-[#1B2224] shadow-[0_0_0_1px_rgba(244,239,232,.12),0_50px_90px_-40px_rgba(0,0,0,.85)] ${className}`}>
      <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-[#0A0F10]">
        <video
          ref={ref}
          src={trabalho.video}
          poster={trabalho.capa}
          muted
          loop
          playsInline
          preload={prioridade ? 'auto' : 'metadata'}
          className="absolute inset-0 w-full h-full object-cover"
          aria-label={`${trabalho.tipo} para ${trabalho.area.toLowerCase()}, feito com inteligência artificial`}
        />
        {etiqueta && (
          <span className="absolute left-3 bottom-3 z-10 rounded-full bg-[#0A0F10]/75 backdrop-blur px-3 py-1.5 text-[12px] text-[#F4EFE8]">{etiqueta}</span>
        )}
        {trabalho.comSom && (
          <button
            type="button"
            onClick={alternarSom}
            aria-label={mudo ? 'Ligar o som' : 'Desligar o som'}
            className="absolute top-3 right-3 z-10 inline-flex items-center gap-2 rounded-full bg-[#0A0F10]/70 backdrop-blur px-3 py-2 text-[12px] text-[#F4EFE8] hover:bg-[#0A0F10]/90 transition-colors"
          >
            {mudo ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            {mudo ? 'Som' : 'Sem som'}
          </button>
        )}
      </div>
    </div>
  );
}

// Inclinação 3D leve das molduras, seguindo o mouse (só no computador)
function useInclinacao() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;
    const mover = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      el.style.transform = `perspective(1400px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
    };
    const sair = () => { el.style.transform = 'perspective(1400px) rotateY(-6deg) rotateX(3deg)'; };
    sair();
    window.addEventListener('pointermove', mover);
    document.addEventListener('pointerleave', sair);
    return () => { window.removeEventListener('pointermove', mover); document.removeEventListener('pointerleave', sair); };
  }, []);
  return ref;
}

export function AudiovisualPage() {
  const inclinacao = useInclinacao();
  const [principal, segundo] = trabalhosAudiovisual;
  const [gifMotion, gif3d] = gifsExemplos;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Produção audiovisual com inteligência artificial para profissionais da saúde',
    serviceType: 'Produção de vídeos com IA',
    provider: { '@type': 'ProfessionalService', name: 'MLee Digital', founder: 'Márcia MLee' },
    areaServed: { '@type': 'Country', name: 'Brasil' },
    description: 'Reels realistas, GIFs animados e comerciais cinematográficos feitos com inteligência artificial para médicos, dentistas, clínicas de estética e profissionais da saúde.',
    offers: [
      { '@type': 'Offer', name: 'Reel realista com IA', price: '297.00', priceCurrency: 'BRL' },
      { '@type': 'Offer', name: 'GIF animado', price: '97.00', priceCurrency: 'BRL' },
      { '@type': 'Offer', name: 'Comercial cinematográfico', price: '697.00', priceCurrency: 'BRL' },
      ...planosAudiovisual.map((p) => ({ '@type': 'Offer', name: `Plano ${p.nome} (${p.reels} reels por mês)`, price: p.preco.replace('R$ ', '').replace('.', '') + '.00', priceCurrency: 'BRL' })),
    ],
  };

  const faq = [
    { q: 'As pessoas dos vídeos são reais?', a: 'Não. As pessoas e os cenários são criados com inteligência artificial, com aparência realista. Ninguém precisa ser filmado, nem você, nem a sua equipe, nem pacientes.' },
    { q: 'Posso aparecer eu mesma nos vídeos?', a: 'Sim. A partir de fotos suas com boa qualidade, dá para criar cenas com você. A gente combina isso no orçamento.' },
    { q: 'Preciso gravar alguma coisa?', a: 'Não. Você manda fotos do consultório, a sua logo (se tiver) e os serviços que quer destacar. O resto é comigo.' },
    { q: 'Isso está dentro das regras do meu conselho?', a: 'Os vídeos não mostram antes e depois, não simulam pacientes e não prometem resultado de tratamento. Cada conselho tem as suas regras de publicidade e elas mudam, por isso vale conferir com o seu antes de anunciar.' },
    { q: 'Qual a diferença entre reel e comercial?', a: 'O reel é um vídeo curto para o Instagram, com cenas da sua área. O comercial é uma produção maior, com roteiro de campanha, várias cenas e efeitos especiais, para lançamento, campanha ou anúncio.' },
    { q: 'Qual o prazo de entrega?', a: 'Reels e GIFs avulsos ficam prontos em até 5 dias úteis depois que você aprova o roteiro. O comercial cinematográfico, em até 10 dias úteis. Nos planos mensais, os roteiros do mês são aprovados na primeira semana e os vídeos chegam no ritmo do plano: 1, 2 ou 3 por semana.' },
    { q: 'Quantos ajustes estão incluídos?', a: 'Até 2 rodadas de ajuste por vídeo, como trocar um texto, a música ou uma cena. Ajustes além disso custam R$ 40 cada. Mudar a ideia inteira depois do roteiro aprovado conta como um vídeo novo.' },
    { q: 'Os planos têm fidelidade?', a: 'Não. O plano é pago no início de cada mês e você pode cancelar quando quiser, avisando com 30 dias de antecedência.' },
    { q: 'Como funciona o pagamento?', a: 'Nos serviços avulsos, 50% para começar e 50% na entrega. Nos planos mensais, o pagamento é feito no início de cada mês.' },
    { q: 'Posso usar os vídeos em anúncios?', a: 'Sim. Você recebe o arquivo final, no formato vertical do Instagram, para postar no feed, nos stories ou usar em anúncios.' },
    { q: 'Você também faz sites?', a: 'Sim, a criação de sites é outra linha da MLee Digital. Você pode ver os planos na página de sites profissionais.' },
  ];

  return (
    <div className="w-full">
      <SEOHead
        title="Vídeos realistas com IA para clínicas e profissionais da saúde"
        description="Reels realistas, GIFs animados e comerciais cinematográficos feitos com IA para médicos, dentistas e clínicas de estética. Sem câmera e sem parar a agenda. Reels a partir de R$ 297."
        canonicalPath="/audiovisual/"
        schemaJson={schema}
      />

      <Breadcrumbs items={[{ label: 'Audiovisual com IA' }]} />

      {/* Topo */}
      <section className="relative overflow-hidden bg-[#0A0F10] text-[#F4EFE8] isolate">
        {/* Fundo: o próprio vídeo, desfocado */}
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <img src={principal.capa} alt="" className="w-full h-full object-cover scale-125 blur-3xl opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0F10] via-[#0A0F10]/85 to-[#0A0F10]/55" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#0A0F10]" />
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-16 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.28em] text-[#CC8A80] mb-6">Audiovisual com IA · Saúde e estética</p>
            <h1 className="font-serif text-[clamp(48px,8vw,124px)] leading-[0.92] tracking-[-0.03em] text-balance" style={{ fontVariationSettings: '"opsz" 96' }}>
              <span className="linha-mascara"><span className="motion-safe:animate-[sobe_1s_cubic-bezier(.2,.7,.2,1)_both]">Nada disso</span></span>
              <span className="linha-mascara"><span className="motion-safe:animate-[sobe_1s_.12s_cubic-bezier(.2,.7,.2,1)_both]">foi filmado.</span></span>
            </h1>
            <p className="mt-8 max-w-xl text-[17px] sm:text-[19px] leading-relaxed text-[#F4EFE8]/75">
              Vídeos realistas feitos com inteligência artificial para médicas, dentistas, clínicas de estética e profissionais da saúde. O seu Instagram com vídeo novo toda semana, com cara de produção de cinema, sem você parar a agenda para gravar.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
              <a href={getWhatsAppLink(MSG_ORCAMENTO)} target="_blank" rel="noopener noreferrer" data-cursor="Oi!" className={botaoClaro}>
                Pedir orçamento no WhatsApp <Ponto className="text-[#A8675B]" />
              </a>
              <a href="#trabalhos" className="group link-ponto text-[15px] text-[#F4EFE8]">Ver os vídeos <Ponto /></a>
            </div>
            <dl className="mt-14 grid grid-cols-3 max-w-xl border-t border-[#F4EFE8]/15">
              {[
                ['0 h', 'de gravação'],
                ['4 a 12', 'vídeos por mês'],
                ['R$ 97', 'a partir de'],
              ].map(([n, t], i) => (
                <div key={t} className={`pt-6 ${i > 0 ? 'pl-5 sm:pl-8 border-l border-[#F4EFE8]/15' : 'pr-5'}`}>
                  <dt className="sr-only">{t}</dt>
                  <dd className="font-serif text-[30px] sm:text-[40px] leading-none">{n}</dd>
                  <dd className="mt-2 text-[11px] sm:text-[13px] uppercase tracking-[0.08em] sm:tracking-[0.14em] text-[#F4EFE8]/55">{t}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div ref={inclinacao} className="relative w-[min(78vw,340px)] transition-transform duration-500 ease-out [transform-style:preserve-3d]">
              <VideoVertical trabalho={principal} prioridade />
              {segundo && (
                <div aria-hidden="true" className="hidden sm:block absolute -left-[42%] bottom-[8%] w-[52%] opacity-90 [transform:translateZ(-60px)]">
                  <div className="aspect-[9/16] rounded-[20px] p-[5px] bg-[#1B2224] shadow-[0_40px_70px_-30px_rgba(0,0,0,.9)]">
                    <img src={segundo.capa} alt="" className="w-full h-full object-cover rounded-[15px]" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 pb-10">
          <LinhasPortal escuro />
        </div>
      </section>

      {/* Resultado para a cliente */}
      <section className="py-24 sm:py-32 bg-[#F4EFE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.3em] text-[#A8675B] mb-5">O resultado para você</p>
              <h2 className="font-serif text-[40px] sm:text-[64px] leading-[0.98] tracking-[-0.02em]">O que muda no seu Instagram.</h2>
            </div>
            <p className="lg:col-span-5 text-[17px] text-[#4A5153] leading-relaxed">
              Quem procura uma médica, uma dentista ou uma clínica de estética olha o Instagram antes de marcar. O vídeo certo mostra o padrão do seu atendimento antes da primeira consulta.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-x-16 border-t border-[#111819]">
            {[
              { t: 'Constância sem esforço', d: 'O seu perfil recebe vídeo novo toda semana. Você não grava, não edita e não fecha horário de atendimento para isso.' },
              { t: 'Imagem de clínica premium', d: 'Luz, cenário e movimento de câmera de produção de cinema. Quem chega no seu perfil percebe o cuidado que você tem com cada detalhe.' },
              { t: 'Mais tempo para os seus pacientes', d: 'As horas que iriam para gravar, refazer e editar voltam para a sua agenda.' },
              { t: 'Pronto para postar e anunciar', d: 'Formato vertical, texto na tela e arquivo final. Serve para o feed, os stories e os anúncios.' },
            ].map((r, i) => (
              <Reveal key={r.t} atraso={i * 80} className="border-b border-[#DCD2C6] py-9">
                <p className="flex items-baseline gap-4">
                  <span className="text-[12px] text-[#CC8A80] tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-serif text-[28px] sm:text-[34px] leading-tight">{r.t}</span>
                </p>
                <p className="mt-3 pl-8 text-[16px] text-[#4A5153] leading-relaxed max-w-md">{r.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Rotina antes e depois */}
      <section className="fundo-mar text-[#F4EFE8] py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.3em] text-[#CC8A80] mb-5">A sua rotina</p>
              <h2 className="font-serif text-[40px] sm:text-[60px] leading-[0.98] tracking-[-0.02em]">Vídeo profissional sem parar o consultório.</h2>
            </div>
          </div>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 border-t border-[#F4EFE8]/25">
            {[
              { t: 'Do jeito tradicional', itens: ['Marcar um dia de gravação e fechar a agenda.', 'Depender de filmagem, luz e cenário arrumado.', 'Editar à noite ou pagar alguém para editar.', 'Perfil parado nas semanas mais corridas.'] },
              { t: 'Com a MLee Digital', itens: ['Você manda fotos do consultório e os serviços.', 'Aprova o roteiro pelo WhatsApp.', 'Recebe o vídeo pronto, no formato do Instagram.', 'O perfil continua ativo mesmo com a agenda cheia.'] },
            ].map((c, i) => (
              <div key={c.t} className={`pt-8 pb-4 ${i === 1 ? 'md:pl-10 md:border-l border-[#F4EFE8]/15' : 'md:pr-10'}`}>
                <h3 className={`font-serif text-[30px] ${i === 1 ? 'text-[#F4EFE8]' : 'text-[#F4EFE8]/55'}`}>{c.t}</h3>
                <ul className="mt-5 space-y-3">
                  {c.itens.map((it) => (
                    <li key={it} className="flex gap-3 text-[16px] leading-relaxed text-[#F4EFE8]/75">
                      <span className={`mt-[0.55em] w-1.5 h-1.5 rounded-full shrink-0 ${i === 1 ? 'bg-[#CC8A80]' : 'bg-[#F4EFE8]/30'}`} />{it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria */}
      <section id="trabalhos" className="bg-[#0A0F10] text-[#F4EFE8] py-24 sm:py-32 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.3em] text-[#CC8A80] mb-5">Trabalhos</p>
              <h2 className="font-serif text-[40px] sm:text-[64px] leading-[0.98] tracking-[-0.02em]">Assista. Depois lembre que ninguém foi filmado.</h2>
            </div>
            <p className="lg:col-span-5 text-[17px] text-[#F4EFE8]/65 leading-relaxed">Toque em "Som" para ouvir. Cada vídeo é feito para a área e o estilo de quem contrata.</p>
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-14 max-w-4xl mx-auto">
            {trabalhosAudiovisual.map((t, i) => (
              <Reveal key={t.id} atraso={i * 100} className={`max-w-[380px] w-full mx-auto ${i % 2 === 1 ? 'sm:mt-24' : ''}`}>
                <VideoVertical trabalho={t} />
                <p className="mt-6 flex items-baseline gap-3 text-[12px] uppercase tracking-[0.2em] text-[#CC8A80]">
                  <span className="tabular-nums tracking-normal">{String(i + 1).padStart(2, '0')}</span>{t.area}
                </p>
                <h3 className="mt-2 font-serif text-[28px] leading-tight">{t.tipo}</h3>
                <a href={getWhatsAppLink(`Olá Márcia! Vi o ${t.tipo.toLowerCase()} de ${t.area.toLowerCase()} na sua página e quero um assim para o meu Instagram.`)} target="_blank" rel="noopener noreferrer" className="mt-4 group link-ponto text-[15px] text-[#F4EFE8]">
                  Quero um assim <Ponto />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section className="py-24 sm:py-32 bg-[#F4EFE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[#A8675B] mb-5">Serviços</p>
          <h2 className="font-serif text-[40px] sm:text-[64px] leading-[0.98] tracking-[-0.02em] max-w-3xl">Três formatos, um padrão de qualidade.</h2>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 border-t border-[#111819]">
            {servicosAudiovisual.map((s, i) => (
              <Reveal key={s.nome} atraso={i * 90} className={`pt-9 pb-10 ${i > 0 ? 'lg:pl-10 lg:border-l border-[#DCD2C6]' : ''} ${i < 2 ? 'lg:pr-10 border-b lg:border-b-0 border-[#DCD2C6]' : ''}`}>
                <p className="text-[12px] text-[#CC8A80] tabular-nums">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 font-serif text-[32px] leading-tight">{s.nome}</h3>
                <p className="mt-4 text-[16px] text-[#4A5153] leading-relaxed">{s.texto}</p>
                <p className="mt-7 flex items-baseline gap-3">
                  {s.precoRotulo === 'a partir de' && <span className="text-[12px] uppercase tracking-[0.16em] text-[#4A5153]">a partir de</span>}
                  <span className="font-serif text-[44px] leading-none">{s.preco}</span>
                  {s.precoRotulo !== 'a partir de' && <span className="text-[14px] text-[#4A5153]">{s.precoRotulo}</span>}
                </p>
                <ul className="mt-7 space-y-2.5">
                  {s.itens.map((it) => (
                    <li key={it} className="flex gap-3 text-[15px] text-[#111819]">
                      <span className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-[#CC8A80] shrink-0" />{it}
                    </li>
                  ))}
                </ul>
                <a href={getWhatsAppLink(s.mensagem)} target="_blank" rel="noopener noreferrer" className="mt-8 group link-ponto text-[15px] text-[#111819]">Pedir orçamento <Ponto /></a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GIFs */}
      <section id="gifs" className="py-24 sm:py-32 bg-[#FBF8F3] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative mx-auto w-full max-w-[440px] sm:pb-24">
              {gifMotion && <VideoVertical trabalho={gifMotion} etiqueta="GIF com motion" className="w-[min(72vw,290px)] mx-auto sm:mx-0" />}
              {gif3d && (
                <Reveal atraso={150} className="mt-8 sm:mt-0 sm:absolute sm:right-0 sm:bottom-0 w-[min(80vw,300px)] sm:w-[58%] mx-auto sm:mx-0">
                  <VideoVertical trabalho={gif3d} etiqueta="GIF premium 3D" />
                </Reveal>
              )}
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="text-xs uppercase tracking-[0.3em] text-[#A8675B] mb-5">GIFs e animações</p>
            <h2 className="font-serif text-[40px] sm:text-[60px] leading-[0.98] tracking-[-0.02em]">Stories que fazem parar de rolar a tela.</h2>
            <p className="mt-6 text-[17px] text-[#4A5153] leading-relaxed max-w-xl">Para divulgar um procedimento, uma data especial, uma condição do mês ou um produto. Curtos, leves e com movimento.</p>
            <ul className="mt-10 border-t border-[#111819]">
              {gifsAudiovisual.map((g) => (
                <li key={g.nome} className={`border-b border-[#DCD2C6] py-6 flex items-baseline justify-between gap-6 ${g.destaque ? 'bg-[#F4EFE8] -mx-4 px-4' : ''}`}>
                  <div>
                    <p className="font-serif text-[24px] sm:text-[28px] leading-tight">{g.nome}</p>
                    <p className="mt-1.5 text-[15px] text-[#4A5153] leading-relaxed">{g.texto}</p>
                  </div>
                  <p className="font-serif text-[28px] sm:text-[34px] leading-none whitespace-nowrap">{g.preco}</p>
                </li>
              ))}
            </ul>
            <a href={getWhatsAppLink('Olá Márcia! Quero um orçamento de GIFs animados para o meu Instagram.')} target="_blank" rel="noopener noreferrer" className="mt-9 group inline-flex items-center gap-4 rounded-full bg-[#111819] text-[#F4EFE8] pl-7 pr-6 py-3.5 text-[15px] hover:bg-[#0A0F10] transition-colors">
              Pedir orçamento de GIFs <Ponto className="text-[#CC8A80]" />
            </a>
          </div>
        </div>
      </section>

      {/* Planos mensais */}
      <section id="planos" className="fundo-mar text-[#F4EFE8] py-24 sm:py-32 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.3em] text-[#CC8A80] mb-5">Planos mensais</p>
              <h2 className="font-serif text-[40px] sm:text-[64px] leading-[0.98] tracking-[-0.02em]">Vídeo novo toda semana, sem pensar nisso.</h2>
            </div>
            <p className="lg:col-span-5 text-[17px] text-[#F4EFE8]/70 leading-relaxed">Quanto maior o plano, menor o valor de cada reel. GIFs e comerciais podem ser somados a qualquer plano.</p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {planosAudiovisual.map((p, i) => (
              <Reveal key={p.nome} atraso={i * 90} className={`relative rounded-[22px] p-8 sm:p-9 flex flex-col ${p.destaque ? 'bg-[#F4EFE8] text-[#111819] md:-translate-y-4 shadow-[0_50px_90px_-40px_rgba(0,0,0,.8)]' : 'bg-[#0A0F10]/55 backdrop-blur border border-[#F4EFE8]/15'}`}>
                {p.destaque && <span className="absolute -top-3 left-8 rounded-full bg-[#CC8A80] text-[#111819] text-[11px] uppercase tracking-[0.2em] px-3 py-1.5">Recomendado</span>}
                <p className={`text-[12px] uppercase tracking-[0.22em] ${p.destaque ? 'text-[#A8675B]' : 'text-[#CC8A80]'}`}>{p.nome}</p>
                <p className="mt-6 font-serif text-[50px] leading-none">{p.preco}<span className={`font-sans text-[15px] ml-1 ${p.destaque ? 'text-[#4A5153]' : 'text-[#F4EFE8]/60'}`}>/mês</span></p>
                <p className={`mt-3 text-[14px] ${p.destaque ? 'text-[#4A5153]' : 'text-[#F4EFE8]/60'}`}>{p.reels} reels por mês · {p.porReel} cada</p>
                <p className="mt-8 font-serif text-[24px] leading-snug">{p.ritmo}</p>
                <ul className={`mt-6 space-y-2.5 text-[15px] ${p.destaque ? 'text-[#111819]' : 'text-[#F4EFE8]/80'}`}>
                  {['Roteiro incluso', 'Cenários do jeito da sua área', 'Texto na tela', 'Formato vertical do Instagram', 'Você aprova antes de receber'].map((it) => (
                    <li key={it} className="flex gap-3"><span className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-[#CC8A80] shrink-0" />{it}</li>
                  ))}
                </ul>
                <a
                  href={getWhatsAppLink(`Olá Márcia! Tenho interesse no plano ${p.nome} (${p.reels} reels por mês).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-10 group inline-flex items-center justify-between gap-4 rounded-full pl-7 pr-6 py-3.5 text-[15px] transition-colors ${p.destaque ? 'bg-[#111819] text-[#F4EFE8] hover:bg-[#0A0F10]' : 'bg-[#F4EFE8] text-[#111819] hover:bg-white'}`}
                >
                  Quero o plano {p.nome} <Ponto className={p.destaque ? 'text-[#CC8A80]' : 'text-[#A8675B]'} />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-24 sm:py-32 bg-[#F4EFE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.3em] text-[#A8675B] mb-5">Por que com IA</p>
              <h2 className="font-serif text-[40px] sm:text-[60px] leading-[0.98] tracking-[-0.02em]">Qualidade de produtora, sem a estrutura de uma.</h2>
            </div>
          </div>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
            {[
              { t: 'Sem câmera e sem gravação', d: 'Nada de dia de filmagem, equipe, luz ou consultório fechado.' },
              { t: 'Sem expor pacientes', d: 'Ninguém da sua clínica precisa aparecer. As cenas são criadas do zero.' },
              { t: 'Cenários da sua área', d: 'Consultório, sala de procedimento, produtos: tudo no estilo da sua marca, a partir das suas fotos.' },
              { t: 'Cuidado com a publicidade', d: 'Sem antes e depois, sem paciente simulado e sem promessa de resultado.' },
              { t: 'Pensado para o Instagram', d: 'Feito por quem trabalha com presença digital: formato, ritmo e texto certos para a rede.' },
              { t: 'Atendimento direto comigo', d: 'Do orçamento à entrega, você fala com a Márcia, pelo WhatsApp.' },
            ].map((d, i) => (
              <Reveal key={d.t} atraso={(i % 3) * 80} className="border-t border-[#111819] pt-6">
                <p className="text-[12px] text-[#CC8A80] tabular-nums">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 font-serif text-[26px] leading-tight">{d.t}</h3>
                <p className="mt-3 text-[16px] text-[#4A5153] leading-relaxed">{d.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Processo */}
      <section className="pb-24 sm:pb-32 bg-[#F4EFE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <LinhasPortal className="mb-24 sm:mb-32" />
          <p className="text-xs uppercase tracking-[0.3em] text-[#A8675B] mb-5">Como contratar</p>
          <h2 className="font-serif text-[40px] sm:text-[60px] leading-[0.98] tracking-[-0.02em] max-w-3xl">Quatro passos até o vídeo no seu perfil.</h2>
          <ol className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
            {[
              { t: 'Conversa no WhatsApp', d: 'Você conta quais serviços quer destacar e escolhe o formato ou o plano.' },
              { t: 'Envio do material', d: 'Fotos do consultório, a sua logo e as suas cores, se tiver.' },
              { t: 'Roteiro e aprovação', d: 'Eu mando o roteiro antes de produzir. Você aprova ou pede ajuste.' },
              { t: 'Vídeo pronto', d: 'Você recebe o arquivo final, pronto para postar ou anunciar.' },
            ].map((p, i) => (
              <Reveal as="li" key={p.t} atraso={i * 90}>
                <span className="font-serif text-[64px] leading-none text-[#CC8A80]">{i + 1}</span>
                <h3 className="mt-5 font-serif text-[26px] leading-tight">{p.t}</h3>
                <p className="mt-3 text-[16px] text-[#4A5153] leading-relaxed">{p.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Perguntas */}
      <section className="pb-24 sm:pb-32 bg-[#F4EFE8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <FAQAccordion items={faq} title="Perguntas frequentes" />
        </div>
      </section>

      {/* Ligação com a outra linha */}
      <section className="bg-[#FBF8F3] border-t border-[#DCD2C6]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <p className="text-[16px] text-[#4A5153]">Procura um site? A criação de sites é outra linha da MLee Digital.</p>
          <Link to="/sites-profissionais/" className="group link-ponto text-[15px] text-[#111819] self-start sm:self-auto">Ver sites profissionais <Ponto /></Link>
        </div>
      </section>

      <CTASection
        title="O seu Instagram com vídeo novo toda semana."
        subtitle="Me conta sobre a sua clínica no WhatsApp. Eu indico o formato ou o plano certo e mando o orçamento."
        buttonText="Pedir orçamento no WhatsApp"
        whatsappMessage={MSG_ORCAMENTO}
        highlights={['Sem câmera e sem gravação', 'Roteiro aprovado por você', 'Atendimento direto comigo']}
      />
    </div>
  );
}
