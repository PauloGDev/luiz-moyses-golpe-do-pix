import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "../../assets/logo.png";
import { appConfig } from "../../config/app.config";
import { templateConfig as site } from "../../config/template.config";
import { WhatsAppButton } from "../ui/WhatsAppButton";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header">
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <div className="container header-inner">
      <a className="brand" href="#inicio" aria-label={`${site.displayName}: voltar ao início`}>
        <img className="brand-logo" src={logo} alt={`Logo da ${site.displayName}`} width="500" height="90" />
      </a>
      <button className="menu-button" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-principal" aria-label={open ? "Fechar menu" : "Abrir menu"}>{open ? <X /> : <Menu />}</button>
      <nav id="menu-principal" className={open ? "nav open" : "nav"} aria-label="Navegação principal">
        {appConfig.navigation.map((item) => <a key={item.to} href={item.to} onClick={close}>{item.label}</a>)}
        {site.contact.phone && <a className="nav-phone" href={`tel:+${site.contact.phone}`}>{site.phoneLabel}</a>}
        <WhatsAppButton className="light-button nav-button" label="Falar com advogado" message={site.contact.whatsappMessage} />
      </nav>
    </div>
  </header>;
}
