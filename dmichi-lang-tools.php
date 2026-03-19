<?php
/**
 * Plugin Name: D'Michi Lang Tools
 * Description: Language tools for Polylang compatible with FSE. Includes alternative flags, menu language setter, and menu switching by language. Requires Polylang.
 * Author: D'Michi
 * Author URI: https://www.dmichi.com/
 * Version: 1.0.0
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Requires at least: 6.2
 * Requires PHP: 7.4
 * Text Domain: dmichi-lang-tools
 * Domain Path: /languages
 *
 * @package DMichi_Lang_Tools
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action(
	'after_plugin_row_' . plugin_basename( __FILE__ ),
	function () {

		include_once ABSPATH . 'wp-admin/includes/plugin.php';

		if ( is_plugin_active( 'polylang/polylang.php' ) ) {
			return;
		}

		echo '<tr class="plugin-update-tr active"><td colspan="4" class="plugin-update colspanchange">';
		echo '<div class="update-message notice inline notice-warning notice-alt">';
		echo '<p><strong>'
		. esc_html__( 'DMICHI Language Tools:', 'dmichi-lang-tools' )
		. '</strong> '
		. esc_html__( 'This plugin requires', 'dmichi-lang-tools' )
		. ' <a href="https://es.wordpress.org/plugins/polylang/" target="_blank" rel="noopener noreferrer">'
		. esc_html__( 'Polylang', 'dmichi-lang-tools' )
		. '</a></p>';
		echo '</div></td></tr>';
	},
	10
);

require_once plugin_dir_path( __FILE__ ) . 'includes/flags.php';
require_once plugin_dir_path( __FILE__ ) . 'includes/navigation-setter.php';
require_once plugin_dir_path( __FILE__ ) . 'includes/navigation.php';

function dmichi_lang_tools_get_languages() {
	$languages = array();

	if ( ! function_exists( 'pll_the_languages' ) ) {
		return $languages;
	}

	$raw_langs = pll_the_languages( array( 'raw' => 1 ) );
	if ( ! is_array( $raw_langs ) ) {
		return $languages;
	}

	foreach ( $raw_langs as $slug => $data ) {
		$locale = $data['locale'] ?? $slug;

		$languages[] = array(
			'slug'       => $slug,
			'name'       => strtoupper( $slug ),          // abreviatura tipo ES, EN
			'label'      => $data['name'],               // nombre completo tipo Español, English
			'home_url'   => $data['home_url'] ?? home_url(),
			'is_default' => $data['is_default'] ?? false,
			'flag_url'   => $data['flag_url'] ?? '',
			'flag_code'  => dmichi_lang_tools_flags_get_name( $locale ),
		);
	}

	return $languages;
}

function dmichi_lang_tools_enqueue_editor_assets() {

	$asset_file            = include plugin_dir_path( __FILE__ ) . 'build/index.asset.php';
	$asset_file['version'] = time();

	wp_enqueue_script(
		'dmichi-lang-tools-editor-scripts',
		plugin_dir_url( __FILE__ ) . 'build/index.js',
		$asset_file['dependencies'],
		$asset_file['version'],
		true
	);

	$data = array(
		'pluginUrl' => plugin_dir_url( __FILE__ ),
	);

	$data['languages'] = dmichi_lang_tools_get_languages();

	wp_add_inline_script(
		'dmichi-lang-tools-editor-scripts',
		'window.DMICHI = window.DMICHI || {}; window.DMICHI.langTools = ' . wp_json_encode( $data ) . ';',
		'before'
	);

	wp_set_script_translations(
		'dmichi-lang-tools-editor-scripts',
		'dmichi-lang-tools',
		plugin_dir_path( __FILE__ ) . 'languages'
	);
}

add_action( 'enqueue_block_editor_assets', 'dmichi_lang_tools_enqueue_editor_assets' );

function dmichi_lang_tools_register() {
	register_block_type( __DIR__ . '/build/blocks/flags' );
}

add_action( 'init', 'dmichi_lang_tools_register' );
