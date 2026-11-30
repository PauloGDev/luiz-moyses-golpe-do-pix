=== Moyses Advogados — LP Golpe do Pix ===
Contributors: 4juris
Requires at least: 5.6
Requires PHP: 7.4
Stable tag: __VERSION__
License: GPLv2 or later

Publica a landing page "Golpe do Pix" da Moyses Advogados em __SITE_URL__/.

== Description ==

O plugin entrega a landing page pronta (HTML pré-renderizado, CSS, JavaScript e imagens) no endereço /__LP_PATH__/ do site, sem passar pelo tema. Título, descrição, canonical, Open Graph, dados estruturados e o Google Tag Manager já estão no HTML da página.

* /__LP_PATH__ redireciona (301) para /__LP_PATH__/.
* Arquivos inexistentes dentro de /__LP_PATH__/ recebem a página 404 do próprio site.
* O sitemap da página (/__LP_PATH__/sitemap.xml) é incluído no robots.txt virtual do WordPress e, se o Yoast SEO estiver ativo, no índice de sitemaps do Yoast.

== Installation ==

1. No painel, acesse Plugins > Adicionar novo > Enviar plugin.
2. Envie o arquivo ZIP e clique em Ativar.
3. Abra __SITE_URL__/ para conferir.
4. Se o site usar plugin de cache ou CDN, limpe o cache depois de ativar ou atualizar.

Para atualizar a página, gere um novo ZIP no projeto (npm run build:wordpress) e envie-o pelo mesmo caminho, escolhendo substituir a versão atual.

== Frequently Asked Questions ==

= O robots.txt não mostra a linha Sitemap =

Isso acontece quando existe um arquivo robots.txt físico na raiz do servidor. Adicione manualmente: Sitemap: __SITE_URL__/sitemap.xml

= Já existe uma página com o endereço /__LP_PATH__/ =

O plugin tem prioridade e mostra um aviso na tela de plugins. Despublique ou renomeie a página antiga.

== Changelog ==

= __VERSION__ =
* Primeira versão da landing page.
