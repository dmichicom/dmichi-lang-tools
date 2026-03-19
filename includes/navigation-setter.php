<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action(
	'init',
	function () {

		register_meta(
			'post',
			'dmichi_lang_tools_navigation_setter_language',
			array(
				'object_subtype'    => 'wp_navigation',
				'type'              => 'string',
				'single'            => true,
				'show_in_rest'      => true,
				'sanitize_callback' => 'sanitize_text_field',
				'auth_callback'     => function () {
					return current_user_can( 'edit_posts' );
				},
			)
		);

		register_meta(
			'post',
			'dmichi_lang_tools_navigation_setter_translations',
			array(
				'object_subtype'    => 'wp_navigation',
				'type'              => 'object',
				'single'            => true,
				'show_in_rest'      => true,
				'sanitize_callback' => function ( $value ) {
					if ( ! is_array( $value ) ) {
						return array();
					}

					$clean = array();

					foreach ( $value as $lang => $id ) {
						$clean[ sanitize_text_field( $lang ) ] = $id ? intval( $id ) : '';
					}

					return $clean;
				},
				'auth_callback'     => function () {
					return current_user_can( 'edit_posts' );
				},
			)
		);
	}
);

add_action(
	'rest_after_insert_wp_navigation',
	function ( $post, $request ) {

		if ( ! function_exists( 'pll_set_post_language' ) ) {
			return;
		}

		// Aquí ya viene el meta desde el request
		$meta = $request->get_param( 'meta' );

		if ( ! isset( $meta['dmichi_lang_tools_navigation_setter_language'] ) ) {
			return;
		}

		$lang = sanitize_text_field( $meta['dmichi_lang_tools_navigation_setter_language'] );

		// Guardar meta (por si WP no lo hizo aún)
		update_post_meta( $post->ID, 'dmichi_lang_tools_navigation_setter_language', $lang );

		// Aplicar idioma en Polylang
		pll_set_post_language( $post->ID, $lang );

		if ( empty( $lang ) ) {
			if (
				function_exists( 'pll_get_post_translations' ) &&
				function_exists( 'pll_save_post_translations' )
			) {
				$translations = pll_get_post_translations( $post->ID );

				foreach ( $translations as $lang_code => $id ) {
					if ( $id === $post->ID ) {
						unset( $translations[ $lang_code ] );
					}
				}

				pll_save_post_translations( $translations );
			}
		}

		$translations_meta = $meta['dmichi_lang_tools_navigation_setter_translations'] ?? null;

		if (
			null !== $translations_meta &&
			function_exists( 'pll_save_post_translations' ) &&
			function_exists( 'pll_get_post_language' )
		) {

			$current_lang = pll_get_post_language( $post->ID );

			// Base: incluir el propio post
			$translations = array();

			if ( $current_lang ) {
				$translations[ $current_lang ] = $post->ID;
			}

			// Añadir traducciones seleccionadas
			if ( is_array( $translations_meta ) ) {
				foreach ( $translations_meta as $lang_code => $translated_id ) {

					if ( empty( $translated_id ) ) {
						continue;
					}

					$translations[ $lang_code ] = intval( $translated_id );
				}
			}

			// Guardar en Polylang
			pll_save_post_translations( $translations );
		}
	},
	10,
	2
);

add_filter(
	'rest_prepare_wp_navigation',
	function ( $response, $post ) {

		$data = $response->get_data();

		if ( ! isset( $data['meta'] ) ) {
			$data['meta'] = array();
		}

		$data['meta']['dmichi_lang_tools_navigation_setter_language'] = get_post_meta(
			$post->ID,
			'dmichi_lang_tools_navigation_setter_language',
			true
		) ?? '';

		// Traducciones REALES desde Polylang
		if ( function_exists( 'pll_get_post_translations' ) ) {

			$translations = pll_get_post_translations( $post->ID );

			// Quitamos el propio post del array
			foreach ( $translations as $lang => $id ) {
				if ( $id === $post->ID ) {
					unset( $translations[ $lang ] );
				}
			}

			$data['meta']['dmichi_lang_tools_navigation_setter_translations'] = $translations;

		} else {
			$data['meta']['dmichi_lang_tools_navigation_setter_translations'] = array();
		}

		$response->set_data( $data );

		return $response;
	},
	10,
	2
);

add_action(
	'save_post_wp_navigation',
	function ( $post_id ) {

		// Evitar autosaves y revisiones
		if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
			return;
		}
		if ( wp_is_post_revision( $post_id ) ) {
			return;
		}

		// Evitar ejecutar durante REST (ya lo manejas arriba)
		if ( defined( 'REST_REQUEST' ) && REST_REQUEST ) {
			return;
		}

		if ( ! function_exists( 'pll_get_post_language' ) ) {
			return;
		}

		// Obtener idioma real de Polylang
		$lang = pll_get_post_language( $post_id );

		// Obtener meta actual
		$current_meta = get_post_meta( $post_id, 'dmichi_lang_tools_navigation_setter_language', true );

		// Normalizar
		$lang = $lang ? $lang : '';

		// Solo actualizar si es diferente (evita loops y writes innecesarios)
		if ( $current_meta !== $lang ) {
			update_post_meta( $post_id, 'dmichi_lang_tools_navigation_setter_language', $lang );
		}
	},
	10,
	1
);
