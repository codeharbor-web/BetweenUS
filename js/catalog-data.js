/**
 * BETWEEN US — Maintainable Product Collections & Individual Piece Catalog
 *
 * Corporate presentation catalog only (no e-commerce prices, carts, or checkout).
 * Add, edit, or retire pieces here to update Collections, Homepage Featured works,
 * Division highlights, and Individual Product pages (`product.html?slug=...`).
 */
window.BETWEEN_US_CATALOG = {
  developmentStages: [
    {
      step: '01',
      shortTitle: 'Design Sketches',
      title: 'Original Design Sketches',
      image: 'assets/images/dev-01-sketch.webp',
      alt: 'Hand-drawn watercolor and graphite lingerie design sketches on cotton paper in the Between Us studio',
      summary: 'Every silhouette begins by hand in our studio. Designers explore proportion, neckline architecture, lace placement, and tonal interplay across graphite studies and refined watercolor washes.',
      deliverables: [
        'Original hand-drawn silhouette studies & seasonal direction boards',
        'Proportion mapping for both bespoke anatomy and graded ready-to-wear',
        'Initial neckline, scallop, and drape balance review'
      ]
    },
    {
      step: '02',
      shortTitle: 'Technical Drafts',
      title: 'Technical Design Drafts & Specifications',
      image: 'assets/images/dev-02-techpack.webp',
      alt: 'Architectural front and back technical flat drawings of lingerie construction with calipers and French curve',
      summary: 'Approved concepts are translated into millimeter-accurate flat technical drawings and comprehensive garment specification sheets defining seam allowances, underwire geometry, elastic tension, and size grading.',
      deliverables: [
        'Front, back, and interior construction CAD flats with seam callouts',
        'Bill of materials (BOM) for lace, silk, elastics, and metallic hardware',
        'Precision international size-grading and tolerance charts'
      ]
    },
    {
      step: '03',
      shortTitle: 'Fabric Selection',
      title: 'Fabric & Material Selection',
      image: 'assets/images/dev-03-materials.webp',
      alt: 'Curated ivory, champagne, soft nude pink, and deep burgundy silk and French lace swatches on an oak studio table',
      summary: 'Our sourcing specialists pair each technical draft with certified luxury textiles—22-momme mulberry silk charmeuse, French Leavers and Chantilly lace, silk-modal blends, and skin-gentle hardware.',
      deliverables: [
        'Sensory drape, recovery, and wash-fastness evaluation',
        'Lab-dip color matching to our signature five-tone brand palette',
        'Hypoallergenic hardware and plush-back elastic verification'
      ]
    },
    {
      step: '04',
      shortTitle: 'Prototypes & Samples',
      title: 'Prototype & Sample Development',
      image: 'assets/images/dev-04-prototype.webp',
      alt: 'In-progress couture deep burgundy silk and ivory lace bustier fit sample pinned and hand-basted on a linen mannequin',
      summary: 'Master patternmakers drape initial toiles and construct live fit prototypes. Each piece undergoes iterative pinning, hand-basting, and movement testing to achieve effortless support without rigidity.',
      deliverables: [
        'Mannequin draping and first-fit muslin / silk toile evaluation',
        'Multi-point comfort, strap angle, and band stability adjustments',
        'Pre-production seal sample approval for Atelier or Wholesale runs'
      ]
    },
    {
      step: '05',
      shortTitle: 'Finished Product',
      title: 'Final Finished Lingerie Product',
      image: 'assets/images/dev-05-finished.webp',
      alt: 'Finished ivory mulberry silk slip, pearl-buttoned champagne robe, and French Chantilly lace bralette on honed travertine',
      summary: 'The completed garment reflects restrained luxury inside and out—enclosed French seams, symmetrical lace scalloping, hand-checked tension, and archival presentation ready for private clients or international retail partners.',
      deliverables: [
        '100% piece-by-piece visual, seam, and measurement quality inspection',
        'Atelier private garment presentation or commercial export packaging',
        'Full production archival record for repeat bespoke or seasonal re-orders'
      ]
    }
  ],

  products: [
    {
      slug: 'soie-divoire-atelier-ensemble',
      code: 'BU-AT-01',
      name: "Soie d'Ivoire Silk & Lace Ensemble",
      collection: 'Atelier Signature',
      division: 'atelier',
      divisionLabel: 'Between Us Atelier',
      category: 'Silk Camisole & Robe',
      featured: true,
      heroImage: 'assets/images/products/soie-divoire-front.webp',
      backImage: 'assets/images/products/soie-divoire-back.webp',
      gallery: [
        'assets/images/products/soie-divoire-front.webp',
        'assets/images/products/soie-divoire-back.webp',
        'assets/images/material-lace-silk.webp'
      ],
      summary: 'Bias-cut 22-momme ivory mulberry silk camisole inset with scalloped French Chantilly lace, paired with a fluid champagne silk robe tailored to individual measurements.',
      story: 'Conceived inside our bespoke studio as a study in effortless drape, Soie d\'Ivoire balances weightless bias-cut movement against delicate hand-appliquéd floral lace along the neckline and hem.',
      specs: {
        materials: '100% Grade-6A 22-Momme Mulberry Silk Charmeuse; French Chantilly Lace Trim',
        palette: 'Ivory White (#F5F1EA) & Champagne Beige (#D8C3A5)',
        construction: 'Enclosed French seams, hand-finished lace appliqué, adjustable silk-wrapped straps',
        sizing: 'Individually drafted to private client measurements (Custom Pattern Archive)',
        leadTime: '4–6 weeks including private toile fitting and finishing'
      }
    },
    {
      slug: 'bordeaux-couture-longline-set',
      code: 'BU-AT-02',
      name: 'Bordeaux Couture Longline Set',
      collection: 'Atelier Evening',
      division: 'atelier',
      divisionLabel: 'Between Us Atelier',
      category: 'Longline Bralette & Silk Robe',
      featured: true,
      heroImage: 'assets/images/products/bordeaux-couture-front.webp',
      backImage: 'assets/images/products/bordeaux-couture-back.webp',
      gallery: [
        'assets/images/products/bordeaux-couture-front.webp',
        'assets/images/products/bordeaux-couture-back.webp',
        'assets/images/dev-04-prototype.webp'
      ],
      summary: 'Architectural deep burgundy Leavers lace longline bralette with sculpted tulle support and matching draped mulberry silk kimono robe.',
      story: 'Reflecting our signature Deep Burgundy tone, this couture piece combines structured corset-inspired seaming with sheer floral lace delicacy—providing refined lift while remaining whisper-light on the skin.',
      specs: {
        materials: 'French Leavers Floral Lace, Silk-Lined Power Tulle, 22-Momme Mulberry Silk Robe',
        palette: 'Deep Burgundy (#542B38)',
        construction: 'Flexible silk-encased side boning, hand-placed symmetrical lace motifs',
        sizing: 'Bespoke individual drafting across full cup and ribcage proportions',
        leadTime: '5–6 weeks from private consultation to final garment delivery'
      }
    },
    {
      slug: 'maison-blanc-bridal-trousseau',
      code: 'BU-AT-03',
      name: 'Maison Blanc Bridal Trousseau',
      collection: 'Atelier Bridal',
      division: 'atelier',
      divisionLabel: 'Between Us Atelier',
      category: 'Bridal Slip, Robe & Bralette',
      featured: true,
      heroImage: 'assets/images/products/maison-blanc-front.webp',
      backImage: 'assets/images/products/maison-blanc-back.webp',
      gallery: [
        'assets/images/products/maison-blanc-front.webp',
        'assets/images/products/maison-blanc-back.webp',
        'assets/images/brand-story-craft.webp'
      ],
      summary: 'A curated three-piece bespoke trousseau uniting a bias-cut ivory silk slip gown, pearl-buttoned champagne silk lounge robe, and delicate scalloped lace bralette.',
      story: 'Created for bridal commissions and milestone occasions, Maison Blanc is tailored for quiet elegance—offering discreet custom monogramming, personalized hem lengths, and harmonized ivory-champagne dye lots.',
      specs: {
        materials: '22-Momme Mulberry Silk Satin, Mother-of-Pearl Buttons, Fine Scalloped Lace',
        palette: 'Ivory White (#F5F1EA) & Champagne Beige (#D8C3A5)',
        construction: 'Bias-cut fluid drape, French interior seams, optional hand-embroidered initials',
        sizing: 'Custom individual sizing with optional bridal gown under-layer fit alignment',
        leadTime: '4–7 weeks depending on customization and monogramming scope'
      }
    },
    {
      slug: 'atelier-corset-bustier-archive',
      code: 'BU-AT-04',
      name: 'Atelier Sculpted Silk Bustier',
      collection: 'Atelier Couture',
      division: 'atelier',
      divisionLabel: 'Between Us Atelier',
      category: 'Bespoke Bustier Corset',
      featured: false,
      heroImage: 'assets/images/products/atelier-bustier-front.webp',
      backImage: 'assets/images/products/atelier-bustier-back.webp',
      gallery: [
        'assets/images/products/atelier-bustier-front.webp',
        'assets/images/products/atelier-bustier-back.webp',
        'assets/images/dev-01-sketch.webp'
      ],
      summary: 'Hand-draped couture bustier crafted in deep burgundy silk charmeuse and heirloom ivory French lace with tailored internal channel architecture.',
      story: 'An exemplar of traditional European corsetry refined for contemporary comfort. Each panel is basted on a bespoke form, verified for posture and breathability, and hand-trimmed with scalloped ivory lace.',
      specs: {
        materials: 'Heavyweight Mulberry Silk Charmeuse, Ivory French Lace, Cotton Coutille Lining',
        palette: 'Deep Burgundy (#542B38) & Ivory White (#F5F1EA)',
        construction: 'Multi-panel princess seaming, spiral-flex channels, silk-covered hook closures',
        sizing: 'Strictly bespoke custom pattern creation per client',
        leadTime: '6–8 weeks including structured intermediate toile fitting'
      }
    },
    {
      slug: 'essence-form-modal-lounge-line',
      code: 'BU-WH-01',
      name: 'Essence & Form Seamless Series',
      collection: 'Wholesale Core',
      division: 'wholesale',
      divisionLabel: 'Between Us Wholesale',
      category: 'Everyday Intimates & Lounge',
      featured: true,
      heroImage: 'assets/images/products/essence-form-front.webp',
      backImage: 'assets/images/products/essence-form-back.webp',
      gallery: [
        'assets/images/products/essence-form-front.webp',
        'assets/images/products/essence-form-back.webp',
        'assets/images/wholesale-line-sheet.webp'
      ],
      summary: 'Commercial ready-to-wear soft-sculpted bralettes and coordinating lounge layers engineered in breathable silk-modal blends for consistent multi-season sell-through.',
      story: 'Designed for international specialty boutiques and luxury department stores, Essence & Form delivers clean architectural lines, dependable size grading, and tactile everyday softness across core tonal palettes.',
      specs: {
        materials: 'Austrian Micro-Modal & Silk Blend (92% Modal/Silk, 8% Elastane), Brushed Soft Band',
        palette: 'Soft Nude Pink (#D9BDB5), Ivory White (#F5F1EA), Charcoal (#292626)',
        construction: 'Clean bonded edges, darted ergonomic cups, tagless heat-sealed care markings',
        sizing: 'Standard Wholesale Graded Run: XS–XL / EU 70–85 (A–D) with custom curve ratios',
        leadTime: 'Sampling 14–21 days; Bulk commercial delivery 45–60 days'
      }
    },
    {
      slug: 'lumiere-champagne-lace-series',
      code: 'BU-WH-02',
      name: 'Lumière Floral Lace Collection',
      collection: 'Wholesale Seasonal',
      division: 'wholesale',
      divisionLabel: 'Between Us Wholesale',
      category: 'Ready-to-Wear Lace Lingerie',
      featured: true,
      heroImage: 'assets/images/products/lumiere-lace-front.webp',
      backImage: 'assets/images/products/lumiere-lace-back.webp',
      gallery: [
        'assets/images/products/lumiere-lace-front.webp',
        'assets/images/products/lumiere-lace-back.webp',
        'assets/images/dev-02-techpack.webp'
      ],
      summary: 'Refined champagne floral stretch-lace bralettes, matching briefs, and draped crepe robes designed for cohesive boutique merchandising.',
      story: 'Lumière bridges couture aesthetics and commercial scalability—utilizing finely engineered floral stretch lace that retains its crisp botanical motif across a comprehensive wholesale size spectrum.',
      specs: {
        materials: 'Fine Floral Stretch Lace, Breathable Mesh Cup Lining, Silk-Crepe Layering Robe',
        palette: 'Champagne Beige (#D8C3A5), Ivory White (#F5F1EA), Deep Burgundy (#542B38)',
        construction: 'Precision-graded underband elastic, brushed champagne-gold adjusters',
        sizing: 'Commercial Graded Run: XS–XL / Band 70–90, Cup A–E',
        leadTime: 'Ready-to-order seasonal allocation or 50–65 days custom color bulk'
      }
    },
    {
      slug: 'palette-capsule-commercial-assortment',
      code: 'BU-WH-03',
      name: 'Signature Five-Tone Commercial Capsule',
      collection: 'Wholesale Assortment',
      division: 'wholesale',
      divisionLabel: 'Between Us Wholesale',
      category: 'Full-Range Wholesale Program',
      featured: true,
      heroImage: 'assets/images/products/charcoal-capsule-front.webp',
      backImage: 'assets/images/products/charcoal-capsule-back.webp',
      gallery: [
        'assets/images/products/charcoal-capsule-front.webp',
        'assets/images/products/charcoal-capsule-back.webp',
        'assets/images/wholesale-line-sheet.webp'
      ],
      summary: 'A turnkey multi-SKU commercial assortment spanning silk camisoles, lace bralettes, tailored sleepwear, and everyday briefs across five coordinated hues.',
      story: 'Engineered for international distributors, multi-brand luxury retailers, and hospitality partners seeking an elevated, unified intimate apparel presentation with flexible ODM and private-label support.',
      specs: {
        materials: '19–22 Momme Mulberry Silk, Fine Floral Lace, Combed Micro-Modal Jersey',
        palette: 'Full Brand Palette: Ivory, Champagne, Soft Nude Pink, Deep Burgundy, Charcoal',
        construction: 'ISO-aligned AQL 2.5 commercial QC inspection, custom hangtag & packaging options',
        sizing: 'Full International Conversion Matrix (EU / UK / US / JP)',
        leadTime: 'Line sheet review immediate; seasonal bulk production 50–70 days'
      }
    }
  ]
};
