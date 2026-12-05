=== LearnSchool ===
Contributors: codeclove
Requires at least: 6.7
Tested up to: 7.1
Requires PHP: 8.0
Stable tag: 1.0.0
License: GPL-2.0-or-later
License URI: https://www.gnu.org/licenses/gpl-2.0.html
Tags: education, blog, news, full-site-editing, block-patterns, block-styles, style-variations, template-editing, custom-colors, custom-logo, custom-menu, editor-style, featured-images, full-width-template, rtl-language-support, sticky-post, threaded-comments, translation-ready, grid-layout, one-column, two-columns, three-columns, four-columns, right-sidebar, wide-blocks

== Description ==

LearnSchool is a clean, playful Full Site Editing (FSE) WordPress block theme designed for preschools, kindergartens, Montessori schools, early learning centers, primary academies, tutoring institutes, and school news or education blogs. Built on modern `theme.json` v3 architecture with fluid typography and a structured spacing scale, LearnSchool gives school staff and site builders complete visual control over templates, navigation menus, colors, and typography inside the WordPress Site Editor—with zero coding required.

=== Key Features ===

* **Full Site Editing & Custom Templates:** Includes 12 block templates (Front Page, Blog Home, Index, Single Post, Archive, Search, 404, Page, Page No Title, Full Width, Page with Sidebar, and Landing Page) and 5 template parts (Header, Footer, Sidebar, Post Meta, and Comments).
* **33 Modular Section Patterns + 6 Full-Page Starter Layouts:** Launch quickly with full-page layouts for Home, About Us, Programs, Admissions, News, and Contact, alongside reusable hero banners, interactive program cards, teacher spotlight and carousel grids, admissions roadmaps, tuition pricing tables, FAQ accordions, campus galleries, testimonials, trust strips, event announcements, and multi-column headers and footers.
* **Global Style Variations & Custom Colors:** Switch instantly between the default palette and 3 curated Global Style Variations—Coral Playground, Pastel Nursery, and Sunshine Playful—or customize any color and font token in Appearance > Editor > Styles.
* **Custom Block Styles & Inline Doodle Highlights:** Style cards, buttons, quotes, FAQ details, badges, checkmark lists, and arched or pebble-framed images directly in the block inspector, plus highlight headings and phrases using 4 built-in RichText doodle formats (Brush Highlight, Wavy Underline, Loop Underline, and Courgette Script Accent).
* **Multi-Column & Blog/News Layouts:** Supports one-, two-, three-, and four-column sections, wide and full-width blocks, featured images, sticky post badges, right-sidebar layouts, grid and list query loops, and threaded comments.
* **Privacy-First & Performance-Focused:** Bundles self-hosted WOFF2 fonts (Quicksand and Courgette) and local SVG artwork with zero external font CDNs, zero tracking scripts, and modular per-block CSS loading.
* **Translation & RTL Ready:** Fully internationalized under the `learnschool` text domain with a bundled `.pot` catalog, logical CSS spacing, and right-to-left (RTL) stylesheet support.

== Installation ==

1. In your admin panel, navigate to Appearance > Themes and click the Add New button.
2. Click Upload Theme and Choose File, then select the theme's .zip file. Click Install Now.
3. Click Activate to use your new theme right away.
4. Open Appearance > Editor to customize templates, styles, and block patterns.

== Frequently Asked Questions ==

= Does LearnSchool require any third-party plugins? =
No. LearnSchool is a native Full Site Editing block theme built entirely with core WordPress blocks. For student admissions, classes, staff, and daily attendance, we optionally recommend CodeClove School Management System from WordPress.org (installable from Appearance > LearnSchool). You can also place any form or newsletter plugin block in the provided CTA or footer columns.

= Can I customize the colors and typography? =
Yes. You can switch palettes or adjust colors, typography, and spacing directly through Appearance > Editor > Styles (Global Styles), choosing from the default palette or the 3 bundled style variations (Coral Playground, Pastel Nursery, and Sunshine Playful).

