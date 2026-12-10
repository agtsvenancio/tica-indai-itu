import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import logo from '../assets/indaia-logo.png.asset.json';
import { whatsappUrl, directionsUrl, CATALOG_URL, INSTAGRAM_URL, UNIT_PHONE_LABEL } from '../lib/contact';

/*
 * Plano (tasteskill, kind: place — ótica de rua)
 * Deal: nav-split · footer-visit · surface-pairs · botões solid · oferta: strip · a rede: trio · momento de tipo: address
 * Paleta: as cores oficiais da marca (laranja #EE7402, tinta #1D1D1B) sobre um fundo creme quente, que puxa o tom das fotos da marca.
 * Fotos: todas do Drive da Indaiá Conceito (pasta "Óculos"). Telas: hero, visite, grau e lentes, sol, a rede, fechamento, rodapé.
 */

const SITE_TITLE = 'Ótica Indaiá Conceito em Itu | Óculos de grau, de sol e lentes';
const SITE_DESCRIPTION =
  'Ótica Indaiá Conceito no Centro de Itu, na Rua Floriano Peixoto. Óculos de grau e de sol, lentes multifocais e lentes de contato. Fale com a loja pelo WhatsApp.';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: 'description', content: SITE_DESCRIPTION },
      { name: 'page-type', content: 'place' },
      { name: 'site-kind', content: 'other' },
      { name: 'page-kind', content: 'place' },
      { name: 'theme-color', content: '#FAF7F2' },
      { property: 'og:title', content: 'Ótica Indaiá Conceito · Itu' },
      { property: 'og:description', content: 'Óculos de grau e de sol, lentes e lentes de contato no Centro de Itu.' },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'pt_BR' },
      { property: 'og:image', content: '/fotos/hero-oculos-sol-bege-700.webp' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'preload', as: 'image', href: '/fotos/hero-oculos-sol-bege.webp' }],
    scripts: [{ children: "document.documentElement.classList.add('m-enter');document.documentElement.dataset.type='place'" }],
  }),
  component: Index,
});

const nav = [
  { label: 'Grau e lentes', href: '#oculos' },
  { label: 'Óculos de sol', href: '#sol' },
  { label: 'A rede', href: '#rede' },
  { label: 'Visite', href: '#visite' },
];

const groups = [
  {
    title: 'Armações de grau',
    rows: ['Armações femininas e masculinas', 'Armações infantis', 'Metal, acetato e sem aro'],
  },
  {
    title: 'Lentes para óculos',
    rows: ['Lentes feitas para a sua receita', 'Lentes multifocais', 'Reposição para óculos esportivos'],
  },
  {
    title: 'Lentes de contato',
    rows: ['Miopia, hipermetropia e astigmatismo', 'Presbiopia e lentes coloridas', 'Acuvue, Air Optix, Biofinity, Soflens'],
  },
];

const details = [
  { src: '/fotos/detalhe-armacao-mao.webp', alt: 'Mão segurando uma armação de grau redonda em acetato marrom', subject: 'ver armações de grau' },
  { src: '/fotos/detalhe-expositor-grau.webp', alt: 'Expositor de acrílico com três armações de grau', subject: 'ver armações de grau' },
  { src: '/fotos/detalhe-estojo-sol.webp', alt: 'Óculos de sol sem aro ao lado de estojos F.Sinclair na vitrine', subject: 'ver óculos de sol' },
  { src: '/fotos/detalhe-expositor-armacoes.webp', alt: 'Armações de grau pretas e tartaruga em um expositor da loja', subject: 'ver armações de grau' },
];

