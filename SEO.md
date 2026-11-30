# SEO — Moyses Advogados · Golpe do Pix

Landing page de página única para vítimas de golpe do Pix e fraudes bancárias em Belo Horizonte.

## Posicionamento de busca

- **Tema principal:** advogado para golpe do Pix em Belo Horizonte.
- **Termos secundários (usados no conteúdo real):** fraude bancária, banco negou devolução, restituição de valores, Mecanismo Especial de Devolução (MED), golpe da falsa central bancária, falso investimento, falso intermediário, falsa renda extra, falso empréstimo, Pix não reconhecido, Direito do Consumidor.
- **Público:** pessoas que perderam dinheiro em golpes e fraudes, inclusive após negativa do banco.
- **Localização:** escritório na Av. Miguel Perrela, 140, Sala 4, Castelo, Belo Horizonte/MG. O briefing não informa atendimento on-line ou nacional; o conteúdo cita apenas "Belo Horizonte e região".

Distribuição: title, meta description, H1 ("Caiu em um golpe do Pix e perdeu dinheiro?"), H2 de cada seção, cards de golpes, lista de restituição, passos, FAQ e rodapé. Sem `meta keywords` e sem repetição artificial.

## Domínio

**URL pública: `https://moysesadvogados.com.br/golpe-do-pix/`**, uma subpasta do site principal do escritório.

O valor fica em **uma única variável**, `VITE_SITE_URL`, no arquivo `.env.production` (`https://moysesadvogados.com.br/golpe-do-pix`, sem barra no final). Ela alimenta:

- o `base` do Vite (`/golpe-do-pix/`), para que CSS, JS, imagens e favicon carreguem dentro da subpasta;
- canonical e `og:url` (`https://moysesadvogados.com.br/golpe-do-pix/`, com barra, que é o endereço servido pela pasta);
- `og:image`, `twitter:image` e as URLs do JSON-LD;
- o `sitemap.xml` publicado em `/golpe-do-pix/sitemap.xml`.

`localhost` é recusado pelo build.

### Publicação no WordPress (plugin)

`npm run build:wordpress` gera `entrega/moyses-lp-golpe-do-pix.zip`, um plugin WordPress com a página pronta.

1. No painel do site: Plugins > Adicionar novo > Enviar plugin > escolher o ZIP > Ativar.
2. Abrir `https://moysesadvogados.com.br/golpe-do-pix/`.
3. Limpar o cache do site ou da CDN, se houver.

O que o plugin faz:

- Serve o `index.html` pré-renderizado, o CSS, o JS e as imagens em `/golpe-do-pix/`, sem passar pelo tema. Os metadados, o JSON-LD e o GTM vão como estão no build.
- Redireciona `/golpe-do-pix` para `/golpe-do-pix/` com 301, mantendo parâmetros como `utm_source`.
- Arquivos inexistentes em `/golpe-do-pix/` recebem a 404 do próprio site.
- Cache: arquivos em `assets/` (com hash) por 1 ano; imagens por 30 dias; HTML por 5 minutos.
- Adiciona `Sitemap: https://moysesadvogados.com.br/golpe-do-pix/sitemap.xml` ao robots.txt virtual do WordPress e, se o Yoast SEO estiver ativo, ao índice de sitemaps do Yoast. Se existir um robots.txt físico na raiz do servidor, a linha precisa ser adicionada à mão.
- Mostra um aviso na tela de plugins se já existir uma página ou post com o endereço `golpe-do-pix`.

Para atualizar a página: alterar o projeto, rodar `npm run build:wordpress` e enviar o novo ZIP substituindo o plugin.

### Publicação sem WordPress

Envie o **conteúdo** de `dist/` para a pasta `golpe-do-pix/` da hospedagem. Nesse caso, adicione a linha `Sitemap` ao robots.txt da raiz e confira se o servidor redireciona `/golpe-do-pix` para `/golpe-do-pix/` com 301.

## Google Tag Manager

O código do contêiner `GTM-MT8CRWQS` está no início do `<head>` do `index.html`, como enviado pela equipe. Todos os botões de WhatsApp têm o atributo `data-cta="whatsapp"`, que pode ser usado como gatilho de clique no GTM.

## O que foi implementado

- **HTML rastreável:** o build pré-renderiza a página (`src/entry-server.jsx` + `scripts/prerender.js`). O `dist/index.html` traz todo o conteúdo sem executar JavaScript; o React hidrata em seguida (`hydrateRoot`).
- **Metadados:** `lang="pt-BR"`, title, description (146 caracteres), title (63 caracteres), robots e googlebot com `max-image-preview:large`, author, theme-color, favicon (ico, png, apple-touch-icon).
- **Compartilhamento:** Open Graph e Twitter Card com imagem 1200 × 630 (`public/images/og-moyses-golpe-pix.jpg`), dimensões, tipo e texto alternativo.
- **Dados estruturados (JSON-LD):** `WebSite`, `LegalService` (endereço, telefone, e-mail, área atendida), `Person` (Dr. Luiz Moyses; a OAB entra automaticamente quando preenchida) e `FAQPage` com as mesmas 6 perguntas visíveis. Tudo gerado de `landing.data.json` em `scripts/seo.js`.
- **Semântica:** um H1, H2 por seção, H3 em cards, passos e perguntas; `header`, `nav`, `main`, `section`, `figure`, `address`, `footer`; link "Pular para o conteúdo"; âncoras com `scroll-margin`.
- **Imagens:** WebP otimizadas (12–51 KB), com largura e altura declaradas; a imagem da primeira dobra é um `<img>` com `fetchpriority="high"` e preload; as demais com `loading="lazy"`.
- **Fontes:** Google Fonts com preconnect, uma única folha (Cormorant Garamond, Barlow, Montserrat). O `@import` de Inter do template foi removido.
- **Rastreamento:** `sitemap.xml` só com a URL canônica, em `/golpe-do-pix/sitemap.xml`. Robots e 404 ficam com o site principal (ver "Publicação em subpasta").
- **OAB:** por decisão da equipe, a página é publicada sem número de OAB. O campo `professional.oab` segue vazio; se for preenchido no futuro, aparece no rodapé, na legenda da foto e no JSON-LD.

## Pendências

1. Conferir, depois de ativar o plugin, se `https://moysesadvogados.com.br/robots.txt` mostra a linha `Sitemap` da landing page (se o site tiver robots.txt físico, incluí-la à mão).
2. Texto da Política de Privacidade citada no briefing (o link não foi criado para não apontar para uma página vazia).
3. Confirmar a autorização de uso das quatro fotos de apoio (banco de imagens).
4. Aprovação final do conteúdo pelo cliente.

## Checklist depois da publicação

- [ ] Rodar `npm run build:wordpress`, enviar o ZIP pelo painel do WordPress e ativar o plugin.
- [ ] Abrir `https://moysesadvogados.com.br/golpe-do-pix/`, `/golpe-do-pix/sitemap.xml` e `/golpe-do-pix/images/og-moyses-golpe-pix.jpg`.
- [ ] Confirmar no Google Tag Assistant que o contêiner GTM-MT8CRWQS carrega.
- [ ] Verificar o domínio no Google Search Console e enviar o sitemap.
- [ ] Testar os dados estruturados no Teste de Pesquisa Aprimorada e no validador do Schema.org.
- [ ] Testar a prévia de compartilhamento (WhatsApp e Facebook Sharing Debugger).
- [ ] Manter o Perfil da Empresa no Google com o mesmo nome, endereço, telefone e domínio.
- [ ] Testar todos os botões de WhatsApp no celular.
