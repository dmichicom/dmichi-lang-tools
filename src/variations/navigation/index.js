import { registerBlockVariation } from '@wordpress/blocks';
import { addFilter } from '@wordpress/hooks';
import { __ } from '@wordpress/i18n';

const langToolsNavIcon = (
	<svg
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
		aria-hidden="true"
		focusable="false"
	>
		<g fill="currentColor">
			<path d="M21.71,19.79c-.28.31-.5.7-.66,1.16-.09.24-.18.36-.28.36-.06,0-.17-.02-.33-.07-1.92-.67-3.59-1.59-5-2.77-1.38,1.15-3.05,2.07-5,2.75-.21.05-.32.08-.33.08-.09,0-.18-.12-.27-.35-.14-.4-.35-.74-.63-1.04,2.16-.66,3.87-1.49,5.13-2.48-1.15-1.24-2.05-2.93-2.72-5.08h-.27l-1.78.03c-.07,0-.12,0-.13-.03-.01-.02-.02-.06-.02-.12v-1.14c0-.07,0-.12.03-.13.02-.01.06-.02.12-.02l1.78.03h3.22v-.67c0-.69-.04-1.23-.11-1.61.7.02,1.22.05,1.55.1.15,0,.23.05.23.15,0,.05-.03.15-.08.28-.05.1-.08.45-.08,1.05v.7h3.45l1.78-.03c.08,0,.13,0,.15.03.01.02.02.06.02.12v1.14c0,.07,0,.12-.03.13-.02.01-.07.02-.14.02l-1.78-.03h-.32c-.58,2.1-1.46,3.79-2.63,5.06,1.33,1.02,3.04,1.81,5.13,2.38ZM17.57,12.35h-4.42c.52,1.68,1.29,3.04,2.31,4.09.94-.98,1.64-2.34,2.11-4.09Z" />
			<polygon points="5.95 11.48 9.25 9.28 10.35 5.91 7.05 8.11 5.95 11.48" />
			<path d="M3.39,8.55c0-2.64,2.12-4.76,4.76-4.76,2.3,0,4.21,1.62,4.66,3.78.36-.1.74-.13,1.08-.2-.55-2.66-2.92-4.68-5.74-4.68-3.22,0-5.86,2.64-5.86,5.86s2.56,5.77,5.71,5.85v-1.11c-2.57-.08-4.61-2.16-4.61-4.75Z" />
		</g>
	</svg>
);

function addNavigationAttributes( settings, name ) {
	if ( name !== 'core/navigation' ) {
		return settings;
	}

	settings.attributes = {
		...settings.attributes,
		dmichiLangMenu: {
			type: 'boolean',
			default: false,
		},
	};

	return settings;
}

addFilter(
	'blocks.registerBlockType',
	'dmichi-lang-tools/navigation-attributes',
	addNavigationAttributes
);

registerBlockVariation( 'core/navigation', {
	name: 'dmichi-polylang-navigation',
	title: __( 'Polylang Navigation', 'dmichi-lang-tools' ),
	description: __(
		'Navigation that switches automatically by language.',
		'dmichi-lang-tools'
	),
	icon: langToolsNavIcon,
	attributes: {
		dmichiLangMenu: true,
	},
	isActive: ( blockAttributes ) =>
		blockAttributes.dmichiLangMenu === true && ! blockAttributes.ref,
	scope: [ 'inserter' ],
} );
