import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowRight, MapPin, Glasses, HeartHandshake, Sparkles, Menu, X, Check, MessageCircle, Eye, Sun, ShieldCheck } from 'lucide-react';
import logo from '../assets/indaia-logo.png.asset.json';
import portrait from '../assets/indaia-portrait.png.asset.json';
import grau from '../assets/oculos-grau.webp.asset.json';
import solar from '../assets/oculos-solar.webp.asset.json';
import infantil from '../assets/oculos-infantil.webp.asset.json';
import { whatsappUrl, directionsUrl } from '../lib/contact';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Ótica Indaiá Conceito em Itu | Um novo olhar para a vida' },
    { name: 'description', content: 'Conheça a Ótica Indaiá Conceito de Itu. Óculos de grau, solares e atendimento próximo de você. Fale com nossa equipe pelo WhatsApp.' },
    { property: 'og:title', content: 'Ótica Indaiá Conceito | Unidade Itu' },
    { property: 'og:description', content: 'Seu estilo, seu olhar. Conheça as opções de óculos e fale com nossa equipe em Itu.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

const options = [
  { number: '01', title: 'Óculos de grau', description: 'Conforto para enxergar melhor. Armações que acompanham seu estilo em todos os momentos.', image: grau.url, alt: 'Armação de grau Ray-Ban hexagonal', subject: 'conhecer os óculos de grau' },
  { number: '02', title: 'Óculos de sol', description: 'Um novo olhar para os dias de sol. Encontre o modelo que combina com você.', image: solar.url, alt: 'Óculos de sol Ray-Ban Aviator', subject: 'conhecer os óculos de sol' },
  { number: '03', title: 'Óculos infantis', description: 'Para acompanhar cada descoberta. Modelos pensados para o dia a dia dos pequenos.', image: infantil.url, alt: 'Armação infantil Oakley Crosslink', subject: 'conhecer os óculos infantis' },
];
const faqs = [
  { question: 'Como posso escolher meus óculos?', answer: 'Converse com a equipe de Itu pelo WhatsApp ou visite nossa unidade. Vamos ajudar você a conhecer as armações e encontrar opções para seu estilo e suas necessidades.' },
  { question: 'Posso comprar diretamente por esta página?', answer: 'Esta página é uma apresentação da unidade de Itu. Para consultar modelos, valores e condições de compra, fale com nossa equipe pelo WhatsApp.' },
  { question: 'Quais marcas encontro na unidade?', answer: 'Apresentamos algumas das marcas do catálogo da Ótica Indaiá Conceito. A disponibilidade de cada marca e modelo em Itu deve ser confirmada com a equipe pelo WhatsApp.' },
  { question: 'Onde fica a Ótica Indaiá Conceito em Itu?', answer: 'Estamos na R. Floriano Peixoto, 934, no Centro de Itu, SP, CEP 13300-055. Fale com a equipe para confirmar o horário antes de sua visita.' },
];
function ContactButton({ label = 'Falar com a unidade', subject, className = '' }: { label?: string; subject?: string; className?: string }) {
  return <a className={`contact-button ${className}`} href={whatsappUrl(subject)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /><span>{label}</span><ArrowUpRight size={18} /></a>;
}
function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return <>
    <div className="announcement"><span>Um novo olhar, pertinho de você.</span><span className="announcement-location"><MapPin size={12} /> Unidade Itu · Centro</span></div>
    <header className="site-header">
      <a href="#inicio" aria-label="Ótica Indaiá Conceito — início"><img className="brand-logo" src={logo.url} width="185" height="68" alt="Ótica Indaiá Conceito" /></a>
      <nav className="desktop-nav" aria-label="Navegação principal"><a href="#sobre">A Indaiá Conceito</a><a href="#opcoes">Nossos óculos</a><a href="#marcas">Marcas</a><a href="#unidade">Unidade Itu</a></nav>
      <ContactButton className="header-contact" label="Vamos conversar" />
      {ready && <button className="mobile-menu-button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>}
    </header>
    {menuOpen && <nav className="mobile-nav" aria-label="Navegação celular">{[['A Indaiá Conceito', '#sobre'], ['Nossos óculos', '#opcoes'], ['Marcas', '#marcas'], ['Unidade Itu', '#unidade']].map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<ContactButton /></nav>}
    <main>
      <section id="inicio" className="hero">
        <div className="hero-copy"><div className="eyebrow"><span className="small-line" /> ÓTICA INDAIÁ CONCEITO · ITU</div><h1>Um novo olhar<br />para a vida.<br /><span>O seu.</span></h1><p>Óculos que combinam com você.<br />Cuidado que faz você se sentir em casa.</p><ContactButton label="Encontre seus próximos óculos" /><div className="hero-note"><Check size={14} /> Atendimento humano, do primeiro contato à escolha.</div><a className="discover" href="#opcoes">DESCUBRA SEU NOVO OLHAR <ArrowRight size={15} /></a></div>
        <div className="hero-photo"><img src={portrait.url} alt="Mulher usando óculos de grau em tons de mel" width="1536" height="1024" fetchPriority="high" /><div className="photo-tag"><span>SEU ESTILO. SUA ESSÊNCIA.</span><span>Seu jeito de ver o mundo.</span></div><div className="photo-corner">UM NOVO<br />CONCEITO.</div></div>
      </section>
      <div className="benefits"><div><Glasses /><span>Estilo para cada olhar</span></div><div><HeartHandshake /><span>Atendimento que acolhe</span></div><div><ShieldCheck /><span>Cuidado com a sua visão</span></div><div><MapPin /><span>No coração de Itu</span></div></div>
      <section id="opcoes" className="section options-section"><div className="section-heading"><div><div className="eyebrow">ENCONTRE O SEU</div><h2>Para cada momento,<br />um jeito de <span>olhar.</span></h2></div><p>Do trabalho ao passeio, do clássico ao moderno.<br />Conheça as possibilidades e deixe a nossa<br className="desktop-break" /> equipe ajudar na sua escolha.</p></div><div className="options-grid">{options.map(option => <a key={option.title} href={whatsappUrl(option.subject)} target="_blank" rel="noopener noreferrer" className="option-card"><div className="product-photo"><span className="product-number">{option.number} /</span><img src={option.image} alt={option.alt} width="1024" height="1024" loading="lazy" /><span className="card-arrow"><ArrowUpRight size={22} /></span></div><h3>{option.title}</h3><p>{option.description}</p><span className="text-link">Quero conhecer <ArrowRight size={15} /></span></a>)}</div><p className="availability">Imagens do catálogo da marca. Consulte os modelos disponíveis na unidade de Itu.</p></section>
      <section id="marcas" className="brands-section"><div className="eyebrow">MARCAS QUE FAZEM PARTE DO NOSSO OLHAR</div><div className="brand-list"><span className="rayban">Ray-Ban</span><span className="oakley">OAKLEY</span><span className="fila">FILA</span><span className="armani">A|X <small>ARMANI EXCHANGE</small></span><span className="evoke">evoke</span><span className="trion">TRION</span></div><p>Uma seleção de marcas do nosso catálogo. Consulte a disponibilidade em Itu.</p></section>
      <section id="sobre" className="about-section section"><div className="about-art"><div className="eyebrow">MAIS QUE ÓCULOS.</div><span className="art-text">Um jeito<br />mais humano<br />de <em>enxergar.</em></span><Eye className="art-eye" strokeWidth={0.8} /><div className="art-bottom">CUIDADO. PROTEÇÃO. ACOLHIMENTO.</div></div><div className="about-copy"><div className="eyebrow">ESSA É A INDAIÁ CONCEITO</div><h2>Seu olhar importa.<br />E você, <span>mais ainda.</span></h2><p>Acreditamos que escolher seus óculos deve ser uma experiência leve, acolhedora e cheia de possibilidades.</p><p>Na Ótica Indaiá Conceito, unimos cuidado com a visão e atenção ao seu estilo. Nossa equipe está aqui para ouvir, orientar e ajudar você a encontrar um novo jeito de ver a vida.</p><div className="about-points"><span><HeartHandshake size={20} /> Gente que cuida de gente</span><span><Sparkles size={20} /> Opções para o seu estilo</span><span><Sun size={20} /> Um olhar para cada momento</span></div><ContactButton label="Converse com a nossa equipe" /></div></section>
      <section id="unidade" className="unit-section section"><div className="unit-copy"><div className="eyebrow">SUA ÓTICA, AQUI EM ITU</div><h2>De perto é<br />ainda <span>melhor.</span></h2><p>Venha conhecer, experimentar e descobrir.<br />Estamos esperando por você no Centro de Itu.</p><div className="address"><MapPin size={24} /><div><strong>Ótica Indaiá Conceito · Itu</strong><span>R. Floriano Peixoto, 934 — Centro<br />Itu — SP · CEP 13300-055</span></div></div><div className="unit-actions"><a className="outline-button" href={directionsUrl} target="_blank" rel="noopener noreferrer">Como chegar <ArrowUpRight size={18} /></a><ContactButton label="Falar com a unidade de Itu" /></div><p className="unit-note">Antes de visitar, consulte os horários com nossa equipe.</p></div><div className="unit-location"><MapPin size={50} strokeWidth={1} /><div className="location-city">Itu<span>São Paulo</span></div><div className="location-street">Seu novo olhar começa<br />na Floriano Peixoto, 934.</div><a href={directionsUrl} target="_blank" rel="noopener noreferrer">ABRIR NO GOOGLE MAPS <ArrowUpRight size={17} /></a><span className="location-decoration" aria-hidden="true">ITU</span></div></section>
      <section className="faq-section section"><div><div className="eyebrow">PODE PERGUNTAR</div><h2>Vamos tirar<br />suas <span>dúvidas?</span></h2><p>A gente está aqui para ajudar.</p></div><div className="faq-list">{faqs.map(faq => <details key={faq.question}><summary>{faq.question}<span className="faq-plus">+</span></summary><p>{faq.answer}</p></details>)}</div></section>
      <section className="final-cta"><span className="eyebrow">SEU PRÓXIMO OLHAR COMEÇA COM UMA CONVERSA</span><h2>Vamos encontrar os óculos<br />que são a sua cara?</h2><ContactButton label="Chamar a Indaiá de Itu no WhatsApp" /><span className="final-note">Sem pressa. Sem compromisso. Com você.</span></section>
    </main>
    <footer className="footer"><div className="footer-top"><img src={logo.url} alt="Ótica Indaiá Conceito" width="175" height="64" loading="lazy" /><span>Um novo conceito.<br />Um novo jeito de olhar.</span><div><strong>UNIDADE ITU</strong><span>R. Floriano Peixoto, 934 — Centro</span><a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">WhatsApp: (11) 5411-0010 <ArrowUpRight size={13} /></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Ótica Indaiá Conceito. Todos os direitos reservados.</span><span>Feito para o seu olhar.</span></div></footer>
    <a className="floating-whatsapp" href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp com a unidade de Itu"><MessageCircle size={26} /></a>
  </>;
}
