<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// phpcs:disable WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedVariableFound
// phpcs:disable WordPress.Security.EscapeOutput.OutputNotEscaped

$show_names    = $attributes['showNames'] ?? true;
$show_flags    = $attributes['showFlags'] ?? true;
$hide_current  = $attributes['hideCurrent'] ?? false;
$use_dropdown  = $attributes['useDropdown'] ?? false;
$use_fullnames = $attributes['useFullNames'] ?? false;
$flag_type     = $attributes['flagType'] ?? 'png';
$flag_size     = $attributes['flagSize'] ?? 'sm';
$spacing       = $attributes['spacing'] ?? 'md';
$direction     = $attributes['direction'] ?? 'horizontal';
$alignment     = $attributes['alignment'] ?? 'start';

$spacing_map = array(
	'sm' => '0.25rem',
	'md' => '0.75rem',
	'lg' => '1.25rem',
);

$size_map = array(
	'sm' => '16px',
	'md' => '24px',
	'lg' => '32px',
	'xl' => '48px',
);

$spacing_fallback = $spacing_map[ $spacing ] ?? '0.75rem';
$size_fallback    = $size_map[ $flag_size ] ?? '24px';

$langs = pll_the_languages(
	array(
		'raw'           => 1,
		'dropdown'      => 0,
		'hide_current'  => $hide_current ? 1 : 0,
		'hide_if_empty' => 1,
	)
);

if ( empty( $langs ) ) {
	return;
}

$root_style = '';
$style_list = sprintf(
	'gap:var(--wp--custom--dmichi-lang-tools-flags--spacing--%s,%s);',
	esc_attr( $spacing ),
	esc_attr( $spacing_fallback )
);

switch ( $direction ) :
	case 'vertical':
		$style_list .= 'flex-direction:column;align-items:flex-start;';
		break;
	case 'horizontal':
		$style_list .= 'flex-direction: row;';
		break;
endswitch;

switch ( $alignment ) :
	case 'start':
		$style_list .= 'justify-content:flex-start;';
		$root_style .= 'justify-content:flex-start;';
		break;
	case 'center':
		$style_list .= 'justify-content:center;';
		$root_style .= 'justify-content:center;';
		break;
	case 'end':
		$style_list .= 'justify-content:flex-end;';
		$root_style .= 'justify-content:flex-end;';
		break;
endswitch;

$size_style = sprintf(
	'width: var(--wp--custom--dmichi-lang-tools-flags--size--%s,%s);',
	esc_attr( $flag_size ),
	esc_attr( $size_fallback )
);
?>
<div 
	<?php
		echo get_block_wrapper_attributes( array( 'style' => $root_style ) );
	?>
	>
	<?php
	if ( $use_dropdown ) {
		?>
		<select onchange="location.href=this.value">
			<?php foreach ( $langs as $lang ) : ?>
				<option value="<?php echo esc_url( $lang['url'] ); ?>"
					<?php selected( $lang['current_lang'], 1 ); ?>>
					<?php echo esc_html( $use_fullnames ? $lang['name'] : $lang['slug'] ); ?>
				</option>
			<?php endforeach; ?>
		</select>
		<?php
	} else {
		?>
		<ul style="<?php echo esc_attr( $style_list ); ?>">
			<?php
			foreach ( $langs as $lang ) :
				$is_current = ! empty( $lang['current_lang'] );
				?>
				<li class="<?php echo $is_current ? 'dmichi-lang-tools-is-current' : ''; ?>">
					<a href="<?php echo esc_url( $lang['url'] ); ?>">
						<?php
						if ( $show_flags ) :
							switch ( $flag_type ) :
								case 'png':
									?>
									<img src="<?php echo esc_url( $lang['flag'] ); ?>"
										alt="<?php echo esc_attr( $lang['slug'] ); ?>"
										style="<?php echo esc_attr( $size_style ); ?>">
									<?php
									break;
								case 'inline':
									?>
									<?php
									echo dmichi_lang_tools_flags_get_svg_file( $lang['locale'], array( 'style' => esc_attr( $size_style ) ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
									?>
									<?php
									break;
								case 'img':
								default:
									?>
									<img src="<?php echo esc_url( dmichi_lang_tools_flags_get_svg_url( $lang['locale'] ) ); ?>"
										alt="<?php echo esc_attr( $lang['slug'] ); ?>"
										style="<?php echo esc_attr( $size_style ); ?>">

									<?php
									break;
							endswitch;
						endif;
						if ( $show_names ) :
							echo esc_html( $use_fullnames ? $lang['name'] : $lang['slug'] );
						endif;
						?>
					</a>
				</li>
				<?php
			endforeach;
			?>
		</ul>
		<?php
	}
	?>
</div>