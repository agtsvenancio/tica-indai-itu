import { useEffect, useState } from 'react';
import { Check, MapPin, Menu, X, ArrowRight } from 'lucide-react';
import { CATALOG_URL, INSTAGRAM_URL } from '../../lib/contact';
import { type Unit, unitDirectionsUrl, unitWhatsappUrl } from '../../lib/units';

export function unitHead(unit: Unit) {
  return {
    meta: [
      { title: `Ótica Indaiá Conceito em ${unit.city} | Óculos de grau e de sol` },
      {
        name: 'description',
        content: `Ótica Indaiá Conceito ${unit.where}, na ${unit.street}. Óculos de grau, óculos de sol, lentes multifocais e lentes de contato. Peça seu orçamento pelo WhatsApp.`,
      },
      { name: 'theme-color', content: '#EE7402' },
      { property: 'og:title', content: `Ótica Indaiá Conceito · ${unit.city}` },
      { property: 'og:description', content: `Óculos de grau e de sol ${unit.where}. Orçamento pelo WhatsApp.` },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'pt_BR' },
      { property: 'og:image', content: '/fotos/hero-oculos-sol-bege-700.webp' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'preload', as: 'image', href: '/fotos/hero-oculos-sol-bege.webp' }],
  };
}

/* Ofertas reais, tiradas das artes da Indaiá no Drive. Cada uma some sozinha depois do último dia. */
const OFFERS = [
  {
    id: 'sol-lentes',
    until: '2026-12-31T23:59:59-03:00',
    tag: 'Até 31/12',
    bar: 'compre óculos de sol e ganhe as lentes graduadas*',
    title: ['Compre seu', 'óculos de sol', 'e ganhe'],
    highlight: 'Lentes graduadas',
    text: 'Na compra de um óculos de sol acima de R$ 150, você ganha as lentes de grau coloridas para ele.',
    rules:
      'Lentes visão simples de -/+0.00 a 2.00 graus cilíndricos ou esféricos, em acrílico incolor. Válida de 01/10/2026 a 31/12/2026, sujeita ao estoque e não cumulativa com outras promoções.',
    cta: 'Quero essa oferta',
    subject: 'aproveitar a oferta de óculos de sol com lentes graduadas de brinde',
    photo: '/fotos/sol-gatinho-janela.webp',
    alt: 'Mulher segurando óculos de sol tartaruga',
  },
  {
    id: '1212',
    until: '2026-12-12T23:59:59-03:00',
    tag: 'Só no dia 12/12',
    bar: '15% off em 1 óculos e 30% off no segundo*',
    title: ['12.12', 'quanto mais leva,', 'mais economiza'],
    highlight: '15% off em 1 óculos · 30% off no 2º',
    text: 'Na compra de um óculos completo, 15% de desconto. Levando dois óculos completos, 30% de desconto no segundo.',
    rules: 'O primeiro óculos segue sem desconto na compra de dois. Promoção válida apenas no dia 12/12/2026.',
    cta: 'Reservar meu desconto',
    subject: 'aproveitar a promoção 12.12',
    photo: '/fotos/sol-persiana.webp',
    alt: 'Olhos atrás de óculos de sol pretos e dourados, entre as frestas de uma persiana',
  },
];

const products = [
  {
    title: 'Óculos de grau',
    img: '/fotos/detalhe-armacao-mao.webp',
    alt: 'Mão segurando uma armação de grau redonda',
    items: ['Armações femininas, masculinas e infantis', 'Lentes feitas para a sua receita', 'Lentes multifocais'],
    subject: 'fazer um orçamento de óculos de grau',
  },
  {
    title: 'Óculos de sol',
    img: '/fotos/sol-quadrado-preto-600.webp',
    alt: 'Mulher com óculos de sol quadrados',
    items: ['Ray-Ban, Oakley, Armani Exchange e mais', 'Modelos femininos e masculinos', 'Óculos de sol com grau'],
    subject: 'ver modelos de óculos de sol',
  },
  {
    title: 'Lentes de contato',
    img: '/fotos/detalhe-expositor-grau.webp',
    alt: 'Armações em um expositor de acrílico',
    items: ['Miopia, hipermetropia e astigmatismo', 'Multifocais e coloridas', 'Acuvue, Air Optix, Biofinity e Soflens'],
    subject: 'fazer um orçamento de lentes de contato',
  },
];

