<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function dmichi_lang_tools_navigation_render( $block_content, $block ) {

	// Solo actuar si es tu navegación especial
	if ( empty( $block['attrs']['dmichiLangMenu'] ) ) {
		return $block_content;
	}

	// Polylang no activo
	if ( ! function_exists( 'pll_current_language' ) ) {
		return $block_content;
	}

	// El bloque debe tener un menú asignado
	if ( empty( $block['attrs']['ref'] ) ) {
		return $block_content;
	}

	$menu_id      = $block['attrs']['ref'];
	$current_lang = pll_current_language();

	// Obtener traducción del menú
	if ( function_exists( 'pll_get_post' ) ) {

		$translated_menu = pll_get_post( $menu_id, $current_lang );

		if ( $translated_menu && $translated_menu !== $menu_id ) {

			$block['attrs']['ref'] = $translated_menu;

			// evitar recursión
			remove_filter(
				'render_block_core/navigation',
				'dmichi_lang_tools_navigation_render',
				10
			);

			$output = render_block( $block );

			add_filter(
				'render_block_core/navigation',
				'dmichi_lang_tools_navigation_render',
				10,
				2
			);

			return $output;
		}
	}

	return $block_content;
}

add_filter( 'render_block_core/navigation', 'dmichi_lang_tools_navigation_render', 10, 2 );