= How do I create pages using the starter layouts? =
Create a new page under Pages > Add New, select any of the 6 full-page LearnSchool layouts (Home, About Us, Programs, Admissions, News, or Contact) from the pattern inserter, and assign the Page (No Title) template in the Page sidebar so your hero heading serves as the single page H1.

= Can I replace the default logo and customize the header and footer? =
Yes. LearnSchool renders a fallback mascot emblem until you upload your own School Logo and Site Icon in WordPress. You can also switch between header and footer pattern variations or edit navigation links directly in Appearance > Editor.

= Does LearnSchool support RTL languages and translations? =
Yes. All theme strings are escaped and translation-ready under the `learnschool` text domain with `languages/learnschool.pot` included, and `style.css` includes dedicated right-to-left (RTL) styling.

== Privacy ==

LearnSchool does not collect, store, or transmit personal visitor data, set tracking cookies, or make external font or third-party CDN requests. All fonts and visual assets are bundled locally within the theme package.

== Changelog ==

= 1.0.0 =
* New release.

== Copyright & License ==

LearnSchool WordPress Theme, Copyright (C) 2026 codeclove.
LearnSchool is distributed under the terms of the GNU General Public License v2 or later.

This theme bundles the following third-party and original resources:

=== Fonts ===

Both bundled font families are licensed under the SIL Open Font License, Version 1.1 (see each font directory's `OFL.txt`).

* Quicksand Variable Font (`assets/fonts/quicksand/quicksand-variable.woff2`)
  Author: Andrew Paglinawan
  Source: https://fonts.google.com/specimen/Quicksand
  License: SIL Open Font License, 1.1 (https://scripts.sil.org/OFL, `assets/fonts/quicksand/OFL.txt`)
  Copyright: Copyright 2011 The Quicksand Project Authors (https://github.com/andrew-paglinawan/QuicksandFamily), with Reserved Font Name "Quicksand"

* Courgette Regular Font (`assets/fonts/courgette/courgette-regular.woff2`)
  Author: Karolina Lach / Sorkin Type Co
  Source: https://fonts.google.com/specimen/Courgette
  License: SIL Open Font License, 1.1 (https://scripts.sil.org/OFL, `assets/fonts/courgette/OFL.txt`)
  Copyright: Copyright (c) 2012 by Sorkin Type Co (https://www.sorkintype.com), with Reserved Font Name "Courgette"

=== Icons ===

* Lucide Icons (inline SVG UI icons in `style.css`, `inc/block-filters.php`, `inc/recommended-plugins.php`, and block patterns)
  Author: Lucide Contributors
  Source: https://lucide.dev
  License: ISC License (https://opensource.org/licenses/ISC)

* Heroicons (star rating icons in `patterns/testimonials-cards.php`)
  Author: Tailwind Labs
  Source: https://heroicons.com
  License: MIT License (https://opensource.org/licenses/MIT)

* Phosphor Icons (checkmark list mask icon in `assets/styles/core-list.css`)
  Author: Phosphor Icons
  Source: https://phosphoricons.com
  License: MIT License (https://opensource.org/licenses/MIT)

=== Theme Vector Graphics, Doodles & Branding ===

The following SVG doodles, logo artwork, and theme screenshot were created specifically for LearnSchool by the theme author (codeclove):
Author: codeclove
License: GNU General Public License v2 or later (https://www.gnu.org/licenses/gpl-2.0.html)
Copyright: Copyright (C) 2026 codeclove

* `assets/images/site-logo.png` - LearnSchool mascot emblem logo
* `assets/images/doodles/hero/concentric-circles.svg` - Decorative hero doodle
* `assets/images/doodles/hero/curly-arrow.svg` - Decorative hero arrow doodle
* `assets/images/doodles/hero/floating-accents.svg` - Decorative floating sparkle accents
* `assets/images/doodles/hero/stamp-badge.svg` - Circular mascot badge SVG
* `assets/images/doodles/sections/card-concentric.svg` - Decorative concentric card motif
* `assets/images/doodles/sections/card-dots.svg` - Decorative polka dot cluster motif
* `assets/images/doodles/sections/card-scribble.svg` - Decorative scribble underline motif
* `assets/images/doodles/sections/hashtags-cloud.svg` - Decorative backdrop doodle
* `assets/images/doodles/sections/oval-highlight.svg` - Decorative oval brush loop
* `assets/images/doodles/sections/post-cover-motif.svg` - Decorative open-book cover motif for imageless post cards
* `assets/images/doodles/sections/scallop-badge.svg` - Decorative scalloped ring motif
* `assets/images/doodles/sections/sunburst-yellow.svg` - Decorative sunburst motif
* `assets/images/doodles/text-highlights/highlight-brush.svg` - Inline text highlight brush SVG
* `assets/images/doodles/text-highlights/underline-loop.svg` - Inline loop underline SVG
* `assets/images/doodles/text-highlights/underline-wavy.svg` - Inline wavy underline SVG
* `assets/styles/core-site-title.css` - Decorative wavy underline SVG mask
* `assets/js/editor-formats.js` - Inline SVG toolbar icons for Gutenberg doodle formats
* `inc/theme-admin.php` - LearnSchool emblem inline SVG in setup screen header
* `screenshot.png` - Theme presentation screenshot composed of LearnSchool demo templates and assets

=== Bundled Illustrations & Starter Media ===

The following editorial illustrations and educational stock-style media assets were generated and prepared by the theme author (codeclove) using Google Gemini / Imagen AI image generation tools (portrait files carry embedded Google C2PA Media Services provenance credentials and depict synthetic fictional characters rather than real individuals). All assets listed below are dedicated by the theme author under CC0 1.0 Universal (Public Domain) and are safe for commercial use and GPLv2+ redistribution:
Source / Generator: Google Gemini / Imagen (https://gemini.google.com), generated by codeclove
License: CC0 1.0 Universal (https://creativecommons.org/publicdomain/zero/1.0/)

* `assets/images/illustrations/creative-classroom-art.png` - Early learning classroom arts and science discovery illustration (CC0)
* `assets/images/illustrations/kids-discovery-art.png` - Early learning discovery, storybooks, and blocks illustration (CC0)
* `assets/images/illustrations/cta-community-educator.jpg` - Synthetic educator character portrait on brand purple backdrop (CC0)
* `assets/images/illustrations/materials-digital-kit.jpg` - Learning tablet and wooden geometric shapes scene (CC0)
* `assets/images/illustrations/materials-storybooks-kit.jpg` - Storybooks and wooden alphabet cubes flatlay (CC0)
* `assets/images/illustrations/realistic-teacher-jenny.jpg` - Synthetic educator portrait (Google C2PA AI generated, no real person likeness) (CC0)
* `assets/images/illustrations/realistic-teacher-kristin.jpg` - Synthetic educator portrait (Google C2PA AI generated, no real person likeness) (CC0)
* `assets/images/illustrations/realistic-teacher-marcus.jpg` - Synthetic educator portrait (Google C2PA AI generated, no real person likeness) (CC0)
* `assets/images/illustrations/realistic-teacher-sofia.jpg` - Synthetic educator portrait (Google C2PA AI generated, no real person likeness) (CC0)
* `assets/images/illustrations/space-creative-arts-studio.jpg` - Empty sunlit Reggio-inspired creative arts studio interior (CC0)
* `assets/images/illustrations/space-mentorship-reading-nook.jpg` - Synthetic adult educator in sunlit classroom reading nook (Google C2PA AI generated, no real person likeness) (CC0)
* `assets/images/illustrations/space-sensory-stem-pod.jpg` - Empty sunlit Montessori sensory STEM and botanical classroom table (CC0)
