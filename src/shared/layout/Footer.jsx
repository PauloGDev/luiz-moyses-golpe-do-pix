import logo from "../../assets/logo.png";
import { appConfig } from "../../config/app.config";
import { templateConfig as site } from "../../config/template.config";

export function Footer() {
  const { location, professional, footer } = site;
  return <footer>
    <div className="container footer-grid">
      <div className="footer-logo">
        <img className="footer-brand-logo" src={logo} alt={`Logo da ${site.displayName}`} width="500" height="90" loading="lazy" />
        <p className="footer-name">{professional.name}</p>
        <p>{footer.tagline}</p>
        {professional.oab && <span className="footer-oab">{professional.oab}</span>}
      </div>
      <nav aria-label="Links do rodapé">
        <b>NAVEGAÇÃO</b>
        {appConfig.navigation.map((item) => <a key={item.to} href={item.to}>{item.label}</a>)}
      </nav>
      <address>
        <b>CONTATO</b>
        {site.contact.phone && <a href={`tel:+${site.contact.phone}`}>{site.phoneLabel}</a>}
        {site.contact.email && <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>}
        <span>{location.address}<br />{location.addressLocality} - {location.addressRegion}, {location.postalCode}</span>
      </address>
    </div>
    <div className="container footer-bottom">
      <p>{footer.note}</p>
      <p>Este material tem caráter meramente informativo e não constitui publicidade profissional nos termos do Provimento nº 205/2021 do CFOAB. As informações aqui veiculadas não garantem resultados específicos.</p>
      <p>© 2026 {site.displayName} — Todos os direitos reservados.</p>
    </div>
    <a className="developed-by" href="https://somos4juris.com.br/" target="_blank" rel="noopener noreferrer">Desenvolvido por 4Juris</a>
  </footer>;
}
