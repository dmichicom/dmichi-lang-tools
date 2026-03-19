import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody, SelectControl, ToggleControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { useEffect } from '@wordpress/element';

const Edit = ( { attributes, setAttributes } ) => {
	const { languages: langs = [], pluginUrl } = window.DMICHI?.langTools || {};

	useEffect( () => {
		const fixes = {};

		if ( attributes.useDropdown ) {
			if ( ! attributes.showNames ) {
				fixes.showNames = true;
			}
			if ( attributes.hideCurrent ) {
				fixes.hideCurrent = false;
			}
		}

		if ( ! attributes.showNames && ! attributes.showFlags ) {
			fixes.showNames = true;
		}

		if ( attributes.flagType === 'png' && attributes.flagSize !== 'sm' ) {
			fixes.flagSize = 'sm';
		}

		if ( Object.keys( fixes ).length > 0 ) {
			setAttributes( fixes );
		}
	}, [
		attributes.useDropdown,
		attributes.showNames,
		attributes.showFlags,
		attributes.hideCurrent,
		attributes.flagType,
		attributes.flagSize,
		setAttributes,
	] );

	let justifyContent = 'flex-start';

	if ( attributes.alignment === 'center' ) {
		justifyContent = 'center';
	} else if ( attributes.alignment === 'end' ) {
		justifyContent = 'flex-end';
	}

	const rootStyle = {
		display: 'flex',
		justifyContent,
	};
	const flagStyle = {
		width: `var(--wp--custom--dmichi-lang-tools-flags--size--${ attributes.flagSize }, 24px)`,
		height: 'auto',
	};
	const listStyle = {
		display: 'flex',
		gap: `var(--wp--custom--dmichi-lang-tools-flags--spacing--${ attributes.spacing }, 0.5rem)`,
		flexDirection: attributes.direction === 'vertical' ? 'column' : 'row',
		alignItems:
			attributes.direction === 'vertical' ? 'flex-start' : undefined,
		justifyContent,
	};
	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __(
						'Language Selector Options',
						'dmichi-lang-tools'
					) }
				>
					<ToggleControl
						label={ __( 'Use dropdown', 'dmichi-lang-tools' ) }
						checked={ attributes.useDropdown }
						onChange={ ( value ) => {
							setAttributes( {
								useDropdown: value,
								hideCurrent: false,
								showNames: true,
							} );
						} }
						__nextHasNoMarginBottom
					/>
					{ ! attributes.useDropdown && (
						<ToggleControl
							label={ __( 'Show flags', 'dmichi-lang-tools' ) }
							checked={ attributes.showFlags }
							onChange={ ( value ) => {
								setAttributes( { showFlags: value } );
								if (
									value === false &&
									attributes.showNames === false
								) {
									setAttributes( { showNames: true } );
								}
							} }
							__nextHasNoMarginBottom
						/>
					) }
					{ ! attributes.useDropdown && (
						<ToggleControl
							label={ __( 'Show names', 'dmichi-lang-tools' ) }
							checked={ attributes.showNames }
							onChange={ ( value ) => {
								setAttributes( { showNames: value } );
								if (
									value === false &&
									attributes.showFlags === false
								) {
									setAttributes( { showFlags: true } );
								}
							} }
							__nextHasNoMarginBottom
						/>
					) }
					{ ! attributes.useDropdown && (
						<ToggleControl
							label={ __(
								'Hide current language',
								'dmichi-lang-tools'
							) }
							checked={ attributes.hideCurrent }
							onChange={ ( value ) =>
								setAttributes( { hideCurrent: value } )
							}
							__nextHasNoMarginBottom
						/>
					) }
					{ attributes.showNames && (
						<ToggleControl
							label={ __(
								'Use full names',
								'dmichi-lang-tools'
							) }
							checked={ attributes.useFullNames }
							onChange={ ( value ) =>
								setAttributes( { useFullNames: value } )
							}
							__nextHasNoMarginBottom
						/>
					) }
					{ ! attributes.useDropdown && (
						<SelectControl
							label={ __( 'Flag type', 'dmichi-lang-tools' ) }
							value={ attributes.flagType }
							options={ [
								{
									label: __(
										'PNG (Polylang)',
										'dmichi-lang-tools'
									),
									value: 'png',
								},
								{
									label: __(
										'SVG Inline',
										'dmichi-lang-tools'
									),
									value: 'inline',
								},
								{
									label: __(
										'SVG as IMG',
										'dmichi-lang-tools'
									),
									value: 'img',
								},
							] }
							onChange={ ( value ) => {
								setAttributes( { flagType: value } );

								// Si selecciona PNG, reseteamos el tamaño a pequeño ("sm")
								if ( value === 'png' ) {
									setAttributes( { flagSize: 'sm' } );
								}
							} }
							__next40pxDefaultSize
							__nextHasNoMarginBottom
						/>
					) }
					{ ! attributes.useDropdown &&
						attributes.flagType !== 'png' && (
							<SelectControl
								label={ __( 'Flag size', 'dmichi-lang-tools' ) }
								value={ attributes.flagSize }
								options={ [
									{
										label: __(
											'Small',
											'dmichi-lang-tools'
										),
										value: 'sm',
									},
									{
										label: __(
											'Medium',
											'dmichi-lang-tools'
										),
										value: 'md',
									},
									{
										label: __(
											'Large',
											'dmichi-lang-tools'
										),
										value: 'lg',
									},
									{
										label: __(
											'Extra large',
											'dmichi-lang-tools'
										),
										value: 'xl',
									},
								] }
								onChange={ ( value ) =>
									setAttributes( { flagSize: value } )
								}
								__next40pxDefaultSize
								__nextHasNoMarginBottom
							/>
						) }
					{ ! attributes.useDropdown && (
						<SelectControl
							label={ __( 'Spacing', 'dmichi-lang-tools' ) }
							value={ attributes.spacing }
							options={ [
								{
									label: __( 'Small', 'dmichi-lang-tools' ),
									value: 'sm',
								},
								{
									label: __( 'Medium', 'dmichi-lang-tools' ),
									value: 'md',
								},
								{
									label: __( 'Large', 'dmichi-lang-tools' ),
									value: 'lg',
								},
							] }
							onChange={ ( value ) =>
								setAttributes( { spacing: value } )
							}
							__next40pxDefaultSize
							__nextHasNoMarginBottom
						/>
					) }
					<SelectControl
						label={ __( 'Direction', 'dmichi-lang-tools' ) }
						value={ attributes.direction }
						options={ [
							{
								label: __( 'Horizontal', 'dmichi-lang-tools' ),
								value: 'horizontal',
							},
							{
								label: __( 'Vertical', 'dmichi-lang-tools' ),
								value: 'vertical',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { direction: value } )
						}
						__next40pxDefaultSize
						__nextHasNoMarginBottom
					/>
					<SelectControl
						label={ __( 'Alignment', 'dmichi-lang-tools' ) }
						value={ attributes.alignment }
						options={ [
							{
								label: __( 'Start', 'dmichi-lang-tools' ),
								value: 'start',
							},
							{
								label: __( 'Center', 'dmichi-lang-tools' ),
								value: 'center',
							},
							{
								label: __( 'End', 'dmichi-lang-tools' ),
								value: 'end',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { alignment: value } )
						}
						__next40pxDefaultSize
						__nextHasNoMarginBottom
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps( { style: rootStyle } ) }>
				{ langs.length === 0 && (
					<p>{ __( 'No languages found.', 'dmichi-lang-tools' ) }</p>
				) }
				{ langs.length > 0 &&
					( attributes.useDropdown ? (
						<select
							defaultValue={
								langs.find( ( l ) => l.is_default )?.home_url
							}
						>
							{ langs.map( ( lang ) => {
								const label = attributes.useFullNames
									? lang.name
									: lang.slug;
								return (
									<option
										key={ lang.slug }
										value={ lang.home_url }
									>
										{ label }
									</option>
								);
							} ) }
						</select>
					) : (
						<ul style={ listStyle }>
							{ langs.map( ( lang ) => {
								if (
									attributes.hideCurrent &&
									lang.is_default
								) {
									return null;
								}
								const label = attributes.useFullNames
									? lang.name
									: lang.slug;
								return (
									<li
										key={ lang.slug }
										className={
											lang.is_default
												? 'dmichi-lang-tools-is-current'
												: undefined
										}
									>
										<span>
											{ attributes.showFlags &&
												attributes.flagType ===
													'png' && (
													<img
														src={ lang.flag_url }
														alt={ lang.name }
														style={ flagStyle }
													/>
												) }
											{ attributes.showFlags &&
												( attributes.flagType ===
													'inline' ||
													attributes.flagType ===
														'img' ) && (
													<img
														src={ `${
															pluginUrl || ''
														}assets/flags/4x3/${
															lang.flag_code
														}.svg` }
														alt={ lang.name }
														style={ flagStyle }
													/>
												) }
											{ attributes.showNames && (
												<strong>{ label }</strong>
											) }
										</span>
									</li>
								);
							} ) }
						</ul>
					) ) }
			</div>
		</>
	);
};

export default Edit;