const brands = ['Ray-Ban', 'Oakley', 'Armani Exchange', 'Tommy Hilfiger', 'Fila', 'Evoke', 'F.Sinclair', 'Paris 10'];

function faqsFor(unit: Unit) {
  return [
  {
    q: 'Dá para fazer o orçamento pelo WhatsApp?',
    a: `Sim. Mande uma foto da sua receita ou diga o modelo que procura, e a equipe da loja de ${unit.city} responde com opções de armação, lente e valores.`,
  },
  {
    q: 'Preciso ter receita?',
    a: 'Para óculos de grau e lentes de contato, sim. Para óculos de sol sem grau, não precisa.',
  },
  {
    q: `As marcas do site estão todas em ${unit.city}?`,
    a: `As marcas fazem parte do catálogo da rede Indaiá Conceito. Os modelos variam de loja para loja, então pergunte pelo WhatsApp o que está disponível em ${unit.city}.`,
  },
  {
    q: 'Onde fica a loja e qual o horário?',
    a: `Na ${unit.addressLines[0]}, ${unit.addressLines[1]}. Confirme o horário de funcionamento pelo WhatsApp antes de ir.`,
  },
  ];
}

function WaIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.34zM12.05 21.8h-.01a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.71.97.99-3.62-.23-.37a9.8 9.8 0 0 1-1.5-5.22c0-5.42 4.41-9.83 9.84-9.83 2.63 0 5.1 1.03 6.95 2.88a9.77 9.77 0 0 1 2.88 6.96c0 5.42-4.41 9.83-9.85 9.83zm8.38-18.2A11.8 11.8 0 0 0 12.05.13C5.5.13.17 5.46.17 12.01c0 2.1.55 4.14 1.59 5.94L.07 24.1l6.3-1.65a11.87 11.87 0 0 0 5.68 1.45h.01c6.55 0 11.88-5.33 11.88-11.88 0-3.17-1.24-6.16-3.48-8.4z" />
    </svg>
  );
}

function WaButton({ label, href, size = 'md', className = '' }: { label: string; href: string; size?: 'md' | 'lg'; className?: string }) {
  return (
    <a className={`wa-btn wa-btn--${size} ${className}`} href={href} target="_blank" rel="noopener noreferrer">
      <WaIcon size={size === 'lg' ? 24 : 20} />
      <span>{label}</span>
    </a>
  );
}

const nav = [
  { label: 'Ofertas', href: '#ofertas' },
  { label: 'A loja', href: '#loja' },
  { label: 'Óculos e lentes', href: '#produtos' },
  { label: 'Como funciona', href: '#como-funciona' },
];

