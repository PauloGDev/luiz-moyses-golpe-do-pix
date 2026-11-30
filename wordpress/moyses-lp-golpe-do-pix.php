<?php
/**
 * Plugin Name:       Moyses Advogados — LP Golpe do Pix
 * Description:       Publica a landing page "Golpe do Pix" da Moyses Advogados em /__LP_PATH__/, com HTML pré-renderizado, SEO e Google Tag Manager. Não usa o tema do site.
 * Version:           __VERSION__
 * Requires at least: 5.6
 * Requires PHP:      7.4
 * Author:            4Juris
 * Author URI:        https://somos4juris.com.br/
 * License:           GPL-2.0-or-later
 * Text Domain:       moyses-lp-golpe-do-pix
 *
 * Arquivo gerado por scripts/wordpress-zip.js a partir de wordpress/moyses-lp-golpe-do-pix.php.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'MOYSES_LP_SLUG', '__LP_PATH__' );
define( 'MOYSES_LP_VERSION', '__VERSION__' );
define( 'MOYSES_LP_DIR', __DIR__ . '/lp' );

/**
 * Tipos de arquivo que a landing page pode servir. Qualquer outra extensão é ignorada.
 */
function moyses_lp_mime_types() {
	return array(
		'html'  => 'text/html; charset=UTF-8',
		'css'   => 'text/css; charset=UTF-8',
		'js'    => 'text/javascript; charset=UTF-8',
		'json'  => 'application/json; charset=UTF-8',
		'xml'   => 'application/xml; charset=UTF-8',
		'txt'   => 'text/plain; charset=UTF-8',
		'webp'  => 'image/webp',
		'avif'  => 'image/avif',
		'png'   => 'image/png',
		'jpg'   => 'image/jpeg',
		'jpeg'  => 'image/jpeg',
		'svg'   => 'image/svg+xml',
		'ico'   => 'image/x-icon',
		'woff2' => 'font/woff2',
		'woff'  => 'font/woff',
	);
}

/**
 * Intercepta /golpe-do-pix e /golpe-do-pix/* antes do WordPress montar a página.
 * Arquivos inexistentes seguem para o WordPress, que responde com a 404 do site.
 */
function moyses_lp_handle_request() {
	if ( is_admin() || wp_doing_ajax() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
		return;
	}

	$method = isset( $_SERVER['REQUEST_METHOD'] ) ? strtoupper( sanitize_text_field( wp_unslash( $_SERVER['REQUEST_METHOD'] ) ) ) : 'GET';
	if ( 'GET' !== $method && 'HEAD' !== $method ) {
		return;
	}

	$uri   = isset( $_SERVER['REQUEST_URI'] ) ? wp_unslash( $_SERVER['REQUEST_URI'] ) : '';
	$path  = rawurldecode( (string) wp_parse_url( $uri, PHP_URL_PATH ) );
	$query = (string) wp_parse_url( $uri, PHP_URL_QUERY );
	$base  = '/' . MOYSES_LP_SLUG;

	// /golpe-do-pix → /golpe-do-pix/ (mantém parâmetros como utm_source).
	if ( $path === $base ) {
		$target = home_url( $base . '/' ) . ( '' !== $query ? '?' . $query : '' );
		wp_safe_redirect( $target, 301 );
		exit;
	}

	if ( 0 !== strpos( $path, $base . '/' ) ) {
		return;
	}

	$relative = substr( $path, strlen( $base ) + 1 );
	if ( false === $relative || '' === $relative ) {
		$relative = 'index.html';
	}

	// Bloqueia bytes nulos e caminhos de diretório.
	if ( false !== strpos( $relative, "\0" ) || '/' === substr( $relative, -1 ) ) {
		return;
	}

	$root = realpath( MOYSES_LP_DIR );
	$file = $root ? realpath( $root . DIRECTORY_SEPARATOR . $relative ) : false;

	// O arquivo precisa existir e estar dentro da pasta lp/ do plugin.
	if ( ! $root || ! $file || 0 !== strpos( $file, $root . DIRECTORY_SEPARATOR ) || ! is_file( $file ) || ! is_readable( $file ) ) {
		return;
	}

	$extension = strtolower( pathinfo( $file, PATHINFO_EXTENSION ) );
	$types     = moyses_lp_mime_types();
	if ( ! isset( $types[ $extension ] ) ) {
		return;
	}

	moyses_lp_send_file( $file, $types[ $extension ], $relative, 'HEAD' === $method );
}
add_action( 'init', 'moyses_lp_handle_request', 0 );

