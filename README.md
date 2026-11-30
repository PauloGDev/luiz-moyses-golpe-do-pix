# Moyses Advogados — Landing Page Golpe do Pix

Landing page de página única do Dr. Luiz Moyses / Moyses Advogados (Belo Horizonte) para vítimas de golpe do Pix e fraudes bancárias. Construída sobre o Template 1 (React + Vite).

## Fonte de dados

Edite `landing.data.json`. Contatos, textos de todas as seções, FAQ, SEO e pendências vêm desse arquivo. O JSON-LD também é gerado a partir dele, então o conteúdo visível e os dados estruturados ficam iguais.

## Domínio

A página é publicada em `https://moysesadvogados.com.br/golpe-do-pix/`, valor definido em `.env.production` (`VITE_SITE_URL`). O build usa `/golpe-do-pix/` como base dos arquivos; envie o conteúdo de `dist/` para essa pasta. Detalhes em `SEO.md`.

## Executar

```bash
npm install
npm run dev
```

Antes de publicar:

```bash
npm run lint
npm run build
npm run preview
```

O build pré-renderiza a página: a pasta publicada é `dist/`, com `index.html` completo, `sitemap.xml`, favicon e imagens. O `npm run preview` serve em `http://localhost:4173/golpe-do-pix/`.

## Plugin WordPress

```bash
npm run build:wordpress
```

Gera `entrega/moyses-lp-golpe-do-pix.zip`. No WordPress: Plugins > Adicionar novo > Enviar plugin > Ativar. A página passa a responder em `/golpe-do-pix/`. O código do plugin fica em `wordpress/` e o empacotamento em `scripts/wordpress-zip.js`. Detalhes em `SEO.md`.

## Documentação

- `SEO.md`: posicionamento, o que foi implementado, pendências e checklist pós-publicação.
- `MEMORIA.md`: decisões do projeto e identidade visual.
# luiz-moyses-golpe-do-pix
