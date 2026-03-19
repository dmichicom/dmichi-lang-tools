=== D'Michi Lang Tools ===
Contributors: dmichi
Tags: multilingual, translation, navigation, blocks
Requires at least: 6.2
Tested up to: 6.9
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Adds Polylang support to Gutenberg blocks, including Full Site Editing navigation.

== Description ==

D'Michi Lang Tools extends Polylang compatibility with Gutenberg and Full Site Editing (FSE), allowing better multilingual control over navigation blocks and language switching.

= Requirements =

* WordPress 6.2 or later
* PHP 7.4 or later
* Polylang plugin must be installed and active

= Features =

* Set menu language directly from the navigation editor
* Support for SVG flag formats
* Automatic menu switching based on the selected language
* Integration with Polylang blocks inside Gutenberg

== Installation ==

= From WordPress.org =

1. Go to Plugins → Add New
2. Search for **D'Michi Language Tools**
3. Click Install
4. Make sure Polylang is active
5. Activate the plugin

= Manual installation =

1. Download the plugin .zip file
2. Go to Plugins → Add New → Upload Plugin
3. Upload the .zip file
4. Make sure Polylang is active
5. Activate the plugin

== Usage ==

= Menu language setting =

1. Go to Appearance → Editor
2. Open the Navigation section and select the menu you want to edit
3. Set the menu language from the settings panel. Only menus with an assigned language will appear in the translation selectors.
4. Assign the corresponding translations
5. Save your changes

Note: Language settings are applied when editing navigation menus (wp_navigation), not directly from the Navigation block inside pages or templates.

= Language switcher usage =

1. Add the **Polylang Flags** block to your page
2. Configure the block from the settings panel
3. Save your changes

= Multilingual menu usage =

1. Add the **Polylang Navigation** block to your page
2. From the block settings, choose which menu to display in the editor
3. The frontend will automatically display the menu corresponding to the active language

== Frequently Asked Questions ==

= Does it support Full Site Editing (FSE)? =

Yes, it is designed specifically to enhance Polylang support in FSE environments.

= Does this plugin work without Polylang? =

No. This plugin requires Polylang to function.

== Changelog ==

= 1.0.0 =

* Initial release

== Upgrade Notice ==

= 1.0.0 =

Initial release

== License ==

GPL v2 or later

This plugin includes Flag Icons [https://flagicons.lipis.dev/], licensed under the MIT License.

This plugin requires Polylang [https://wordpress.org/plugins/polylang/], licensed under GPLv3 or later.

== Author ==

D'Michi