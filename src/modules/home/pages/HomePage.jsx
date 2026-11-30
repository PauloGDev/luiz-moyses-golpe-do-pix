import { Car, CircleCheck, HandCoins, Landmark, Lock, Mail, MapPin, Phone, PhoneIncoming, ReceiptText, Scale, SearchCheck, ShieldCheck, TrendingUp } from "lucide-react";
import { templateConfig as site } from "../../../config/template.config";
import { WhatsAppButton } from "../../../shared/ui/WhatsAppButton";

const scamIcons = [PhoneIncoming, TrendingUp, Car, HandCoins, Landmark, ReceiptText];
const differentialIcons = [SearchCheck, Scale, Lock];
// A página é publicada em subpasta (/golpe-do-pix/); BASE_URL vem do `base` do vite.config.js.
const img = `${import.meta.env.BASE_URL}images/`;

export function HomePage() {
  const { hero, scams, refund, steps, about, faq, closing, professional, location } = site;
  return <>
    <section className="mono-hero" id="inicio" aria-labelledby="titulo-principal">
      <img className="hero-image" src={`${img}hero-pix.webp`} alt="" width="1000" height="667" fetchpriority="high" decoding="async" />
      <div className="mono-hero-overlay" />
      <div className="container pt-36 mono-hero-content">
        <span className="mono-kicker">{hero.kicker}</span>
        <h1 id="titulo-principal">{hero.title}</h1>
        <p className="hero-sub">{hero.subtitle}</p>
        <p>{hero.description}</p>
        <p className="hero-highlight">{hero.highlight}</p>
        <WhatsAppButton label={hero.cta} message={hero.ctaMessage} />
        <p className="hero-note"><Lock aria-hidden="true" /> {hero.note}</p>
      </div>
      <div className="container hero-stats">
        <div><strong>Golpe do Pix</strong><span>e fraudes bancárias</span></div>
        <div><strong>Análise individual</strong><span>de cada caso</span></div>
        <div><strong>Sigilo</strong><span>profissional</span></div>
        <div><strong>{location.city}</strong><span>{location.address.split(" - ").pop()}</span></div>
      </div>
    </section>

    <section className="mono-section services-section" id="golpes" aria-labelledby="titulo-golpes">
      <div className="container">
        <div className="mono-heading"><div><span className="mono-kicker">Identifique a situação</span><h2 id="titulo-golpes">{scams.title}</h2></div><p>Golpes com Pix e fraudes bancárias costumam seguir alguns padrões. Veja se algum deles se parece com o que aconteceu com você.</p></div>
        <div className="scams-layout">
          <figure className="scams-photo"><img src={`${img}vitima-preocupada.webp`} alt="Homem preocupado, com as mãos na cabeça, diante do celular sobre a mesa" width="720" height="1080" loading="lazy" decoding="async" /></figure>
          <div className="service-cards">{scams.items.map((item, index) => {
            const Icon = scamIcons[index] || ShieldCheck;
            return <article key={item.title}><Icon className="card-icon" aria-hidden="true" /><h3>{item.title}</h3><p>{item.description}</p></article>;
          })}</div>
        </div>
        <div className="section-cta"><p>{scams.note}</p><WhatsAppButton label={scams.cta} message={scams.ctaMessage} /></div>
      </div>
    </section>

    <section className="mono-section about-section refund-section" id="restituicao" aria-labelledby="titulo-restituicao">
      <div className="container about-grid">
        <figure className="about-photo"><img src={`${img}alerta-celular.webp`} alt="Pessoa usando o celular com um sinal de alerta sobre a tela" width="739" height="415" loading="lazy" decoding="async" /></figure>
        <div className="about-copy">
          <span className="mono-kicker">Possibilidade de restituição</span>
          <h2 id="titulo-restituicao">{refund.title}</h2>
          {refund.paragraphs.map((text) => <p key={text}>{text}</p>)}
          <h3>{refund.listTitle}</h3>
          <ul>{refund.items.map((item) => <li key={item}><CircleCheck aria-hidden="true" />{item}</li>)}</ul>
          <p className="small-note">{refund.note}</p>
          <WhatsAppButton label={refund.cta} message={refund.ctaMessage} />
        </div>
      </div>
    </section>

    <section className="mono-section steps-section" id="providencias" aria-labelledby="titulo-providencias">
      <div className="container">
        <div className="mono-heading"><div><span className="mono-kicker">Orientação e agilidade</span><h2 id="titulo-providencias">{steps.title}</h2></div><p>{steps.intro}</p></div>
        <div className="steps-layout">
          <figure className="steps-photo"><img src={`${img}ligacao-desconhecida.webp`} alt="Celular sobre a mesa recebendo uma ligação de número desconhecido, ao lado de óculos e de um extrato" width="1200" height="675" loading="lazy" decoding="async" /></figure>
          <ol className="steps-list">{steps.items.map((item, index) => <li key={item.title}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></li>)}</ol>
        </div>
        <div className="section-cta"><WhatsAppButton label={steps.cta} message={steps.ctaMessage} /></div>
      </div>
    </section>

    <section className="mono-section about-section team-section" id="escritorio" aria-labelledby="titulo-escritorio">
      <div className="container about-grid">
        <figure className="about-photo portrait"><img src={`${img}dr-luiz-moyses.webp`} alt={about.photoAlt} width="494" height="744" loading="lazy" decoding="async" /><figcaption><strong>{professional.name}</strong><span>{site.displayName}{professional.oab ? ` · ${professional.oab}` : ""}</span></figcaption></figure>
        <div className="about-copy">
          <span className="mono-kicker">Autoridade e confiança</span>
          <h2 id="titulo-escritorio">{about.title}</h2>
          <p>{professional.biography}</p>
          <div className="differentials">{about.differentials.map((item, index) => {
            const Icon = differentialIcons[index] || ShieldCheck;
            return <article key={item.title}><Icon aria-hidden="true" /><h3>{item.title}</h3><p>{item.description}</p></article>;
          })}</div>
          <WhatsAppButton label={about.cta} message={about.ctaMessage} />
        </div>
      </div>
    </section>

    <section className="mono-section faq-section" id="duvidas" aria-labelledby="titulo-duvidas">
      <div className="container faq-wrap">
        <span className="mono-kicker">Dúvidas frequentes</span>
        <h2 id="titulo-duvidas">{faq.title}</h2>
        <div className="faq-list">{faq.items.map((item, index) => <details key={item.question}><summary><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{item.question}</h3><i aria-hidden="true">+</i></summary><p>{item.answer}</p></details>)}</div>
      </div>
    </section>

    <section className="mono-contact" id="contato" aria-labelledby="titulo-contato">
      <div className="container contact-box">
        <div>
          <span className="mono-kicker">Primeiro passo</span>
          <h2 id="titulo-contato">{closing.title}</h2>
          <p>{closing.description}</p>
          <WhatsAppButton label={closing.cta} message={closing.ctaMessage} />
          <p className="contact-note"><Lock aria-hidden="true" /> {closing.note}</p>
        </div>
        <address className="contact-actions">
          <span className="contact-label">Atendimento em {location.regions}</span>
          {site.contact.phone && <a href={`tel:+${site.contact.phone}`}><Phone aria-hidden="true" /> {site.phoneLabel}</a>}
          {site.contact.email && <a href={`mailto:${site.contact.email}`}><Mail aria-hidden="true" /> {site.contact.email}</a>}
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.mapsQuery)}`} target="_blank" rel="noopener noreferrer"><MapPin aria-hidden="true" /> <span>{location.address}<br />{location.addressLocality} - {location.addressRegion}, {location.postalCode}</span></a>
        </address>
      </div>
    </section>
  </>;
}
