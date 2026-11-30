import { ArrowUpRight } from "lucide-react";
import { whatsappUrl } from "../../config/template.config";
import { hasWhatsapp } from "../../config/project.data";

export function WhatsAppButton({ label, message, className = "light-button" }) {
  const external = hasWhatsapp ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <a className={className} href={whatsappUrl(message)} {...external} data-cta="whatsapp">
    {label} <ArrowUpRight aria-hidden="true" />
  </a>;
}
