/**
 * External dependencies
 */
const path = require( 'node:path' );
const { execFileSync } = require( 'node:child_process' );
const { test, expect } = require( '@wordpress/e2e-test-utils-playwright' );
const AxeBuilder = require( '@axe-core/playwright' ).default || require( '@axe-core/playwright' );

const WP_ROOT = path.resolve( __dirname, '../../../../..' );

function runWpEval( phpCode ) {
	try {
		execFileSync( 'wp', [ `--path=${ WP_ROOT }`, 'eval', phpCode ], {
			stdio: 'ignore',
		} );
	} catch {
		// Ignore when running outside local WP-CLI host environment.
	}
}

function resetNoticeDismissalMeta() {
	runWpEval( 'delete_metadata( "user", 0, "learnschool_dismissed_plugin_notice", "", true );' );
}

function restorePluginInactiveState() {
	try {
		execFileSync(
			'wp',
			[ `--path=${ WP_ROOT }`, 'plugin', 'deactivate', 'codeclove-school-management' ],
			{ stdio: 'ignore' }
		);
	} catch {
		// Ignore if already inactive or WP-CLI unavailable.
	}
}

test.describe( 'LearnSchool Onboarding, Setup Guide & Companion Plugin Audit', () => {

	test( 'Setup Guide lives under Appearance without a top-level admin menu', async ( { page } ) => {
		await page.goto( '/wp-admin/themes.php?page=learnschool', { waitUntil: 'domcontentloaded' } );

		const menuAudit = await page.evaluate( () => {
			const topLevelIds = [ ...document.querySelectorAll( '#adminmenu > li.menu-top' ) ].map( ( li ) => li.id );
			const appearanceLink = document.querySelector( '#menu-appearance .wp-submenu a[href="themes.php?page=learnschool"]' );
			return {
				hasTopLevelMenu: topLevelIds.includes( 'toplevel_page_learnschool' ),
				appearanceLinkText: appearanceLink?.textContent?.trim() || '',
				appearanceIsCurrent: appearanceLink?.classList.contains( 'current' ) || false,
			};
		} );

		expect( menuAudit.hasTopLevelMenu ).toBe( false );
		expect( menuAudit.appearanceLinkText ).toBe( 'LearnSchool' );
		expect( menuAudit.appearanceIsCurrent ).toBe( true );
	} );

	test( 'Setup Guide renders pure FSE steps, companion plugin card, and valid core/REST actions', async ( { page } ) => {
		const pageErrors = [];
		const failedAssets = [];

		page.on( 'pageerror', ( err ) => pageErrors.push( err.message ) );
		page.on( 'response', ( res ) => {
			if ( res.url().includes( '/themes/learnschool/' ) && res.status() >= 400 ) {
				failedAssets.push( `${ res.status() } ${ res.url() }` );
			}
		} );

		let deactivatedInTest = false;
		try {
			const response = await page.goto( '/wp-admin/themes.php?page=learnschool', {
				waitUntil: 'domcontentloaded',
			} );
			expect( response.status() ).toBeLessThan( 400 );

			await expect( page.getByRole( 'heading', { name: 'Welcome to LearnSchool' } ) ).toBeVisible();
			await expect( page.locator( 'svg.learnschool-admin-header__logo' ) ).toBeVisible();
			await expect( page.getByRole( 'heading', { name: 'Site Setup Guide' } ) ).toBeVisible();
			await expect( page.locator( '.learnschool-admin-step-item' ) ).toHaveCount( 4 );
			await expect( page.locator( '#contextual-help-link' ) ).toBeVisible();

			// Pure FSE guide: zero custom option forms or mutation inputs on the Setup Guide.
			await expect( page.locator( '.learnschool-admin-page form' ) ).toHaveCount( 0 );
			await expect( page.locator( '.learnschool-admin-page input, .learnschool-admin-page select' ) ).toHaveCount( 0 );
			await expect( page.locator( '.learnschool-admin-step-note' ) ).toHaveCount( 0 );
			await expect( page.locator( '.learnschool-plugin-notice' ) ).toHaveCount( 0 );

			// Step 2: 4 palette preview swatches link directly to Global Styles without custom forms.
			const swatches = page.locator( 'a.learnschool-admin-swatch' );
			await expect( swatches ).toHaveCount( 4 );
			for ( let i = 0; i < 4; i++ ) {
				await expect( swatches.nth( i ) ).toHaveAttribute( 'href', /site-editor\.php\?p=(?:%2F|\/)styles/ );
			}
			await expect( page.locator( 'a.learnschool-admin-swatch.is-active' ) ).toHaveCount( 1 );
			await expect( page.getByRole( 'link', { name: 'Style Book' } ) ).toHaveCount( 0 );

			// Step 3: 6 read-only starter layout labels + native Add New Page shortcut.
			await expect( page.locator( '.learnschool-admin-layout-chip' ) ).toHaveCount( 6 );
			await expect( page.getByRole( 'link', { name: 'Add New Page' } ) ).toHaveAttribute(
				'href',
				/post-new\.php\?post_type=page/
			);

			// Side rail: Recommended Companion Plugin card + Included in LearnSchool panel.
			await expect( page.getByRole( 'heading', { name: 'Recommended Companion Plugin' } ) ).toBeVisible();
			await expect( page.getByRole( 'heading', { name: 'CodeClove School Management System' } ) ).toBeVisible();
			await expect( page.locator( '.learnschool-admin-plugin-card__icon svg' ) ).toBeVisible();
			await expect( page.getByRole( 'heading', { name: 'Support & Resources' } ) ).toHaveCount( 0 );
			await expect( page.getByRole( 'heading', { name: 'Included in LearnSchool' } ) ).toBeVisible();

			// Setup Guide content passes WCAG 2.1 AA accessibility checks.
			const a11yResults = await new AxeBuilder( { page } )
				.include( '.learnschool-admin-page' )
				.withTags( [ 'wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa' ] )
				.analyze();
			expect( a11yResults.violations ).toEqual( [] );

			const actionButton = page.locator( '.learnschool-admin-plugin-card__actions a.learnschool-plugin-action' );
			await expect( actionButton ).toBeVisible();

			const initialState = await actionButton.getAttribute( 'data-plugin-state' );
			const href = await actionButton.getAttribute( 'href' );
			expect( href ).toBeTruthy();

			const detailsButton = page.locator( '.learnschool-admin-plugin-card__actions a.open-plugin-details-modal, .learnschool-admin-plugin-card__actions a.button-secondary' ).last();
			await expect( detailsButton ).toBeVisible();

			if ( initialState === 'not-installed' ) {
				await expect( actionButton ).toHaveText( 'Install Plugin' );
				expect( href ).toMatch( /update\.php\?action=install-plugin/ );
				await expect( detailsButton ).toHaveAttribute( 'href', /plugin=codeclove-school-management/ );
			} else if ( initialState === 'inactive' ) {
				await expect( actionButton ).toHaveText( 'Activate Plugin' );
				expect( href ).toMatch( /plugins\.php\?action=activate/ );
				await expect( detailsButton ).toHaveAttribute( 'href', /plugin=codeclove-school-management/ );

				const restResponsePromise = page.waitForResponse(
					( res ) =>
						res.url().includes( '/wp/v2/plugins/codeclove-school-management/codeclove-school-management' ) &&
						res.request().method() === 'POST'
				);
				await actionButton.click();
				const restResponse = await restResponsePromise;
				expect( restResponse.status() ).toBe( 200 );
				deactivatedInTest = true;

				await expect( page.locator( '.learnschool-admin-status' ) ).toHaveText( 'Active' );
				await expect( actionButton ).toHaveText( /Open Dashboard|Manage Plugins/ );

				await page.goto( '/wp-admin/index.php', { waitUntil: 'domcontentloaded' } );
				await expect( page.locator( '.learnschool-plugin-notice' ) ).toHaveCount( 0 );
			} else {
				await expect( page.locator( '.learnschool-admin-status' ) ).toHaveText( 'Active' );
				await expect( actionButton ).toHaveText( /Open Dashboard|Manage Plugins/ );
				await page.goto( '/wp-admin/index.php', { waitUntil: 'domcontentloaded' } );
				await expect( page.locator( '.learnschool-plugin-notice' ) ).toHaveCount( 0 );
			}

			const bodyHtml = await page.evaluate( () => document.body.innerHTML );
			expect( bodyHtml ).not.toMatch( /(<b>(Warning|Notice|Fatal error|Deprecated|Parse error)<\/b>:|There has been a critical error)/i );
			expect( pageErrors, `Uncaught JS errors: ${ pageErrors.join( '; ' ) }` ).toEqual( [] );
			expect( failedAssets, `Failed theme assets: ${ failedAssets.join( '; ' ) }` ).toEqual( [] );
		} finally {
			if ( deactivatedInTest ) {
				restorePluginInactiveState();
			}
		}
	} );

	test( 'Dashboard & Themes show clean dismissible notice, Plugins stays clean, and after_switch_theme resets dismissal', async ( { page } ) => {
		resetNoticeDismissalMeta();

		try {
			await page.goto( '/wp-admin/index.php', { waitUntil: 'domcontentloaded' } );
			const isActive = await page.evaluate( () => ! document.querySelector( '.learnschool-plugin-notice' ) );
			if ( isActive ) {
				// If plugin is already installed & active, confirm it also stays hidden on Themes & Plugins.
				await page.goto( '/wp-admin/themes.php', { waitUntil: 'domcontentloaded' } );
				await expect( page.locator( '.learnschool-plugin-notice' ) ).toHaveCount( 0 );
				return;
			}

			const dashboardNotice = page.locator( '.learnschool-plugin-notice' );
			await expect( dashboardNotice ).toBeVisible();
			await expect( dashboardNotice ).toContainText( 'CodeClove School Management System' );
			await expect( dashboardNotice ).toContainText( 'Optional' );
			await expect( dashboardNotice.locator( '.learnschool-plugin-notice__icon svg' ) ).toBeVisible();
			await expect( dashboardNotice.locator( '.learnschool-plugin-notice__icon img' ) ).toHaveCount( 0 );
			await expect( dashboardNotice.locator( '.learnschool-plugin-notice__setup' ) ).toHaveAttribute(
				'href',
				/themes\.php\?page=learnschool/
			);
			// No redundant inline dismiss text link alongside core × button.
			await expect( dashboardNotice.getByRole( 'link', { name: /dismiss/i } ) ).toHaveCount( 0 );

			// Plugins screen must stay uncluttered.
			await page.goto( '/wp-admin/plugins.php', { waitUntil: 'domcontentloaded' } );
			await expect( page.locator( '.learnschool-plugin-notice' ) ).toHaveCount( 0 );

			// Themes screen renders the refined notice and persists × dismissal across reload.
			await page.goto( '/wp-admin/themes.php', { waitUntil: 'domcontentloaded' } );
			const themesNotice = page.locator( '.learnschool-plugin-notice' );
			await expect( themesNotice ).toBeVisible();

			const dismissAjax = page.waitForResponse(
				( res ) => res.url().includes( 'admin-ajax.php' ) && res.status() === 200
			);
			await themesNotice.locator( 'button.notice-dismiss' ).click();
			await dismissAjax;

			await page.reload( { waitUntil: 'domcontentloaded' } );
			await expect( page.locator( '.learnschool-plugin-notice' ) ).toHaveCount( 0 );

			// Switching back to LearnSchool resets dismissal once.
			runWpEval( 'do_action( "after_switch_theme", "twentytwentyfive" );' );
			await page.reload( { waitUntil: 'domcontentloaded' } );
			await expect( page.locator( '.learnschool-plugin-notice' ) ).toBeVisible();
		} finally {
			resetNoticeDismissalMeta();
		}
	} );
} );
