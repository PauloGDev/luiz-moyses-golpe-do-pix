# Memória do projeto — Moyses Advogados · Golpe do Pix

- **Template:** Template 1 (v1.2.0), React 18 + Vite + Tailwind. Arquitetura preservada.
- **Fonte dos dados:** `landing.data.json` (contatos, textos de todas as seções, FAQ, SEO, pendências). Componentes e JSON-LD leem desse arquivo.
- **Identidade visual:** marinho `#092436`, dourado `#DA9F64` (logo) e `#D1A06C` (ícones e filetes), prata `#C8CCD0`, branco. Títulos em Cormorant Garamond, olhos de seção em Montserrat Light espaçada, texto em Barlow (fonte do site atual). Extraída do logo e do rodapé de moysesadvogados.com.br.
- **Contraste:** dourado do logo não é usado como texto sobre fundo claro; nas seções claras o dourado de texto é `#8A5A28`.
- **Build:** `npm run build` = build do cliente + build SSR + `scripts/prerender.js` (injeta o HTML, gera robots e sitemap e apaga `dist-ssr`). Saída publicada: `dist/`.
- **Domínio:** `https://moysesadvogados.com.br/golpe-do-pix/` (subpasta do site principal), definido em `.env.production` (`VITE_SITE_URL`). O `base` do Vite sai desse valor. Ver `SEO.md`.
- **Entrega no WordPress:** plugin `moyses-lp-golpe-do-pix` (`wordpress/` + `scripts/wordpress-zip.js`), gerado com `npm run build:wordpress` em `entrega/`. Serve `dist/` em `/golpe-do-pix/` via PHP, sem o tema. A versão do plugin vem do `package.json`.
- **OAB:** a equipe decidiu publicar sem número de OAB (30/11/2026).
- **GTM:** contêiner `GTM-MT8CRWQS` no `<head>` do `index.html`. Botões de WhatsApp têm `data-cta="whatsapp"`.
- **Materiais originais do cliente:** `materiais-cliente/`. Versões otimizadas em `public/images/`.
- **Briefing:** o texto cita "Moisés Advogados" na seção 5; foi usado "Moyses Advogados", grafia do logo e do domínio.
- **Removido do template:** catálogo demonstrativo, seção de localização com mapa (não solicitado), estatísticas e serviços de exemplo, imagens do Unsplash, metadados "AVLegal".