/**
 * Envia o arquivo com cabeçalhos de cache e suporte a 304.
 */
function moyses_lp_send_file( $file, $type, $relative, $head_only ) {
	$modified = (int) filemtime( $file );
	$size     = (int) filesize( $file );
	$etag     = '"' . md5( MOYSES_LP_VERSION . '|' . $relative . '|' . $modified . '|' . $size ) . '"';

	if ( 0 === strpos( $relative, 'assets/' ) ) {
		// Arquivos com hash no nome gerados pelo Vite: podem ficar em cache por um ano.
		$cache = 'public, max-age=31536000, immutable';
	} elseif ( 'index.html' === $relative ) {
		$cache = 'public, max-age=300, must-revalidate';
	} else {
		$cache = 'public, max-age=2592000';
	}

	while ( ob_get_level() > 0 ) {
		ob_end_clean();
	}

	status_header( 200 );
	header( 'Content-Type: ' . $type );
	header( 'Cache-Control: ' . $cache );
	header( 'ETag: ' . $etag );
	header( 'Last-Modified: ' . gmdate( 'D, d M Y H:i:s', $modified ) . ' GMT' );
	header( 'X-Content-Type-Options: nosniff' );
	header( 'Referrer-Policy: strict-origin-when-cross-origin' );

	$if_none_match = isset( $_SERVER['HTTP_IF_NONE_MATCH'] ) ? trim( wp_unslash( $_SERVER['HTTP_IF_NONE_MATCH'] ) ) : '';
	if ( '' !== $if_none_match && $if_none_match === $etag ) {
		status_header( 304 );
		exit;
	}

	header( 'Content-Length: ' . $size );
	if ( ! $head_only ) {
		readfile( $file ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_read_readfile
	}
	exit;
}

/**
 * Inclui o sitemap da landing page no robots.txt virtual do WordPress.
 * Se o site tiver um arquivo robots.txt físico na raiz, adicione a linha manualmente.
 */
function moyses_lp_robots_txt( $output, $public ) {
	if ( $public ) {
		$output = rtrim( $output ) . "\n\nSitemap: " . home_url( '/' . MOYSES_LP_SLUG . '/sitemap.xml' ) . "\n";
	}
	return $output;
}
add_filter( 'robots_txt', 'moyses_lp_robots_txt', 20, 2 );

/**
 * Inclui o sitemap da landing page no índice de sitemaps do Yoast SEO, quando o plugin estiver ativo.
 */
function moyses_lp_yoast_sitemap_index( $xml ) {
	$file    = MOYSES_LP_DIR . '/sitemap.xml';
	$lastmod = file_exists( $file ) ? gmdate( 'c', (int) filemtime( $file ) ) : gmdate( 'c' );
	return $xml . '<sitemap><loc>' . esc_url( home_url( '/' . MOYSES_LP_SLUG . '/sitemap.xml' ) ) . '</loc><lastmod>' . esc_html( $lastmod ) . '</lastmod></sitemap>' . "\n";
}
add_filter( 'wpseo_sitemap_index', 'moyses_lp_yoast_sitemap_index' );

/**
 * Link "Ver página" na lista de plugins.
 */
function moyses_lp_action_links( $links ) {
	$links[] = '<a href="' . esc_url( home_url( '/' . MOYSES_LP_SLUG . '/' ) ) . '" target="_blank" rel="noopener noreferrer">Ver página</a>';
	return $links;
}
add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), 'moyses_lp_action_links' );

/**
 * Aviso no painel quando já existe uma página ou post com o mesmo endereço, que ficaria oculto pelo plugin.
 */
function moyses_lp_admin_notice() {
	if ( ! current_user_can( 'activate_plugins' ) ) {
		return;
	}
	$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;
	if ( ! $screen || 'plugins' !== $screen->id ) {
		return;
	}
	$existing = get_page_by_path( MOYSES_LP_SLUG, OBJECT, array( 'page', 'post' ) );
	if ( $existing ) {
		printf(
			'<div class="notice notice-warning"><p>%s</p></div>',
			esc_html( sprintf( 'Já existe um conteúdo do WordPress com o endereço /%s/ ("%s"). Ele não será exibido enquanto o plugin da landing page estiver ativo.', MOYSES_LP_SLUG, get_the_title( $existing ) ) )
		);
	}
}
add_action( 'admin_notices', 'moyses_lp_admin_notice' );