function WhatsButton({ label, subject, className = '' }: { label: string; subject?: string; className?: string }) {
  return (
    <a className={`btn btn--primary ${className}`} href={whatsappUrl(subject)} target="_blank" rel="noopener noreferrer">
      {label}
    </a>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [barVisible, setBarVisible] = useState(false);
  const heroAction = useRef<HTMLAnchorElement>(null);
  const closeSection = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.dataset['type'] = 'place';
    const hero = heroAction.current;
    const close = closeSection.current;
    if (!hero || !close || !('IntersectionObserver' in window)) return;
    let heroSeen = true;
    let closeSeen = false;
    const update = () => setBarVisible(!heroSeen && !closeSeen);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) heroSeen = e.isIntersecting;
        if (e.target === close) closeSeen = e.isIntersecting;
      }
      update();
    });
    io.observe(hero);
    io.observe(close);
    return () => io.disconnect();
  }, []);

  const [current, setCurrent] = useState('');
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const ids = nav.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
  }, [menuOpen]);

  return (
    <>
      <header className="nav">
        <div className="wrap nav__row">
          <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
          <a href="#inicio" className="nav__logo" aria-label="Ótica Indaiá Conceito, início">
            <img src={logo.url} width="160" height="59" alt="Ótica Indaiá Conceito" />
          </a>
          <nav className="nav__links" aria-label="Seções da página">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="link" aria-current={current === item.href.slice(1) ? 'true' : undefined}>{item.label}</a>
            ))}
          </nav>
          <WhatsButton label="Chamar a loja no WhatsApp" className="nav__cta" />
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={menuOpen}
            aria-controls="menu-celular"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <div id="menu-celular" className="menu" hidden={!menuOpen}>
          <nav aria-label="Menu">
            {nav.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
            ))}
          </nav>
          <WhatsButton label="Chamar a loja no WhatsApp" className="btn--full" />
        </div>
      </header>

      <main id="conteudo">
        <section id="inicio" className="hero" data-enter>
          <div className="wrap">
            <div className="hero-text hero-split hero__grid">
            <div className="hero__text hero-copy">
              <h1>Ótica Indaiá Conceito no Centro de Itu</h1>
              <p className="hero__sub">Óculos de grau e de sol, lentes e lentes de contato na Rua Floriano Peixoto. Mande sua receita pelo WhatsApp e receba um orçamento da equipe de Itu.</p>
              <a
                ref={heroAction}
                className="btn btn--primary"
                href={whatsappUrl('fazer um orçamento de óculos')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chamar a loja no WhatsApp
              </a>
              <p className="hero__fact">Uma loja da rede Indaiá Conceito, que atende há mais de 46 anos.</p>
            </div>
            <figure className="hero__photo hero-visual">
              <img
                src="/fotos/hero-oculos-sol-bege.webp"
                srcSet="/fotos/hero-oculos-sol-bege-700.webp 700w, /fotos/hero-oculos-sol-bege.webp 1200w"
                sizes="(max-width: 1023px) 100vw, 50vw"
                width="1200"
                height="1333"
                alt="Mulher ajustando óculos de sol com armação bege e lentes marrons, na luz da janela"
                fetchPriority="high"
              />
            </figure>
            </div>
          </div>
        </section>

        <section id="visite" className="section" data-place="visit">
          <div className="wrap">
            <h2>Visite a loja no Centro de Itu</h2>
            <p className="type-moment">
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer">Rua Floriano Peixoto</a>
            </p>
            <div className="split">
              <div className="visit">
                <div className="visit__cols">
                  <div>
                    <p className="t-label">Endereço</p>
                    <p className="visit__address">
                      <a className="link" href={directionsUrl} target="_blank" rel="noopener noreferrer">
                        R. Floriano Peixoto, 934<br />Centro, Itu (SP)
                      </a>
                    </p>
                  </div>
                  <div>
                    <p className="t-label">WhatsApp da loja</p>
                    <p className="visit__address">
                      <a className="link link--tap" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">{UNIT_PHONE_LABEL}</a>
                    </p>
                  </div>
                </div>
                <p className="visit__note">Confirme o horário de funcionamento pelo WhatsApp antes de sair de casa.</p>
                <a className="btn btn--secondary" href={directionsUrl} target="_blank" rel="noopener noreferrer">
                  Ver o caminho no mapa
                </a>
              </div>
              <a className="pl-photo pl-photo--43" href={directionsUrl} target="_blank" rel="noopener noreferrer" aria-label="Abrir o endereço da loja no mapa">
                <img
                  src="/fotos/loja-parede-armacoes.webp"
                  srcSet="/fotos/loja-parede-armacoes-700.webp 700w, /fotos/loja-parede-armacoes.webp 1200w"
                  sizes="(max-width: 1023px) 80vw, 50vw"
                  width="1200"
                  height="900"
                  loading="lazy"
                  alt="Parede de armações de grau organizadas em prateleiras de uma loja Indaiá Conceito"
                />
              </a>
            </div>
          </div>
        </section>

        <section id="oculos" className="section section--alt">
          <div className="wrap">
            <div className="head-row">
              <h2>Óculos de grau e lentes</h2>
              <p>
                Leve a receita ou peça ajuda para escolher. Modelos e marcas variam de loja para loja: pergunte o que está em Itu.{' '}
                <a className="link link--arrow" href={CATALOG_URL} target="_blank" rel="noopener noreferrer">
                  Ver catálogo <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </p>
            </div>
            <div className="groups">
              {groups.map((group) => (
                <div key={group.title} className="group">
                  <p className="t-label">{group.title}</p>
                  <ul className="rows">
                    {group.rows.map((row) => <li key={row}>{row}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <div className="section-cta">
              <WhatsButton label="Enviar minha receita" subject="enviar minha receita e fazer um orçamento de óculos de grau" />
              <span>A equipe responde com opções de armação e lente.</span>
            </div>
            <div className="strip">
              {details.map((d) => (
                <a key={d.src} className="pl-photo" href={whatsappUrl(d.subject)} target="_blank" rel="noopener noreferrer" aria-label={`Perguntar à loja de Itu: ${d.subject}`}>
                  <img src={d.src} width="600" height="600" loading="lazy" alt={d.alt} />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="sol" className="section">
          <div className="wrap">
            <div className="head-row">
              <h2>Óculos de sol</h2>
              <p>
                Ray-Ban, Oakley, Armani Exchange, Tommy Hilfiger, Fila e Evoke estão no catálogo da rede.{' '}
                <a className="link link--arrow" href={whatsappUrl('perguntar por um modelo de óculos de sol')} target="_blank" rel="noopener noreferrer">
                  Perguntar por um modelo <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </p>
            </div>
            <div className="pair">
              <a className="pl-photo" href={whatsappUrl('ver óculos de sol quadrados')} target="_blank" rel="noopener noreferrer" aria-label="Perguntar por óculos de sol quadrados">
                <img
                  src="/fotos/sol-quadrado-preto.webp"
                  srcSet="/fotos/sol-quadrado-preto-600.webp 600w, /fotos/sol-quadrado-preto.webp 1000w"
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 60vw, 40vw"
                  width="1000"
                  height="1250"
                  loading="lazy"
                  alt="Mulher com óculos de sol quadrados de armação preta e dourada"
                />
              </a>
              <a className="pl-photo" href={whatsappUrl('ver óculos de sol tartaruga')} target="_blank" rel="noopener noreferrer" aria-label="Perguntar por óculos de sol tartaruga">
                <img
                  src="/fotos/sol-tartaruga-perfil.webp"
                  srcSet="/fotos/sol-tartaruga-perfil-600.webp 600w, /fotos/sol-tartaruga-perfil.webp 1000w"
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 60vw, 40vw"
                  width="1000"
                  height="1250"
                  loading="lazy"
                  alt="Mulher de perfil com óculos de sol de acetato tartaruga e lentes marrons"
                />
              </a>
            </div>
            <div className="section-cta">
              <WhatsButton label="Ver óculos de sol no WhatsApp" subject="ver os modelos de óculos de sol disponíveis" />
              <span>Peça fotos dos modelos que estão na loja de Itu.</span>
            </div>
          </div>
        </section>

        <section id="rede" className="section">
          <div className="wrap">
            <div className="head-row">
              <h2>A rede Indaiá Conceito</h2>
              <p>
                A loja de Itu segue o jeito da rede: preço justo e atendimento de perto. Quem preferir também compra pela loja online.{' '}
                <a className="link link--arrow" href={CATALOG_URL} target="_blank" rel="noopener noreferrer">
                  Conhecer a loja online <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </p>
            </div>
            <div className="trio">
              <a className="pl-photo trio__a" href={whatsappUrl('ver armações de grau masculinas')} target="_blank" rel="noopener noreferrer" aria-label="Perguntar por armações de grau masculinas">
                <img
                  src="/fotos/grau-armacao-masculina.webp"
                  srcSet="/fotos/grau-armacao-masculina-600.webp 600w, /fotos/grau-armacao-masculina.webp 1000w"
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 60vw, 40vw"
                  width="1000"
                  height="1250"
                  loading="lazy"
                  alt="Homem de barba usando óculos de grau com armação preta e transparente"
                />
              </a>
              <a className="pl-photo trio__b" href={whatsappUrl('ver óculos de sol gatinho')} target="_blank" rel="noopener noreferrer" aria-label="Perguntar por óculos de sol gatinho">
                <img src="/fotos/sol-gatinho-janela.webp" width="800" height="800" loading="lazy" alt="Mulher segurando óculos de sol gatinho tartaruga perto da janela" />
              </a>
              <a className="pl-photo trio__c" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Ver o Instagram da Ótica Indaiá Conceito">
                <img src="/fotos/sol-persiana.webp" width="700" height="525" loading="lazy" alt="Olhos atrás de óculos de sol pretos e dourados, entre as frestas de uma persiana" />
              </a>
            </div>
          </div>
        </section>

      </main>

      <footer ref={closeSection} id="contato" className="closing">
        <div className="wrap">
          <div className="close__grid">
            <div className="close__text">
              <h2>Orçamento pelo WhatsApp em 3 passos</h2>
              <ol className="steps">
                <li><b>1</b> Mande uma foto da sua receita ou diga o modelo que procura.</li>
                <li><b>2</b> A equipe de Itu indica armações, lentes e valores.</li>
                <li><b>3</b> Você prova na loja e finaliza a compra com a gente.</li>
              </ol>
              <WhatsButton label="Chamar a loja no WhatsApp" subject="fazer um orçamento de óculos" />
              <p className="close__address">
                <a className="link" href={directionsUrl} target="_blank" rel="noopener noreferrer">R. Floriano Peixoto, 934, Centro, Itu (SP)</a>
              </p>
            </div>
            <figure className="pl-photo close__photo">
              <img
                src="/fotos/fechamento-sol-claro.webp"
                srcSet="/fotos/fechamento-sol-claro-500.webp 500w, /fotos/fechamento-sol-claro.webp 900w"
                sizes="(max-width: 767px) 100vw, 40vw"
                width="900"
                height="900"
                loading="lazy"
                alt="Mulher sentada de branco, com óculos de sol gatinho em acetato azul claro"
              />
            </figure>
          </div>
          <div className="footer__legal">
            <span className="footer__name">Ótica Indaiá Conceito · Itu</span>
            <a className="link" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp {UNIT_PHONE_LABEL}</a>
            <a className="link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a className="link" href={CATALOG_URL} target="_blank" rel="noopener noreferrer">Loja online</a>
            <span>© {new Date().getFullYear()}</span>
            <a className="link" href="https://agenciascase.com.br" target="_blank" rel="noopener noreferrer">Desenvolvido por Agência Scase</a>
          </div>
        </div>
      </footer>

      <nav className={`actionbar${barVisible ? ' is-visible' : ''}`} aria-label="Contato rápido" aria-hidden={!barVisible}>
        <a className="btn btn--primary btn--full" href={whatsappUrl()} target="_blank" rel="noopener noreferrer" tabIndex={barVisible ? 0 : -1}>
          Chamar a loja no WhatsApp
        </a>
      </nav>
    </>
  );
}
