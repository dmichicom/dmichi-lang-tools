module.exports = {
	extends: [ 'plugin:@wordpress/eslint-plugin/recommended' ],
	settings: {
		'import/resolver': {
			node: {
				extensions: [ '.js', '.jsx' ],
			},
		},
		'import/core-modules': [ '@wordpress/element' ],
	},
	globals: {
		ajaxurl: 'readonly',
	},
	rules: {
		'import/no-unresolved': 'off',
	},
};
