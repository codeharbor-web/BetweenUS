/**
 * BETWEEN US — Site Interaction, Shared Chrome & Dynamic Catalog Controller
 */
(function () {
  'use strict';

  var config = window.BETWEEN_US_CONFIG || {};
  var catalog = window.BETWEEN_US_CATALOG || { products: [], developmentStages: [] };
  var teamData = window.BETWEEN_US_TEAM || [];

  var NAV_LINKS = [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'about.html', label: 'About Us', key: 'about' },
    { href: 'collections.html', label: 'Collections', key: 'collections' },
    { href: 'bespoke.html', label: 'Bespoke', key: 'bespoke' },
    { href: 'wholesale.html', label: 'Wholesale', key: 'wholesale' },
    { href: 'team.html', label: 'Our Team', key: 'team' },
    { href: 'contact.html', label: 'Contact', key: 'contact' }
  ];

  var SUPPORT_LINKS = [
    { href: 'materials.html', label: 'Materials & Craftsmanship', key: 'materials' },
    { href: 'size-fit.html', label: 'Size & Fit Guide', key: 'size-fit' },
    { href: 'faq.html', label: 'FAQ', key: 'faq' },
    { href: 'policies.html', label: 'Company Policies', key: 'policies' }
  ];

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* Responsive WebP metadata map (prevents CLS & powers srcset across dynamic views) */
  var IMG_META = {
    'assets/images/hero-campaign.webp': { w: 1344, h: 756, sm: 'assets/images/hero-campaign-768.webp', smW: 768 },
    'assets/images/material-lace-silk.webp': { w: 1200, h: 675, sm: 'assets/images/material-lace-silk-640.webp', smW: 640 },
    'assets/images/studio-workspace.webp': { w: 1200, h: 675, sm: 'assets/images/studio-workspace-640.webp', smW: 640 },
    'assets/images/wholesale-line-sheet.webp': { w: 1200, h: 675, sm: 'assets/images/wholesale-line-sheet-640.webp', smW: 640 },
    'assets/images/dev-01-sketch.webp': { w: 1080, h: 810, sm: 'assets/images/dev-01-sketch-560.webp', smW: 560 },
    'assets/images/dev-02-techpack.webp': { w: 1080, h: 810, sm: 'assets/images/dev-02-techpack-560.webp', smW: 560 },
    'assets/images/dev-03-materials.webp': { w: 907, h: 680, sm: 'assets/images/dev-03-materials-560.webp', smW: 560 },
    'assets/images/dev-04-prototype.webp': { w: 760, h: 570, sm: 'assets/images/dev-04-prototype-560.webp', smW: 560 },
    'assets/images/dev-05-finished.webp': { w: 812, h: 609, sm: 'assets/images/dev-05-finished-560.webp', smW: 560 },
    'assets/images/brand-story-craft.webp': { w: 800, h: 1067, sm: 'assets/images/brand-story-craft-480.webp', smW: 480 },
    'assets/images/collection-atelier-bridal.webp': { w: 800, h: 1067, sm: 'assets/images/collection-atelier-bridal-480.webp', smW: 480 },
    'assets/images/division-atelier.webp': { w: 800, h: 1067, sm: 'assets/images/division-atelier-480.webp', smW: 480 },
    'assets/images/division-wholesale.webp': { w: 800, h: 1067, sm: 'assets/images/division-wholesale-480.webp', smW: 480 },
    'assets/images/products/soie-divoire-front.webp': { w: 570, h: 855, sm: 'assets/images/products/soie-divoire-front-400.webp', smW: 400 },
    'assets/images/products/soie-divoire-back.webp': { w: 570, h: 855, sm: 'assets/images/products/soie-divoire-back-400.webp', smW: 400 },
    'assets/images/products/bordeaux-couture-front.webp': { w: 570, h: 855, sm: 'assets/images/products/bordeaux-couture-front-400.webp', smW: 400 },
    'assets/images/products/bordeaux-couture-back.webp': { w: 570, h: 855, sm: 'assets/images/products/bordeaux-couture-back-400.webp', smW: 400 },
    'assets/images/products/maison-blanc-front.webp': { w: 570, h: 855, sm: 'assets/images/products/maison-blanc-front-400.webp', smW: 400 },
    'assets/images/products/maison-blanc-back.webp': { w: 570, h: 855, sm: 'assets/images/products/maison-blanc-back-400.webp', smW: 400 },
    'assets/images/products/atelier-bustier-front.webp': { w: 570, h: 855, sm: 'assets/images/products/atelier-bustier-front-400.webp', smW: 400 },
    'assets/images/products/atelier-bustier-back.webp': { w: 570, h: 855, sm: 'assets/images/products/atelier-bustier-back-400.webp', smW: 400 },
    'assets/images/products/essence-form-front.webp': { w: 570, h: 855, sm: 'assets/images/products/essence-form-front-400.webp', smW: 400 },
    'assets/images/products/essence-form-back.webp': { w: 570, h: 855, sm: 'assets/images/products/essence-form-back-400.webp', smW: 400 },
    'assets/images/products/lumiere-lace-front.webp': { w: 570, h: 855, sm: 'assets/images/products/lumiere-lace-front-400.webp', smW: 400 },
    'assets/images/products/lumiere-lace-back.webp': { w: 570, h: 855, sm: 'assets/images/products/lumiere-lace-back-400.webp', smW: 400 },
    'assets/images/products/charcoal-capsule-front.webp': { w: 570, h: 855, sm: 'assets/images/products/charcoal-capsule-front-400.webp', smW: 400 },
    'assets/images/products/charcoal-capsule-back.webp': { w: 570, h: 855, sm: 'assets/images/products/charcoal-capsule-back-400.webp', smW: 400 },
    'assets/images/team/adeline.webp': { w: 840, h: 1043, sm: 'assets/images/team/adeline-480.webp', smW: 480 },
    'assets/images/team/coo.webp': { w: 640, h: 853, sm: 'assets/images/team/coo-400.webp', smW: 400 },
    'assets/images/team/creative-director.webp': { w: 640, h: 853, sm: 'assets/images/team/creative-director-400.webp', smW: 400 },
    'assets/images/team/product-dev.webp': { w: 640, h: 853, sm: 'assets/images/team/product-dev-400.webp', smW: 400 },
    'assets/images/team/sales-director.webp': { w: 640, h: 853, sm: 'assets/images/team/sales-director-400.webp', smW: 400 }
  };

  function buildResponsiveImg(src, alt, opts) {
    var o = opts || {};
    var m = IMG_META[src];
    var attrs = [];
    if (o.id) attrs.push('id="' + escapeHtml(o.id) + '"');
    if (o.className) attrs.push('class="' + escapeHtml(o.className) + '"');
    attrs.push('src="' + escapeHtml(src) + '"');
    if (m && m.sm) {
      attrs.push('srcset="' + escapeHtml(m.sm) + ' ' + m.smW + 'w, ' + escapeHtml(src) + ' ' + m.w + 'w"');
      if (o.sizes) attrs.push('sizes="' + escapeHtml(o.sizes) + '"');
    }
    if (m) {
      attrs.push('width="' + m.w + '" height="' + m.h + '"');
    }
    attrs.push('alt="' + escapeHtml(alt) + '"');
    if (o.ariaHidden) attrs.push('aria-hidden="true"');
    if (o.eager) {
      attrs.push('fetchpriority="high"');
    } else {
      attrs.push('loading="lazy"');
    }
    attrs.push('decoding="async"');
    return '<img ' + attrs.join(' ') + '>';
  }

  /* ========================================================================
     1. Shared Header & Footer Injection
     ======================================================================== */
  function renderHeader() {
    var mount = document.getElementById('site-header-mount');
    if (!mount) return;
    var activePage = document.body.getAttribute('data-page') || 'home';
    var isHeroOverlay = document.body.hasAttribute('data-hero-overlay');

    var navHtml = NAV_LINKS.map(function (item) {
      var cls = 'main-nav__link' + (item.key === activePage ? ' is-active' : '');
      return '<a href="' + item.href + '" class="' + cls + '">' + item.label + '</a>';
    }).join('');

    var mobilePrimary = NAV_LINKS.map(function (item) {
      var cls = 'mobile-drawer__link' + (item.key === activePage ? ' is-active' : '');
      return '<a href="' + item.href + '" class="' + cls + '"><span>' + item.label + '</span><span>&rarr;</span></a>';
    }).join('');

    var mobileSupport = SUPPORT_LINKS.map(function (item) {
      return '<a href="' + item.href + '">' + item.label + '</a>';
    }).join('');

    var leftFlourishSvg =
      '<svg class="brand-wordmark__flourish brand-wordmark__flourish--left" viewBox="0 0 96 40" fill="none" aria-hidden="true">' +
        '<path d="M 4 27 C 16 14, 34 11, 48 21 C 62 30, 78 26, 93 17 C 78 27.6, 61 32.2, 47 22.8 C 33 13, 17 15.6, 4 27 Z" fill="currentColor"/>' +
      '</svg>';

    var rightFlourishSvg =
      '<svg class="brand-wordmark__flourish brand-wordmark__flourish--right" viewBox="0 0 96 40" fill="none" aria-hidden="true">' +
        '<path d="M 3 23 C 18 14, 34 10, 48 19 C 62 29, 80 26, 92 13 C 79 24.4, 63 26.8, 49 17.2 C 34 8.2, 18 12.6, 3 23 Z" fill="currentColor"/>' +
      '</svg>';

    mount.innerHTML =
      '<header class="site-header' + (isHeroOverlay ? ' site-header--hero-overlay' : '') + '" id="siteHeader">' +
        '<div class="site-header__brand-bar">' +
          '<div class="container site-header__brand-inner">' +
            '<div class="site-header__spacer" aria-hidden="true"></div>' +
            '<a href="index.html" class="brand-wordmark brand-wordmark--header" aria-label="Between Us — Home">' +
              '<span class="brand-wordmark__script-row">' +
                leftFlourishSvg +
                '<span class="brand-wordmark__script">Between Us</span>' +
                rightFlourishSvg +
              '</span>' +
              '<span class="brand-wordmark__sub">Atelier &middot; Wholesale</span>' +
            '</a>' +
            '<div class="site-header__actions">' +
              '<a href="contact.html" class="btn btn--outline-burgundy header-cta">Inquire</a>' +
              '<button class="nav-toggle" id="navToggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobileDrawer">' +
                '<span class="nav-toggle__lines"><span></span><span></span></span>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="site-header__nav-bar">' +
          '<div class="container site-header__nav-inner">' +
            '<nav class="main-nav" aria-label="Primary navigation">' + navHtml + '</nav>' +
          '</div>' +
        '</div>' +
      '</header>' +
      '<div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">' +
        '<div>' +
          '<nav class="mobile-drawer__nav" aria-label="Mobile primary navigation">' + mobilePrimary + '</nav>' +
          '<div class="mobile-drawer__secondary">' + mobileSupport + '</div>' +
        '</div>' +
        '<div style="margin-top:2rem;display:flex;flex-direction:column;gap:0.75rem;">' +
          '<a href="bespoke.html" class="btn btn--primary">Between Us Atelier</a>' +
          '<a href="wholesale.html" class="btn btn--outline">Between Us Wholesale</a>' +
        '</div>' +
      '</div>';

    var toggle = document.getElementById('navToggle');
    var drawer = document.getElementById('mobileDrawer');
    var header = document.getElementById('siteHeader');

    if (toggle && drawer) {
      toggle.addEventListener('click', function () {
        var expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        drawer.classList.toggle('is-open', !expanded);
        drawer.setAttribute('aria-hidden', String(expanded));
        document.body.style.overflow = !expanded ? 'hidden' : '';
      });
    }

    if (header) {
      var onScroll = function () {
        header.classList.toggle('site-header--scrolled', window.scrollY > 36);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }
  }

  function renderFooter() {
    var mount = document.getElementById('site-footer-mount');
    if (!mount) return;

    var bespokeHref = config.buildInquiryHref({
      division: 'atelier',
      subject: 'Between Us Atelier — Private Bespoke Inquiry',
      body: 'Hello Between Us Atelier Team,\n\nI would like to inquire regarding a bespoke lingerie commission.\n\nName:\nPreferred Collection / Silhouette:\nEstimated Timeline:\nNotes:\n'
    });

    var wholesaleHref = config.buildInquiryHref({
      division: 'wholesale',
      subject: 'Between Us Wholesale — Commercial Partnership Inquiry',
      body: 'Hello Between Us Wholesale Team,\n\nWe would like to request the wholesale line sheet and discuss commercial partnership opportunities.\n\nCompany / Boutique Name:\nCountry / Market:\nInquiry Type (Ready-to-Wear Wholesale / ODM / Distribution):\nEstimated Volume / Season:\n'
    });

    mount.innerHTML =
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div class="footer-brand">' +
              '<a href="index.html" class="brand-wordmark">' +
                '<span class="brand-wordmark__name">Between Us</span>' +
                '<span class="brand-wordmark__sub">Atelier &middot; Wholesale</span>' +
              '</a>' +
              '<p class="footer-brand__desc">An international women\'s lingerie and intimate apparel house uniting bespoke haute-couture craftsmanship under Between Us Atelier with commercial ready-to-wear partnerships under Between Us Wholesale.</p>' +
            '</div>' +
            '<div>' +
              '<h3 class="footer-col__title">House &amp; Divisions</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="about.html">About Us</a></li>' +
                '<li><a href="collections.html">Collections</a></li>' +
                '<li><a href="bespoke.html">Between Us Atelier (Bespoke)</a></li>' +
                '<li><a href="wholesale.html">Between Us Wholesale</a></li>' +
                '<li><a href="team.html">Management Team</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h3 class="footer-col__title">Resources</h3>' +
              '<ul class="footer-links">' +
                '<li><a href="materials.html">Materials &amp; Craftsmanship</a></li>' +
                '<li><a href="size-fit.html">Size &amp; Fit Guide</a></li>' +
                '<li><a href="faq.html">Frequently Asked Questions</a></li>' +
                '<li><a href="policies.html">Company Policies</a></li>' +
                '<li><a href="contact.html">Contact &amp; Inquiries</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-inquiry-box">' +
              '<h3 class="footer-col__title">Direct Inquiries</h3>' +
              '<p>Corporate presentation and trade portal. Connect directly with our bespoke salon or wholesale commercial desk via email inquiry.</p>' +
              '<div style="display:flex;flex-direction:column;gap:0.65rem;margin-top:0.25rem;">' +
                '<a href="' + bespokeHref + '" class="text-link" style="color:var(--champagne);">Bespoke Atelier Email Inquiry &rarr;</a>' +
                '<a href="' + wholesaleHref + '" class="text-link" style="color:var(--ivory);">Wholesale Partnership Inquiry &rarr;</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<p>&copy; ' + new Date().getFullYear() + ' Between Us. All rights reserved. Corporate Presentation Website.</p>' +
            '<div class="footer-bottom__links">' +
              '<a href="policies.html#privacy">Privacy</a>' +
              '<a href="policies.html#terms">Terms of Use</a>' +
              '<a href="policies.html#intellectual-property">Design &amp; IP</a>' +
              '<a href="policies.html#ethical-sourcing">Quality &amp; Sourcing</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  /* ========================================================================
     2. Hydrate Functional Inquiry Links (`data-inquiry-division`)
     ======================================================================== */
  function hydrateInquiryLinks() {
    var links = document.querySelectorAll('[data-inquiry-division]');
    links.forEach(function (el) {
      var division = el.getAttribute('data-inquiry-division') || 'general';
      var subject = el.getAttribute('data-inquiry-subject') || (
        division === 'atelier'
          ? 'Between Us Atelier — Bespoke Commission Inquiry'
          : division === 'wholesale'
            ? 'Between Us Wholesale — Trade & Partnership Inquiry'
            : 'Between Us — Corporate Inquiry'
      );
      var body = el.getAttribute('data-inquiry-body') || (
        division === 'atelier'
          ? 'Hello Between Us Atelier Team,\n\nI would like to schedule a bespoke consultation or inquire about custom lingerie design.\n\nName:\nLocation:\nCollection / Style of Interest:\nPreferred Timeline:\nAdditional Notes:\n'
          : division === 'wholesale'
            ? 'Hello Between Us Wholesale Team,\n\nWe are interested in wholesale collections, seasonal line sheets, or international commercial partnership.\n\nCompany / Store Name:\nContact Person & Role:\nMarket / Region:\nPartnership Type (Wholesale / ODM / Private Label):\nNotes:\n'
            : 'Hello Between Us Team,\n\nI am reaching out regarding a corporate inquiry.\n\nName:\nOrganization:\nSubject:\nMessage:\n'
      );
      el.setAttribute('href', config.buildInquiryHref({ division: division, subject: subject, body: body }));
    });
  }

  /* ========================================================================
     3. Reusable Product Card Renderer
     ======================================================================== */
  function buildProductCardHtml(item) {
    var divClass = item.division === 'atelier' ? 'product-card__division--atelier' : 'product-card__division--wholesale';
    var cardSizes = '(max-width: 680px) 92vw, (max-width: 980px) 46vw, 420px';
    var frontImg = buildResponsiveImg(item.heroImage, item.name + ' — front view', {
      className: 'product-card__img product-card__img--front',
      sizes: cardSizes
    });
    var backImg = item.backImage
      ? buildResponsiveImg(item.backImage, item.name + ' — back view', {
          className: 'product-card__img product-card__img--back',
          sizes: cardSizes,
          ariaHidden: true
        })
      : '';
    return (
      '<article class="product-card" data-division="' + escapeHtml(item.division) + '">' +
        '<a href="product.html?slug=' + encodeURIComponent(item.slug) + '" class="product-card__media' + (item.backImage ? ' product-card__media--hover-swap' : '') + '" aria-label="' + escapeHtml(item.name) + '">' +
          frontImg +
          backImg +
        '</a>' +
        '<div class="product-card__meta">' +
          '<span class="product-card__division ' + divClass + '">' + escapeHtml(item.divisionLabel) + '</span>' +
          '<span>' + escapeHtml(item.code) + '</span>' +
        '</div>' +
        '<h3 class="product-card__title">' +
          '<a href="product.html?slug=' + encodeURIComponent(item.slug) + '">' + escapeHtml(item.name) + '</a>' +
        '</h3>' +
        '<p class="product-card__desc">' + escapeHtml(item.summary) + '</p>' +
        '<div class="product-card__footer">' +
          '<span class="product-card__spec">' + escapeHtml(item.category) + '</span>' +
          '<a href="product.html?slug=' + encodeURIComponent(item.slug) + '" class="text-link">View Dossier &rarr;</a>' +
        '</div>' +
      '</article>'
    );
  }

  function renderCatalogContainers() {
    var featuredMount = document.getElementById('featured-collections-grid');
    if (featuredMount) {
      var featured = catalog.products.filter(function (p) { return p.featured; }).slice(0, 6);
      featuredMount.innerHTML = featured.map(buildProductCardHtml).join('');
    }

    var atelierMount = document.getElementById('atelier-collections-grid');
    if (atelierMount) {
      var atelierItems = catalog.products.filter(function (p) { return p.division === 'atelier'; });
      atelierMount.innerHTML = atelierItems.map(buildProductCardHtml).join('');
    }

    var wholesaleMount = document.getElementById('wholesale-collections-grid');
    if (wholesaleMount) {
      var wholesaleItems = catalog.products.filter(function (p) { return p.division === 'wholesale'; });
      wholesaleMount.innerHTML = wholesaleItems.map(buildProductCardHtml).join('');
    }

    var allMount = document.getElementById('all-collections-grid');
    if (allMount) {
      var params = new URLSearchParams(window.location.search);
      var initialFilter = params.get('division') || 'all';
      var countEl = document.getElementById('collection-count');

      var applyFilter = function (filterVal) {
        var filtered = filterVal === 'all'
          ? catalog.products
          : catalog.products.filter(function (p) { return p.division === filterVal; });
        allMount.innerHTML = filtered.map(buildProductCardHtml).join('');
        if (countEl) {
          countEl.textContent = filtered.length + (filtered.length === 1 ? ' Piece Presented' : ' Pieces Presented');
        }
        document.querySelectorAll('.filter-tab').forEach(function (btn) {
          btn.classList.toggle('is-active', btn.getAttribute('data-division') === filterVal);
        });
      };

      applyFilter(initialFilter);

      document.querySelectorAll('.filter-tab').forEach(function (btn) {
        btn.addEventListener('click', function () {
          applyFilter(btn.getAttribute('data-division') || 'all');
        });
      });
    }
  }

  /* ========================================================================
     4. Individual Product Detail Renderer (`product.html?slug=...`)
     ======================================================================== */
  function renderProductDetailPage() {
    var mount = document.getElementById('product-detail-mount');
    if (!mount) return;

    var params = new URLSearchParams(window.location.search);
    var slug = params.get('slug');
    var product = catalog.products.find(function (p) { return p.slug === slug; }) || catalog.products[0];
    if (!product) return;

    document.title = product.name + ' — ' + product.divisionLabel + ' | Between Us';
    var crumbTitle = document.getElementById('product-breadcrumb-title');
    if (crumbTitle) crumbTitle.textContent = product.name;

    var isAtelier = product.division === 'atelier';
    var badgeClass = isAtelier ? 'product-badge--atelier' : 'product-badge--wholesale';
    var inquiryHref = config.buildInquiryHref({
      division: product.division,
      subject: product.divisionLabel + ' Inquiry — ' + product.name + ' (' + product.code + ')',
      body: 'Hello ' + product.divisionLabel + ' Team,\n\nI would like to request further information regarding:\nPiece: ' + product.name + '\nReference Code: ' + product.code + '\nDivision: ' + product.divisionLabel + '\n\nName / Organization:\nRegion:\nInquiry Details:\n'
    });

    var thumbsHtml = product.gallery.map(function (imgSrc, idx) {
      var label = idx === 0 ? 'Front View' : (idx === 1 ? 'Back View' : 'Studio Detail');
      return (
        '<button type="button" class="product-detail__thumb' + (idx === 0 ? ' is-active' : '') + '" data-gallery-src="' + escapeHtml(imgSrc) + '" data-gallery-label="' + escapeHtml(label) + '" aria-label="' + escapeHtml(label) + '">' +
          buildResponsiveImg(imgSrc, product.name + ' — ' + label, { sizes: '(max-width: 680px) 30vw, 180px' }) +
        '</button>'
      );
    }).join('');

    mount.innerHTML =
      '<div class="product-detail">' +
        '<div class="product-detail__gallery">' +
          '<div class="product-detail__main-img">' +
            buildResponsiveImg(product.heroImage, product.name + ' — front view', { id: 'productMainImg', eager: true, sizes: '(max-width: 980px) 94vw, 570px' }) +
          '</div>' +
          '<div class="product-detail__view-caption"><span id="productViewLabel">Front View</span><span>' + escapeHtml(product.code) + '</span></div>' +
          '<div class="product-detail__thumbs">' + thumbsHtml + '</div>' +
        '</div>' +
        '<div class="product-detail__info">' +
          '<span class="product-badge ' + badgeClass + '">' + escapeHtml(product.divisionLabel) + ' &middot; ' + escapeHtml(product.code) + '</span>' +
          '<h1 class="display-lg">' + escapeHtml(product.name) + '</h1>' +
          '<p class="lead">' + escapeHtml(product.summary) + '</p>' +
          '<p style="color:var(--charcoal-soft);">' + escapeHtml(product.story) + '</p>' +
          '<div class="product-specs-list">' +
            '<div class="product-specs-list__row"><span class="product-specs-list__label">Collection</span><span>' + escapeHtml(product.collection) + ' &mdash; ' + escapeHtml(product.category) + '</span></div>' +
            '<div class="product-specs-list__row"><span class="product-specs-list__label">Materials</span><span>' + escapeHtml(product.specs.materials) + '</span></div>' +
            '<div class="product-specs-list__row"><span class="product-specs-list__label">Color Palette</span><span>' + escapeHtml(product.specs.palette) + '</span></div>' +
            '<div class="product-specs-list__row"><span class="product-specs-list__label">Construction</span><span>' + escapeHtml(product.specs.construction) + '</span></div>' +
            '<div class="product-specs-list__row"><span class="product-specs-list__label">Sizing Protocol</span><span>' + escapeHtml(product.specs.sizing) + '</span></div>' +
            '<div class="product-specs-list__row"><span class="product-specs-list__label">Development &amp; Lead</span><span>' + escapeHtml(product.specs.leadTime) + '</span></div>' +
          '</div>' +
          '<div class="inquiry-box' + (isAtelier ? ' inquiry-box--atelier' : '') + '">' +
            '<span class="eyebrow">' + (isAtelier ? 'Private Atelier Commission' : 'Commercial Wholesale Desk') + '</span>' +
            '<p style="font-size:0.89rem;color:var(--charcoal-soft);">' +
              (isAtelier
                ? 'Between Us Atelier pieces are commissioned individually by private consultation. Submit an email inquiry to discuss measurements, silk shade selection, and fitting timelines.'
                : 'Available for international boutiques, department stores, and wholesale partners. Request the full commercial line sheet, size run ratios, and MOQ terms via email inquiry.') +
            '</p>' +
            '<div class="btn-group">' +
              '<a href="' + inquiryHref + '" class="btn ' + (isAtelier ? 'btn--primary' : 'btn--charcoal') + '">' +
                (isAtelier ? 'Inquire for Bespoke Commission' : 'Request Wholesale Line Sheet') +
              '</a>' +
              '<a href="contact.html?division=' + escapeHtml(product.division) + '&amp;ref=' + encodeURIComponent(product.code) + '" class="btn btn--outline">Compose Structured Inquiry</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var mainImg = document.getElementById('productMainImg');
    var viewLabelEl = document.getElementById('productViewLabel');
    mount.querySelectorAll('.product-detail__thumb').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (mainImg) {
          var nextSrc = btn.getAttribute('data-gallery-src');
          var nextLabel = btn.getAttribute('data-gallery-label') || '';
          var meta = IMG_META[nextSrc];
          mainImg.src = nextSrc;
          if (meta && meta.sm) {
            mainImg.srcset = meta.sm + ' ' + meta.smW + 'w, ' + nextSrc + ' ' + meta.w + 'w';
            mainImg.width = meta.w;
            mainImg.height = meta.h;
          }
          if (viewLabelEl && nextLabel) viewLabelEl.textContent = nextLabel;
        }
        mount.querySelectorAll('.product-detail__thumb').forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
      });
    });

    var relatedMount = document.getElementById('related-products-grid');
    if (relatedMount) {
      var related = catalog.products.filter(function (p) { return p.slug !== product.slug; }).slice(0, 3);
      relatedMount.innerHTML = related.map(buildProductCardHtml).join('');
    }
  }

  /* ========================================================================
     5. Interactive 5-Stage Product Development Journey
     ======================================================================== */
  function renderDevelopmentJourney() {
    var mount = document.getElementById('dev-journey-mount');
    if (mount && catalog.developmentStages.length) {
      var stages = catalog.developmentStages;
      var activeIdx = 0;

      var selectorHtml = stages.map(function (st, i) {
        return (
          '<button type="button" class="dev-step-btn' + (i === 0 ? ' is-active' : '') + '" data-stage-idx="' + i + '">' +
            '<span class="dev-step-btn__num">' + st.step + '</span>' +
            '<span class="dev-step-btn__label">' + escapeHtml(st.shortTitle) + '</span>' +
          '</button>'
        );
      }).join('');

      var stripHtml = stages.map(function (st, i) {
        return (
          '<button type="button" class="dev-strip-card' + (i === 0 ? ' is-active' : '') + '" data-stage-idx="' + i + '">' +
            '<div class="dev-strip-card__thumb">' + buildResponsiveImg(st.image, st.alt, { sizes: '(max-width: 680px) 46vw, 240px' }) + '</div>' +
            '<div class="dev-strip-card__cap">Stage ' + st.step + '</div>' +
            '<div class="dev-strip-card__title">' + escapeHtml(st.shortTitle) + '</div>' +
          '</button>'
        );
      }).join('');

      mount.innerHTML =
        '<div class="dev-journey__selector" role="tablist" aria-label="Product development stages">' + selectorHtml + '</div>' +
        '<div class="dev-journey__stage" id="devStageView"></div>' +
        '<div class="dev-strip">' + stripHtml + '</div>';

      var stageView = document.getElementById('devStageView');

      var setStage = function (idx) {
        activeIdx = idx;
        var st = stages[idx];
        var delivHtml = st.deliverables.map(function (d) {
          return '<li>' + escapeHtml(d) + '</li>';
        }).join('');

        stageView.innerHTML =
          '<figure class="dev-journey__figure">' +
            buildResponsiveImg(st.image, st.alt, { sizes: '(max-width: 980px) 92vw, 760px' }) +
          '</figure>' +
          '<div class="dev-journey__details">' +
            '<span class="eyebrow eyebrow--light">Stage ' + st.step + ' of 05</span>' +
            '<h3 class="display-md">' + escapeHtml(st.title) + '</h3>' +
            '<p class="lead">' + escapeHtml(st.summary) + '</p>' +
            '<ul class="dev-journey__deliverables">' + delivHtml + '</ul>' +
            '<div style="margin-top:0.5rem;display:flex;gap:1.25rem;align-items:center;">' +
              '<button type="button" class="text-link" id="devPrevBtn" style="color:var(--champagne);">&larr; Previous</button>' +
              '<button type="button" class="text-link" id="devNextBtn" style="color:var(--ivory);">Next Stage &rarr;</button>' +
            '</div>' +
          '</div>';

        mount.querySelectorAll('[data-stage-idx]').forEach(function (el) {
          el.classList.toggle('is-active', Number(el.getAttribute('data-stage-idx')) === idx);
        });

        var prevBtn = document.getElementById('devPrevBtn');
        var nextBtn = document.getElementById('devNextBtn');
        if (prevBtn) prevBtn.addEventListener('click', function () { setStage((activeIdx - 1 + stages.length) % stages.length); });
        if (nextBtn) nextBtn.addEventListener('click', function () { setStage((activeIdx + 1) % stages.length); });
      };

      setStage(0);

      mount.querySelectorAll('[data-stage-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          setStage(Number(btn.getAttribute('data-stage-idx')));
        });
      });
    }

    // Full vertical 5-stage dossier on Materials & Craftsmanship page
    var dossierMount = document.getElementById('dev-dossier-mount');
    if (dossierMount && catalog.developmentStages.length) {
      dossierMount.innerHTML = catalog.developmentStages.map(function (st) {
        var delivHtml = st.deliverables.map(function (d) {
          return '<li style="padding-left:1rem;position:relative;font-size:0.9rem;color:var(--charcoal-soft);"><span style="position:absolute;left:0;color:var(--burgundy);">&mdash;</span>' + escapeHtml(d) + '</li>';
        }).join('');
        return (
          '<article class="dev-dossier__row">' +
            '<div class="dev-dossier__img">' + buildResponsiveImg(st.image, st.alt, { sizes: '(max-width: 980px) 92vw, 680px' }) + '</div>' +
            '<div class="editorial-split__content">' +
              '<span class="eyebrow">Stage ' + st.step + ' / 05</span>' +
              '<h3 class="display-md">' + escapeHtml(st.title) + '</h3>' +
              '<p class="lead">' + escapeHtml(st.summary) + '</p>' +
              '<ul style="display:flex;flex-direction:column;gap:0.55rem;padding-top:1rem;border-top:1px solid var(--hairline);">' + delivHtml + '</ul>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    }
  }

  /* ========================================================================
     6. Management Team Renderer (Luxury Fashion Editorial Spread + Gallery)
     ======================================================================== */
  function buildFounderEditorialMarkup(ceo, eagerPortrait) {
    var paragraphs = (ceo.bioParagraphs || []).map(function (text, idx) {
      var cls = idx === 0
        ? 'founder-editorial__lead'
        : (idx === ceo.bioParagraphs.length - 1 ? 'founder-editorial__closing' : 'founder-editorial__para');
      return '<p class="' + cls + '">' + escapeHtml(text) + '</p>';
    }).join('');

    var firstName = ceo.firstName || ceo.name;
    var restName = ceo.restName || '';

    return (
      '<article class="founder-editorial">' +
        '<header class="founder-editorial__masthead">' +
          '<div class="founder-editorial__role-ribbon">' +
            '<span class="founder-editorial__ornament" aria-hidden="true"></span>' +
            '<span class="founder-editorial__role">' + escapeHtml(ceo.role) + '</span>' +
            '<span class="founder-editorial__ribbon-rule" aria-hidden="true"></span>' +
            '<span class="founder-editorial__maison-mark">Between Us &middot; Maison</span>' +
          '</div>' +
          '<h3 class="founder-editorial__name">' +
            '<span class="founder-editorial__name-primary">' + escapeHtml(firstName) + '</span>' +
            (restName ? ' <span class="founder-editorial__name-accent">' + escapeHtml(restName) + '</span>' : '') +
          '</h3>' +
        '</header>' +
        '<div class="founder-editorial__spread">' +
          '<div class="founder-editorial__stage">' +
            '<div class="founder-editorial__backdrop" aria-hidden="true"></div>' +
            '<div class="founder-editorial__filigree" aria-hidden="true"></div>' +
            '<figure class="founder-editorial__portrait">' +
              buildResponsiveImg(ceo.portrait, ceo.portraitAlt, { eager: !!eagerPortrait, sizes: '(max-width: 980px) 92vw, 560px' }) +
            '</figure>' +
            '<div class="founder-editorial__plinth" aria-hidden="true">' +
              '<span class="founder-editorial__plinth-label">Atelier &amp; Wholesale</span>' +
              '<span class="founder-editorial__plinth-name">' + escapeHtml(ceo.name) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="founder-editorial__narrative">' +
            '<div class="founder-editorial__bridge" aria-hidden="true">' +
              '<span class="founder-editorial__bridge-line"></span>' +
              '<span class="founder-editorial__bridge-caption">Founder\'s Portrait &amp; Story</span>' +
            '</div>' +
            '<div class="founder-editorial__bio">' + paragraphs + '</div>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function buildExecutiveCardMarkup(member, detailed) {
    var copy = detailed ? member.bio : member.summary;
    var tag = detailed
      ? '<span class="exec-card__note">' + escapeHtml(member.editableNameNote) + '</span>'
      : '';
    return (
      '<article class="exec-card">' +
        '<div class="exec-card__frame">' +
          '<div class="exec-card__backdrop" aria-hidden="true"></div>' +
          '<div class="exec-card__portrait">' +
            buildResponsiveImg(member.portrait, member.portraitAlt, { sizes: '(max-width: 680px) 92vw, (max-width: 1180px) 45vw, 300px' }) +
          '</div>' +
          '<div class="exec-card__dept-tab">' + escapeHtml(member.department) + '</div>' +
        '</div>' +
        '<div class="exec-card__body">' +
          '<div class="exec-card__role">' + escapeHtml(member.role) + '</div>' +
          '<h3 class="exec-card__name">' + escapeHtml(member.name) + '</h3>' +
          '<div class="exec-card__rule" aria-hidden="true"></div>' +
          '<p class="exec-card__bio">' + escapeHtml(copy) + '</p>' +
          tag +
        '</div>' +
      '</article>'
    );
  }

  function renderTeamSections() {
    if (!teamData.length) return;
    var ceo = teamData[0];
    var executives = teamData.slice(1);

    // Homepage Leadership Section: Luxury Editorial Founder Spread + Coordinated Secondary Gallery
    var homeTeamMount = document.getElementById('home-team-grid');
    if (homeTeamMount) {
      homeTeamMount.innerHTML =
        buildFounderEditorialMarkup(ceo) +
        '<div class="exec-gallery">' +
          '<div class="exec-gallery__divider">' +
            '<span class="exec-gallery__divider-line" aria-hidden="true"></span>' +
            '<span class="exec-gallery__divider-title">Executive Leadership</span>' +
            '<span class="exec-gallery__divider-line" aria-hidden="true"></span>' +
          '</div>' +
          '<p class="exec-gallery__intro">Four departmental directors guiding operations, creative design, textile development, and international partnerships.</p>' +
          '<div class="exec-gallery__grid">' +
            executives.map(function (m) { return buildExecutiveCardMarkup(m, false); }).join('') +
          '</div>' +
        '</div>';
    }

    // Dedicated Our Team Page: Luxury Editorial Founder Spread + Coordinated Secondary Gallery
    var ceoMount = document.getElementById('team-ceo-feature');
    var execMount = document.getElementById('team-executives-grid');
    if (ceoMount && execMount) {
      ceoMount.innerHTML = buildFounderEditorialMarkup(ceo, true);
      execMount.innerHTML = executives.map(function (m) {
        return buildExecutiveCardMarkup(m, true);
      }).join('');
    }
  }

  /* ========================================================================
     7. Contact Page Structured Mailto Inquiry Composer
     ======================================================================== */
  function initContactComposer() {
    var form = document.getElementById('corporateInquiryForm');
    if (!form) return;

    var params = new URLSearchParams(window.location.search);
    var preDivision = params.get('division');
    var preRef = params.get('ref');

    var divisionSelect = document.getElementById('inqDivision');
    var subjectInput = document.getElementById('inqSubject');
    var feedback = document.getElementById('inquiryFeedback');
    var copyBtn = document.getElementById('copyInquiryBtn');

    if (preDivision && divisionSelect && (preDivision === 'atelier' || preDivision === 'wholesale')) {
      divisionSelect.value = preDivision;
    }
    if (preRef && subjectInput) {
      subjectInput.value = 'Inquiry regarding piece reference ' + preRef;
    }

    function composePayload() {
      var division = divisionSelect ? divisionSelect.value : 'general';
      var name = (document.getElementById('inqName') || {}).value || '';
      var org = (document.getElementById('inqOrg') || {}).value || '';
      var region = (document.getElementById('inqRegion') || {}).value || '';
      var subjectVal = (subjectInput || {}).value || '';
      var details = (document.getElementById('inqDetails') || {}).value || '';

      var divLabel = division === 'atelier'
        ? 'Between Us Atelier (Bespoke)'
        : division === 'wholesale'
          ? 'Between Us Wholesale (Commercial Partnership)'
          : 'Between Us Corporate';

      var fullSubject = divLabel + (subjectVal ? ' — ' + subjectVal : ' — Official Inquiry');
      var bodyLines = [
        'Division: ' + divLabel,
        'Name: ' + name,
        org ? 'Company / Organization: ' + org : null,
        region ? 'Country / Region: ' + region : null,
        '',
        'Inquiry Details:',
        details
      ].filter(function (x) { return x !== null; }).join('\n');

      return {
        division: division,
        subject: fullSubject,
        body: bodyLines,
        href: config.buildInquiryHref({ division: division, subject: fullSubject, body: bodyLines })
      };
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var payload = composePayload();
      if (feedback) {
        feedback.innerHTML =
          '<strong>Email inquiry draft prepared.</strong> Your default mail application should open with your structured ' +
          escapeHtml(payload.subject) + ' message. If it did not open automatically, <a href="' + escapeHtml(payload.href) + '" style="text-decoration:underline;">click here to launch the email draft</a> or copy the summary.';
        feedback.classList.add('is-visible');
      }
      window.location.href = payload.href;
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var payload = composePayload();
        var text = 'Subject: ' + payload.subject + '\n\n' + payload.body;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            if (feedback) {
              feedback.textContent = 'Structured inquiry summary copied to your clipboard.';
              feedback.classList.add('is-visible');
            }
          });
        }
      });
    }
  }

  /* ========================================================================
     8. House Program Switcher, FAQ Accordion & Scroll Reveal Observer
     ======================================================================== */
  function initHouseProgram() {
    var root = document.getElementById('houseProgram');
    if (!root) return;
    var rows = root.querySelectorAll('.house-program__row');
    var img = document.getElementById('houseProgramImg');
    var caption = document.getElementById('houseProgramCaption');

    function activateRow(btn) {
      rows.forEach(function (r) {
        var active = r === btn;
        r.classList.toggle('is-active', active);
        r.setAttribute('aria-selected', String(active));
      });
      var nextSrc = btn.getAttribute('data-house-img');
      var nextAlt = btn.getAttribute('data-house-alt') || '';
      var nextCap = btn.getAttribute('data-house-caption') || '';
      if (img && nextSrc && img.getAttribute('src') !== nextSrc) {
        var meta = IMG_META[nextSrc];
        img.style.opacity = '0.35';
        setTimeout(function () {
          img.setAttribute('src', nextSrc);
          if (meta && meta.sm) {
            img.setAttribute('srcset', meta.sm + ' ' + meta.smW + 'w, ' + nextSrc + ' ' + meta.w + 'w');
            img.setAttribute('width', String(meta.w));
            img.setAttribute('height', String(meta.h));
          }
          img.setAttribute('alt', nextAlt);
          img.style.opacity = '1';
        }, 120);
      }
      if (caption && nextCap) {
        caption.innerHTML = nextCap;
      }
    }

    rows.forEach(function (btn) {
      btn.addEventListener('click', function () { activateRow(btn); });
      btn.addEventListener('mouseenter', function () { activateRow(btn); });
    });
  }

  function initAtelierChronicle() {
    var root = document.getElementById('atelierChronicle');
    if (!root) return;
    var chapters = root.querySelectorAll('.atelier-chapter');
    var img = document.getElementById('atelierChronicleImg');
    var phaseEl = document.getElementById('atelierChroniclePhase');
    var timeEl = document.getElementById('atelierChronicleTime');

    function activateChapter(btn) {
      chapters.forEach(function (c) {
        var active = c === btn;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-selected', String(active));
      });
      var nextSrc = btn.getAttribute('data-chronicle-img');
      var nextAlt = btn.getAttribute('data-chronicle-alt') || '';
      var nextPhase = btn.getAttribute('data-chronicle-phase') || '';
      var nextTime = btn.getAttribute('data-chronicle-time') || '';
      if (img && nextSrc && img.getAttribute('src') !== nextSrc) {
        var meta = IMG_META[nextSrc];
        img.style.opacity = '0.35';
        setTimeout(function () {
          img.setAttribute('src', nextSrc);
          if (meta && meta.sm) {
            img.setAttribute('srcset', meta.sm + ' ' + meta.smW + 'w, ' + nextSrc + ' ' + meta.w + 'w');
            img.setAttribute('width', String(meta.w));
            img.setAttribute('height', String(meta.h));
          }
          img.setAttribute('alt', nextAlt);
          img.style.opacity = '1';
        }, 120);
      }
      if (phaseEl && nextPhase) phaseEl.textContent = nextPhase;
      if (timeEl && nextTime) timeEl.innerHTML = nextTime;
    }

    chapters.forEach(function (btn) {
      btn.addEventListener('click', function () { activateChapter(btn); });
      btn.addEventListener('mouseenter', function () { activateChapter(btn); });
    });
  }

  function initFaqAccordion() {
    var triggers = document.querySelectorAll('.faq-trigger');
    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq-item');
        var isOpen = item.classList.contains('is-open');
        item.classList.toggle('is-open', !isOpen);
        btn.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  function initScrollReveals() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    els.forEach(function (el) { io.observe(el); });
  }

  /* Boot */
  document.addEventListener('DOMContentLoaded', function () {
    renderHeader();
    renderFooter();
    renderCatalogContainers();
    renderProductDetailPage();
    renderDevelopmentJourney();
    renderTeamSections();
    hydrateInquiryLinks();
    initContactComposer();
    initHouseProgram();
    initAtelierChronicle();
    initFaqAccordion();
    initScrollReveals();
  });
})();
