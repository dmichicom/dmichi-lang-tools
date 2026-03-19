import { addFilter } from '@wordpress/hooks';
import { InspectorControls } from '@wordpress/block-editor';
import { PanelBody, SelectControl } from '@wordpress/components';
import { useSelect, useDispatch } from '@wordpress/data';
import { useMemo } from '@wordpress/element';
import { __ } from '@wordpress/i18n';

const { languages = [] } = window.DMICHI?.langTools || {};

function dmichiLangToolsNavigationSetterAddInspector( BlockEdit ) {
	return ( props ) => {
		if ( props.name !== 'core/navigation' ) {
			return <BlockEdit { ...props } />;
		}

		const meta = useSelect(
			( select ) =>
				select( 'core/editor' ).getEditedPostAttribute( 'meta' ) || {}
		);
		const lang = meta.dmichi_lang_tools_navigation_setter_language ?? '';
		const translations =
			meta.dmichi_lang_tools_navigation_setter_translations ?? {};

		const postId = useSelect( ( select ) =>
			select( 'core/editor' ).getCurrentPostId()
		);

		const navPosts = useSelect(
			( select ) =>
				select( 'core' ).getEntityRecords(
					'postType',
					'wp_navigation',
					{
						per_page: -1,
					}
				),
			[]
		);

		const dynamicNavs = useMemo( () => {
			if ( ! navPosts ) {
				return [];
			}

			return navPosts.map( ( post ) => ( {
				id: post.id,
				title: post.title?.rendered || '(no title)',
				lang:
					post.meta?.dmichi_lang_tools_navigation_setter_language ||
					'',
				translations:
					post.meta
						?.dmichi_lang_tools_navigation_setter_translations ||
					{},
			} ) );
		}, [ navPosts ] );

		const currentMenu = dynamicNavs.find( ( m ) => m.id === postId );
		if ( ! currentMenu ) {
			return <BlockEdit { ...props } />;
		}

		const currentGroup = {
			...( currentMenu.translations || {} ),
		};

		const isNavSelectable = ( nav, targetLang ) => {
			// Debe ser del idioma correcto
			if ( nav.lang !== targetLang ) {
				return false;
			}

			// No puede ser el mismo
			if ( nav.id === postId ) {
				return false;
			}

			const navTranslations = nav.translations || {};

			// Si no tiene traducciones → OK
			if ( Object.keys( navTranslations ).length === 0 ) {
				return true;
			}

			// Verificar si pertenece al mismo grupo
			for ( const langCode in navTranslations ) {
				if (
					currentGroup[ langCode ] &&
					currentGroup[ langCode ] !== navTranslations[ langCode ]
				) {
					return false; // pertenece a otro grupo
				}
			}

			return true;
		};

		if ( lang ) {
			currentGroup[ lang ] = postId;
		}

		const { editPost } = useDispatch( 'core/editor' );

		// Idioma principal
		const langOptions = [
			{ label: __( 'Select…', 'dmichi-lang-tools' ), value: '' },
			...( languages || [] ).map( ( language ) => ( {
				label: language.label,
				value: language.slug,
			} ) ),
		];

		// 🔥 Filtrar navs por idioma
		const getNavOptionsByLang = ( langSlug ) => {
			return [
				{ label: __( 'Select…', 'dmichi-lang-tools' ), value: '' },
				...( dynamicNavs || [] )
					.filter( ( nav ) => isNavSelectable( nav, langSlug ) )
					.map( ( nav ) => ( {
						label: nav.title,
						value: nav.id,
					} ) ),
			];
		};

		return (
			<>
				<BlockEdit { ...props } />
				<InspectorControls>
					<PanelBody
						title={ __( 'Languages', 'dmichi-lang-tools' ) }
						initialOpen
					>
						<SelectControl
							label={ __( 'Language', 'dmichi-lang-tools' ) }
							value={ lang }
							options={ langOptions }
							onChange={ ( value ) => {
								editPost( {
									meta: {
										...meta,
										dmichi_lang_tools_navigation_setter_language:
											value,
									},
								} );
							} }
							__next40pxDefaultSize
							__nextHasNoMarginBottom
						/>
					</PanelBody>
					{ lang && (
						<PanelBody
							title={ __( 'Translations', 'dmichi-lang-tools' ) }
							initialOpen
						>
							{ ( languages || [] )
								.filter(
									( language ) => language.slug !== lang
								)
								.map( ( language ) => {
									const value =
										translations[ language.slug ] ?? '';

									return (
										<SelectControl
											key={ language.slug }
											label={ language.label }
											value={ value }
											options={ getNavOptionsByLang(
												language.slug
											) }
											onChange={ ( selected ) => {
												const newTranslations = {
													...translations,
													[ language.slug ]: selected,
												};

												editPost( {
													meta: {
														...meta,
														dmichi_lang_tools_navigation_setter_translations:
															newTranslations,
													},
												} );
											} }
										/>
									);
								} ) }
						</PanelBody>
					) }
				</InspectorControls>
			</>
		);
	};
}

addFilter(
	'editor.BlockEdit',
	'dmichi/lang-tools/navigation-setter/add-inspector',
	dmichiLangToolsNavigationSetterAddInspector
);