export function UnitPage({ unit }: { unit: Unit }) {
  const wa = (subject?: string) => unitWhatsappUrl(unit, subject);
  const directionsUrl = unitDirectionsUrl(unit);
  const faqs = faqsFor(unit);
  const [menuOpen, setMenuOpen] = useState(false);
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => setNow(Date.now()), []);
  const offers = OFFERS.filter((o) => now === null || now <= new Date(o.until).getTime());

  return (
    <>
      {offers[0] && (
        <a className="topbar" href={wa(offers[0].subject)} target="_blank" rel="noopener noreferrer">
          <span><strong>{offers[0].tag}:</strong> {offers[0].bar}</span>
          <span className="topbar__cta">Chamar no WhatsApp <ArrowRight size={14} /></span>
        </a>
      )}

      <header className="header">
        <div className="container header__row">
          <a href="#inicio" className="header__logo" aria-label="Ótica Indaiá Conceito, início">
            <img src="/logo-indaia.png" width="150" height="55" alt="Ótica Indaiá Conceito" />
          </a>
          <nav className="header__nav" aria-label="Seções da página">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>{n.label}</a>
            ))}
          </nav>
          <WaButton label="Falar no WhatsApp" href={wa()} className="header__cta" />
          <button
            type="button"
            className="header__toggle"
            aria-expanded={menuOpen}
            aria-controls="menu-celular"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {menuOpen && (
          <div id="menu-celular" className="mobile-menu">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>{n.label}</a>
            ))}
            <WaButton label="Falar no WhatsApp" href={wa()} size="lg" />
          </div>
        )}
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className="container hero__grid">
            <div className="hero__copy">
              <p className="pill"><MapPin size={16} /> Loja {unit.where} · {unit.street}</p>
              <h1>
                Seus óculos novos <span>{unit.where}</span>
              </h1>
              <p className="hero__sub">
                Óculos de grau, óculos de sol e lentes de contato na Ótica Indaiá Conceito. Mande sua receita pelo WhatsApp e receba o orçamento da loja de {unit.city}.
              </p>
              <ul className="checks">
                <li><Check size={20} /> Orçamento pelo WhatsApp, sem sair de casa</li>
                <li><Check size={20} /> Ray-Ban, Oakley, Armani Exchange e outras marcas</li>
                <li><Check size={20} /> Lentes multifocais e lentes de contato</li>
                <li><Check size={20} /> Você prova e retira na loja, na {unit.street}</li>
              </ul>
              <div className="hero__actions">
                <WaButton label="Quero meu orçamento" href={wa("fazer um orçamento de óculos")} size="lg" />
                <a className="ghost-btn" href="#ofertas">Ver ofertas</a>
              </div>
            </div>
            <div className="hero__visual">
              <div className="hero__blob" aria-hidden="true" />
              <img
                className="hero__img"
                src="/fotos/hero-oculos-sol-bege.webp"
                srcSet="/fotos/hero-oculos-sol-bege-700.webp 700w, /fotos/hero-oculos-sol-bege.webp 1200w"
                sizes="(max-width: 900px) 90vw, 45vw"
                width="1200"
                height="1333"
                alt="Mulher ajustando óculos de sol com armação bege"
                fetchPriority="high"
              />
              <div className="sticker"><strong>+46</strong><span>anos de<br />Indaiá Conceito</span></div>
            </div>
          </div>
        </section>

        {offers.length > 0 && (
          <section id="ofertas" className="offers">
            <div className="container">
              <h2 className="display display--light">Ofertas da loja de {unit.city}</h2>
              <div className={`offers__grid offers__grid--${offers.length}`}>
                {offers.map((o) => (
                  <article key={o.id} className="offer">
                    <div className="offer__body">
                      <span className="offer__tag">{o.tag}</span>
                      <h3 className="offer__title">
                        {o.title.map((t) => <span key={t}>{t}</span>)}
                      </h3>
                      <p className="offer__highlight">{o.highlight}</p>
                      <p className="offer__text">{o.text}</p>
                      <WaButton label={o.cta} href={wa(o.subject)} size="lg" />
                      <p className="offer__rules">*{o.rules}</p>
                    </div>
                    <img className="offer__img" src={o.photo} width="600" height="600" loading="lazy" alt={o.alt} />
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="loja" className="section section--cream">
          <div className="container store">
            <div className="store__photos">
              <img className="store__front" src={unit.photos.front.src} width="765" height="1020" loading="lazy" alt={unit.photos.front.alt} />
              <img
                className="store__inside"
                src={unit.photos.inside.src}
                srcSet={unit.photos.inside.srcSet}
                sizes="(max-width: 900px) 90vw, 35vw"
                width={unit.photos.inside.width}
                height={unit.photos.inside.height}
                loading="lazy"
                alt={unit.photos.inside.alt}
              />
              <img className="store__detail" src={unit.photos.detail.src} width="700" height="438" loading="lazy" alt={unit.photos.detail.alt} />
            </div>
            <div className="store__info">
              <h2 className="display">Nossa loja em {unit.city}</h2>
              <p className="store__address">
                <MapPin size={22} />
                <span>{unit.addressLines[0]}<br />{unit.addressLines[1]}</span>
              </p>
              <p>A loja de {unit.city} faz parte da rede Ótica Indaiá Conceito, que atende há mais de 46 anos com preço justo e atendimento de perto.</p>
              <p className="muted">Confirme o horário de funcionamento pelo WhatsApp antes de ir.</p>
              <div className="store__actions">
                <WaButton label="Falar com a loja" href={wa("saber o horário e visitar a loja")} />
                <a className="ghost-btn" href={directionsUrl} target="_blank" rel="noopener noreferrer">Como chegar</a>
              </div>
            </div>
          </div>
        </section>

        <section id="produtos" className="section">
          <div className="container">
            <h2 className="display">O que você encontra na loja</h2>
            <p className="lead">Escolha o que precisa e chame a equipe. A conversa já começa com o assunto certo.</p>
            <div className="products">
              {products.map((p) => (
                <article key={p.title} className="product">
                  <img src={p.img} width="600" height="600" loading="lazy" alt={p.alt} />
                  <div className="product__body">
                    <h3>{p.title}</h3>
                    <ul className="checks checks--sm">
                      {p.items.map((i) => <li key={i}><Check size={18} /> {i}</li>)}
                    </ul>
                    <WaButton label="Pedir orçamento" href={wa(p.subject)} />
                  </div>
                </article>
              ))}
            </div>
            <div className="brands">
              <p>Marcas do catálogo Indaiá Conceito:</p>
              <ul>
                {brands.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="como-funciona" className="section">
          <div className="container how">
            <div className="how__copy">
              <h2 className="display">Orçamento em 3 passos</h2>
              <ol className="steps">
                <li>
                  <b>1</b>
                  <div><strong>Chame no WhatsApp</strong><span>Mande uma foto da receita ou diga o modelo que procura.</span></div>
                </li>
                <li>
                  <b>2</b>
                  <div><strong>Receba as opções</strong><span>A equipe de {unit.city} indica armações, lentes e valores para você.</span></div>
                </li>
                <li>
                  <b>3</b>
                  <div><strong>Prove e retire na loja</strong><span>Venha à {unit.street}, prove os óculos e finalize a compra.</span></div>
                </li>
              </ol>
              <WaButton label="Começar pelo WhatsApp" href={wa("fazer um orçamento de óculos")} size="lg" />
            </div>
            <div className="how__photos">
              <img src="/fotos/sol-tartaruga-perfil-600.webp" width="600" height="750" loading="lazy" alt="Mulher de perfil com óculos de sol tartaruga" />
              <img src="/fotos/grau-armacao-masculina-600.webp" width="600" height="750" loading="lazy" alt="Homem com óculos de grau de armação preta" />
            </div>
          </div>
        </section>

        <section className="section section--cream">
          <div className="container faq">
            <h2 className="display">Perguntas frequentes</h2>
            <div className="faq__list">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}<span aria-hidden="true">+</span></summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final">
          <div className="container final__grid">
            <div>
              <h2 className="display display--light">Fale agora com a loja de {unit.city}</h2>
              <p>Tire dúvidas, peça fotos dos modelos e receba o orçamento pelo WhatsApp.</p>
              <WaButton label="Chamar no WhatsApp" href={wa("fazer um orçamento de óculos")} size="lg" className="wa-btn--white" />
              {unit.phoneLabel && <p className="final__phone">WhatsApp {unit.phoneLabel}</p>}
            </div>
            <img src="/fotos/fechamento-sol-claro-500.webp" width="500" height="500" loading="lazy" alt="Mulher com óculos de sol gatinho azul claro" />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__row">
          <img src="/logo-indaia.png" width="130" height="47" alt="Ótica Indaiá Conceito" loading="lazy" />
          <div className="footer__addr">
            <strong>Ótica Indaiá Conceito · {unit.city}</strong>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer">{unit.addressLines[0]}, {unit.addressLines[1]}</a>
          </div>
          <nav aria-label="Links">
            <a href={wa()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={CATALOG_URL} target="_blank" rel="noopener noreferrer">Loja online</a>
          </nav>
        </div>
        <div className="container footer__legal">
          <span>© {new Date().getFullYear()} Ótica Indaiá Conceito. Imagens ilustrativas; promoções conforme regulamento da rede.</span>
          <a href="https://agenciascase.com.br" target="_blank" rel="noopener noreferrer">Desenvolvido por Agência Scase</a>
        </div>
      </footer>

      <a className="wa-float" href={wa()} target="_blank" rel="noopener noreferrer" aria-label={`Conversar com a loja de ${unit.city} no WhatsApp`}>
        <WaIcon size={30} />
      </a>
    </>
  );
}
