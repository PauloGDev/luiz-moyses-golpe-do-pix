// Funções de SEO compartilhadas entre vite.config.js e scripts/prerender.js.

export function normalizeSiteUrl(value) {
  const url = String(value || "").trim().replace(/\/+$/, "");
  if (!url) return "";
  if (!/^https:\/\/[^/]+\.[^/]+/.test(url) || /localhost|127\.0\.0\.1/.test(url)) {
    throw new Error(`VITE_SITE_URL inválida: "${url}". Use o domínio público com https, sem barra no final.`);
  }
  return url;
}

// Caminho em que a página é servida: "/" na raiz do domínio ou "/subpasta/".
export function basePathFromSiteUrl(siteUrl) {
  if (!siteUrl) return "/";
  const path = new URL(siteUrl).pathname.replace(/\/+$/, "");
  return `${path}/`;
}

// JSON-LD gerado a partir do mesmo landing.data.json que alimenta o conteúdo visível.
export function buildJsonLd(data, siteUrl) {
  const abs = (path) => (siteUrl ? `${siteUrl}${path}` : undefined);
  const phone = data.contact.whatsapp ? `+${String(data.contact.whatsapp).replace(/\D/g, "")}` : undefined;
  const loc = data.location;
  const orgId = siteUrl ? `${siteUrl}/#escritorio` : "#escritorio";
  const personId = siteUrl ? `${siteUrl}/#luiz-moyses` : "#luiz-moyses";

  const person = {
    "@type": "Person",
    "@id": personId,
    name: data.professional.name,
    jobTitle: "Advogado",
    worksFor: { "@id": orgId },
    image: abs("/images/dr-luiz-moyses.webp"),
    knowsAbout: ["Golpe do Pix", "Fraudes bancárias", "Direito do Consumidor"],
  };
  if (data.professional.oab) {
    person.identifier = { "@type": "PropertyValue", propertyID: "OAB", value: data.professional.oab };
  }

  const legalService = {
    "@type": "LegalService",
    "@id": orgId,
    name: data.project.displayName,
    description: data.seo.description,
    url: siteUrl ? `${siteUrl}/` : undefined,
    logo: abs("/images/logo-moyses.png"),
    image: abs(data.seo.socialImage),
    telephone: phone,
    email: data.contact.email || undefined,
    address: {
      "@type": "PostalAddress",
      streetAddress: loc.address,
      addressLocality: loc.addressLocality,
      addressRegion: loc.addressRegion,
      postalCode: loc.postalCode,
      addressCountry: "BR",
    },
    areaServed: { "@type": "City", name: loc.addressLocality },
    knowsAbout: ["Golpe do Pix", "Fraudes bancárias", "Direito do Consumidor", "Restituição de valores"],
    employee: { "@id": personId },
  };

  const website = {
    "@type": "WebSite",
    "@id": siteUrl ? `${siteUrl}/#site` : "#site",
    name: data.project.displayName,
    url: siteUrl ? `${siteUrl}/` : undefined,
    inLanguage: "pt-BR",
    publisher: { "@id": orgId },
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": siteUrl ? `${siteUrl}/#duvidas` : "#duvidas",
    mainEntity: data.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return JSON.parse(JSON.stringify({ "@context": "https://schema.org", "@graph": [website, legalService, person, faqPage] }));
}
