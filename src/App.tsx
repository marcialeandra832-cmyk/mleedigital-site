import { BrowserRouter, StaticRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ScrollToTop } from './components/common/ScrollToTop';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { WhatsAppFloat } from './components/layout/WhatsAppFloat';
import { SmoothScroll } from './components/motion/SmoothScroll';
import { Cursor } from './components/motion/Cursor';
import { CabecalhoPortfolio } from './components/portfolio/CabecalhoPortfolio';
import { RodapePortfolio } from './components/portfolio/RodapePortfolio';

// Pages
import { HomePage } from './pages/HomePage';
import { SitesProfissionaisPage } from './pages/SitesProfissionaisPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { SegmentDetailPage } from './pages/SegmentDetailPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AppsPage } from './pages/AppsPage';
import { AppDetailPage } from './pages/AppDetailPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { RecommendationsPage } from './pages/RecommendationsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsOfUsePage } from './pages/TermsOfUsePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { CidadePage } from './pages/CidadePage';
import { AudiovisualPage } from './pages/AudiovisualPage';

// As páginas de portfólio têm cabeçalho e rodapé próprios, mais enxutos,
// para o link poder ser enviado sozinho a quem pede para ver os trabalhos.
function Cabecalho() {
  const { pathname } = useLocation();
  return pathname.startsWith('/portfolio') ? <CabecalhoPortfolio /> : <Navbar />;
}
function Rodape() {
  const { pathname } = useLocation();
  return pathname.startsWith('/portfolio') ? <RodapePortfolio /> : <Footer />;
}

// `url` só é passado no build, quando cada página é gerada em HTML (prerender)
export function App({ url }: { url?: string }) {
  const conteudo = (
    <>
      <ScrollToTop />
      <SmoothScroll />
      <Cursor />
      <div className="min-h-screen flex flex-col bg-[#FBF8F3] text-[#111819] font-sans antialiased selection:bg-[#111819]/30 selection:text-[#F4EFE8]">
        <Cabecalho />
        
        <main className="flex-1">
          <Routes>
            {/* Home */}
            <Route path="/" element={<HomePage />} />

            {/* Core Services */}
            <Route path="/sites-profissionais/" element={<SitesProfissionaisPage />} />
            <Route path="/landing-pages/" element={<Navigate to="/sites-profissionais/" replace />} />
            <Route path="/sistemas-web/" element={<ServiceDetailPage customSlug="sistemas-web" />} />

            {/* Linha audiovisual (vídeos com IA), separada da linha de sites */}
            <Route path="/audiovisual/" element={<AudiovisualPage />} />

            {/* Segment Pages (SEO Clusters) */}
            <Route path="/sites-para-clinicas/" element={<SegmentDetailPage customSlug="sites-para-clinicas" />} />
            <Route path="/sites-para-esteticistas/" element={<SegmentDetailPage customSlug="sites-para-esteticistas" />} />
            <Route path="/sites-para-arquitetos/" element={<SegmentDetailPage customSlug="sites-para-arquitetos" />} />
            <Route path="/sites-para-advogados/" element={<SegmentDetailPage customSlug="sites-para-advogados" />} />
            <Route path="/catalogo-digital/" element={<SegmentDetailPage customSlug="catalogo-digital" />} />
            {/* Endereços antigos levam para as páginas novas */}
            <Route path="/sites-para-dentistas/" element={<Navigate to="/sites-para-clinicas/" replace />} />
            <Route path="/sites-para-nail-designers/" element={<Navigate to="/sites-para-esteticistas/" replace />} />
            <Route path="/sites-para-arquitetos-e-corretores/" element={<Navigate to="/sites-para-arquitetos/" replace />} />
            <Route path="/sites-para-prestadores-de-servicos/" element={<Navigate to="/sites-profissionais/" replace />} />

            {/* Páginas por cidade (SEO local, atendimento online) */}
            <Route path="/criacao-de-sites-em-sao-paulo/" element={<CidadePage slug="criacao-de-sites-em-sao-paulo" />} />
            <Route path="/criacao-de-sites-no-rio-de-janeiro/" element={<CidadePage slug="criacao-de-sites-no-rio-de-janeiro" />} />
            <Route path="/criacao-de-sites-em-goiania/" element={<CidadePage slug="criacao-de-sites-em-goiania" />} />
            <Route path="/criacao-de-sites-em-belo-horizonte/" element={<CidadePage slug="criacao-de-sites-em-belo-horizonte" />} />

            {/* Portfolio & Case Studies */}
            <Route path="/portfolio/" element={<PortfolioPage />} />
            <Route path="/portfolio/:slug/" element={<ProjectDetailPage />} />

            {/* Proprietary Apps & AI Systems */}
            <Route path="/apps/" element={<AppsPage />} />
            <Route path="/apps/:slug/" element={<AppDetailPage />} />

            {/* Blog & Content Hub */}
            <Route path="/blog/" element={<BlogPage />} />
            <Route path="/blog/:slug/" element={<BlogPostPage />} />

            {/* Recommendations & Affiliate Store */}
            <Route path="/recomendados/" element={<RecommendationsPage />} />
            <Route path="/recomendados/:category/" element={<RecommendationsPage />} />

            {/* Institutional Pages */}
            <Route path="/sobre/" element={<AboutPage />} />
            <Route path="/contato/" element={<ContactPage />} />
            <Route path="/politica-de-privacidade/" element={<PrivacyPolicyPage />} />
            <Route path="/termos-de-uso/" element={<TermsOfUsePage />} />

            {/* 404 Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Rodape />
        <WhatsAppFloat />
      </div>
    </>
  );

  return url
    ? <StaticRouter location={url}>{conteudo}</StaticRouter>
    : <BrowserRouter>{conteudo}</BrowserRouter>;
}

export default App;
