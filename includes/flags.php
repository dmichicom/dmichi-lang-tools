<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function dmichi_lang_tools_flags_get_name( $locale ) {
	if ( strpos( $locale, '-' ) !== false ) {
		list( $_, $country ) = explode( '-', $locale, 2 );
		return strtolower( $country );
	}
	return strtolower( $locale );
}

function dmichi_lang_tools_flags_get_svg_url( $locale ) {
	$name = dmichi_lang_tools_flags_get_name( $locale );
	$url  = plugins_url( 'assets/flags/4x3/' . strtolower( $name ) . '.svg', dirname( __DIR__ ) );
	return $url;
}

function dmichi_lang_tools_flags_get_svg_file( $locale, $attrs = array() ) {
	$name = dmichi_lang_tools_flags_get_name( $locale );
	$file = plugin_dir_path( __FILE__ ) . '../assets/flags/4x3/' . strtolower( $name ) . '.svg';

	if ( ! file_exists( $file ) ) {
		return '';
	}

	$svg = file_get_contents( $file ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
	if ( ! $svg ) {
		return '';
	}

	// Convertir atributos a string
	$attr_string = '';
	foreach ( $attrs as $key => $value ) {
		$attr_string .= ' ' . esc_attr( $key ) . '="' . esc_attr( $value ) . '"';
	}

	// Inyectar atributos en <svg>
	$svg = preg_replace(
		'/<svg\b/',
		'<svg' . $attr_string,
		$svg,
		1
	);

	return $svg;
}
