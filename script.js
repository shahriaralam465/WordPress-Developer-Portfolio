(() => {
  'use strict';

  const ICONS = {
    wp: {
      label: 'WordPress',
      cls: 'wp',
      svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-8.5 10a8.5 8.5 0 0 1 .7-3.4l3.9 10.6A8.5 8.5 0 0 1 3.5 12zm8.5 8.5a8.5 8.5 0 0 1-2.4-.35l2.55-7.4 2.6 7.15a.8.8 0 0 0 .1.18A8.5 8.5 0 0 1 12 20.5zm1.16-12.5c.51-.03.97-.08.97-.08.46-.05.4-.72-.06-.7 0 0-1.38.11-2.27.11-.84 0-2.25-.11-2.25-.11-.46-.03-.52.67-.06.7 0 0 .43.05.89.08l1.33 3.64-1.87 5.6L7.02 8c.51-.03.97-.08.97-.08.46-.05.4-.72-.06-.7 0 0-1.38.11-2.27.11h-.55A8.5 8.5 0 0 1 18 5.95a2.1 2.1 0 0 0-1.57.68 2.27 2.27 0 0 0-.62 1.56c0 .7.4 1.3.82 1.98.32.56.7 1.28.7 2.32 0 .72-.28 1.55-.64 2.71l-.84 2.81-3.04-9.03zm4.74 11.4 2.58-7.46c.48-1.2.64-2.16.64-3.01 0-.31-.02-.6-.06-.87A8.47 8.47 0 0 1 17.9 19.4z"/></svg>'
    },
    jet: {
      label: 'JetEngine',
      cls: 'jet',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'
    },
    acf: {
      label: 'ACF / CPT',
      cls: 'acf',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H6a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h2"/><path d="M16 3h2a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2 2 2 0 0 0-2 2v5a2 2 0 0 1-2 2h-2"/></svg>'
    },
    el: {
      label: 'Elementor',
      cls: 'el',
      svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 4h3v16H4V4zm6 0h10v3H10V4zm0 6.5h10v3H10v-3zM10 17h10v3H10v-3z"/></svg>'
    },
    ai: {
      label: 'AI Features',
      cls: 'ai',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/></svg>'
    },
    woo: {
      label: 'WooCommerce',
      cls: 'woo',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>'
    },
    code: {
      label: 'Custom Code',
      cls: 'acf',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'
    }
  };

  const PROJECTS = [
    {
      id: 'plancheckpro',
      title: 'PlanCheckPro.AI',
      subtitle: 'Architectural AI SaaS Platform',
      category: 'ai',
      categoryLabel: 'AI & SaaS',
      domain: 'plancheckpro.ai',
      url: 'https://plancheckpro.ai/',
      image: 'assets/projects/plancheckpro-1.jpg',
      layers: ['assets/projects/plancheckpro-3.jpg', 'assets/projects/plancheckpro-2.jpg', 'assets/projects/plancheckpro-1.jpg'],
      accent: '#3b82f6',
      highlights: [
        'AI Code Compliance Landing UX',
        'Interactive Plan Review Workflow',
        'Custom WordPress + Elementor Pro'
      ],
      tools: ['ai', 'wp', 'el', 'code'],
      summary: 'Architectural AI SaaS platform helping engineering and architecture firms automate building-code plan checks.',
      overview: 'Built the marketing and onboarding web platform for PlanCheckPro.AI, translating complex architectural code compliance (NEC, NFPA, ADA) into a clear B2B SaaS journey.',
      challenge: 'Architecture firms struggled to quickly grasp how AI drawing review integrates into their permitting workflow, and the site needed credible B2B metrics alongside instant demo access.',
      solution: 'Engineered a high-contrast dark SaaS interface on WordPress & Elementor Pro with clear compliance workflow walkthroughs, pricing clarity, custom CSS polish, and low-friction trial CTAs.',
      scope: [
        'Full WordPress SaaS landing architecture & responsive dark UI',
        'Interactive "See How It Works" step-by-step product explanation',
        'Custom CTA routing for AI portal login & free access onboarding',
        'SEO metadata, cookie consent styling, and Core Web Vitals optimization'
      ]
    },
    {
      id: 'zytocore',
      title: 'ZytoCore AI',
      subtitle: 'AI-Driven Longevity Platform',
      category: 'ai',
      categoryLabel: 'AI & HealthTech',
      domain: 'zytocore.com',
      url: 'https://zytocore.com/',
      image: 'assets/projects/zytocore-1.jpg',
      layers: ['assets/projects/zytocore-3.jpg', 'assets/projects/zytocore-2.jpg', 'assets/projects/zytocore-1.jpg'],
      accent: '#10b981',
      highlights: [
        'Digital Twin Dashboard Visuals',
        'Early-Access Conversion Funnel',
        'AI HealthTech Editorial System'
      ],
      tools: ['ai', 'wp', 'el', 'code'],
      summary: 'Proactive AI healthspan & biological-age platform designed to capture early-access waitlist signups.',
      overview: 'Designed and developed the flagship web launch for ZytoCore, an AI longevity startup focused on biological age decoding and continuous health telemetry.',
      challenge: 'Needed to visualize an abstract AI "Digital Twin" healthscore cleanly without shipping a heavy web app, while driving high early-access conversion on mobile.',
      solution: 'Crafted custom floating metric cards ("Healthspan Score 94%", "Biological Age 34 yrs") layered seamlessly inside Elementor & WordPress with crisp editorial typography.',
      scope: [
        'Custom Digital Twin UI card widgets & layered visual hierarchy',
        'Waitlist / invitation-only signup funnel integrated cleanly in the hero',
        'Editorial contrast system tuned for biotech credibility',
        'Responsive tablet/mobile adaptation without layout overflow'
      ]
    },
    {
      id: 'backline',
      title: 'Backline Services',
      subtitle: 'JetEngine Equipment & Catalog',
      category: 'agency',
      categoryLabel: 'JetEngine · Catalog',
      domain: 'backline.com',
      url: 'https://www.backline.com/',
      image: 'assets/projects/backline-1.jpg',
      layers: ['assets/projects/backline-3.jpg', 'assets/projects/backline-2.jpg', 'assets/projects/backline-1.jpg'],
      accent: '#a855f7',
      highlights: [
        'JetEngine Custom Post Types',
        'WooCommerce Rental Architecture',
        'Dynamic Inventory Showcase'
      ],
      tools: ['jet', 'woo', 'wp', 'el'],
      summary: 'Music equipment & touring gear catalog built with JetEngine custom post types and WooCommerce.',
      overview: 'Engineered a dynamic musical equipment and musician services platform for Backline Musician Services Inc., supporting categorized touring gear discovery and inquiries.',
      challenge: 'Large inventories of audio, stage, and backline instruments become impossible to maintain using static pages and lead to slow database queries.',
      solution: 'Implemented structured WordPress Custom Post Types & custom fields with JetEngine paired with WooCommerce, enabling modular gear listings and fast filtered browsing.',
      scope: [
        'JetEngine Custom Post Types & custom metadata fields for gear',
        'WooCommerce catalog integration & quote/booking readiness',
        'Full-bleed event presentation & categorized instrument pages',
        'Maintainable backend so studio staff can add equipment quickly'
      ]
    },
    {
      id: 'stradale-adventure',
      title: 'Stradale Adventure',
      subtitle: 'Self-Drive 4×4 Expedition Booking',
      category: 'lifestyle',
      categoryLabel: 'Travel & Booking',
      domain: 'stradaleadventure.com',
      url: 'https://stradaleadventure.com/',
      image: 'assets/projects/stradale-1.jpg',
      layers: ['assets/projects/stradale-3.jpg', 'assets/projects/stradale-2.jpg', 'assets/projects/stradale-1.jpg'],
      accent: '#c29b61',
      highlights: [
        'Custom Tour & Route Filtering',
        'Structured Booking & Inquiry Flows',
        'WooCommerce & Elementor Pro'
      ],
      tools: ['wp', 'el', 'woo', 'code'],
      summary: 'Responsive travel booking platform for curated Morocco 4×4 expeditions with structured tour listings and inquiry flows.',
      overview: 'Designed and developed the travel booking experience for Stradale Adventure, presenting multi-day self-drive expedition itineraries with effortless route search.',
      challenge: 'Self-drive adventure travelers need transparent trip clarity, safety support details, and fast tour search across regions before requesting a custom expedition.',
      solution: 'Engineered a responsive WordPress + Elementor Pro & WooCommerce architecture featuring quick tour/date filtering, clear booking CTAs, and optimized imagery.',
      scope: [
        'End-to-end travel booking & expedition listing architecture',
        'Interactive trip search bar, destination filters & clear CTAs',
        'Optimized high-resolution visual templates across devices',
        'Streamlined inquiry & custom itinerary request flows'
      ]
    },
    {
      id: 'ahamarketing',
      title: 'Aha! Marketing Co.',
      subtitle: 'Brand & Consumer Strategy Agency',
      category: 'agency',
      categoryLabel: 'Agency & Strategy',
      domain: 'ahamarketingco.com.au',
      url: 'https://ahamarketingco.com.au/',
      image: 'assets/projects/ahamarketing-1.jpg',
      layers: ['assets/projects/ahamarketing-3.jpg', 'assets/projects/ahamarketing-2.jpg', 'assets/projects/ahamarketing-1.jpg'],
      accent: '#0d9488',
      highlights: [
        'Editorial Agency Storytelling',
        'SEO-Structured Service Pages',
        'Custom Responsive CSS Polish'
      ],
      tools: ['wp', 'el', 'code'],
      summary: 'Editorial marketing consultancy website in Australia pairing confident serif typography with strategy case flows.',
      overview: 'Developed the digital presence for Aha! Marketing Co., an Australian consumer-insight and brand strategy consultancy.',
      challenge: 'Needed an agency landing experience that stands apart from generic SaaS templates by putting editorial storytelling and human connection front and center.',
      solution: 'Crafted an expressive serif + sans-serif hero composition with clear service routing, clean SEO hierarchy, and responsive typography across all viewports.',
      scope: [
        'Custom responsive WordPress & Elementor agency website',
        'Editorial hero typography & balanced full-bleed photography',
        'Conversion paths for strategy consultations & service discovery',
        'Technical on-page SEO hierarchy and fast asset delivery'
      ]
    },
    {
      id: 'wec-global',
      title: 'World Economic Council',
      subtitle: 'Global Leadership & Investor Network',
      category: 'finance',
      categoryLabel: 'Global Council',
      domain: 'wec.global',
      url: 'https://wec.global/',
      image: 'assets/projects/wecglobal-1.jpg',
      layers: ['assets/projects/wecglobal-3.jpg', 'assets/projects/wecglobal-2.jpg', 'assets/projects/wecglobal-1.jpg'],
      accent: '#be123c',
      highlights: [
        'Executive Membership Funnels',
        'Chapters, Events & News Hub',
        'Structured CPT Architecture'
      ],
      tools: ['wp', 'el', 'acf', 'code'],
      summary: 'International consortium platform organizing global summits, chapter leadership, and executive membership applications.',
      overview: 'Built the web platform for the World Economic Council (WEC), connecting business leaders, investors, and decision-makers across global chapters and summits.',
      challenge: 'Organizing chapters, leadership profiles, news, events, and institutional membership tracks required clean relational structure and executive authority.',
      solution: 'Implemented organized WordPress post types and modular Elementor templates powering Leadership, Chapters, Events, News, and the membership application funnel.',
      scope: [
        'Multi-section executive portal covering Leadership, Chapters & Events',
        'Three-pillar service strip (Consultation, Accompaniment, Representation)',
        'Direct executive membership application routing',
        'Cross-device responsiveness & institutional typography'
      ]
    },
    {
      id: 'taylordahl',
      title: 'Dahl Family Law',
      subtitle: 'Tennessee Multi-Office Law Firm',
      category: 'finance',
      categoryLabel: 'Corporate & Legal',
      domain: 'taylordahllaw.com',
      url: 'https://taylordahllaw.com/',
      image: 'assets/projects/taylordahl-1.jpg',
      layers: ['assets/projects/taylordahl-3.jpg', 'assets/projects/taylordahl-2.jpg', 'assets/projects/taylordahl-1.jpg'],
      accent: '#7c3aed',
      highlights: [
        'Attorney & Office CPT Structure',
        'Multi-Location Service Grids',
        'Trust Metrics & Booking CTAs'
      ],
      tools: ['wp', 'acf', 'el', 'code'],
      summary: 'Warm, credible legal firm site featuring multi-office locations, attorney profiles, and clear consultation CTAs.',
      overview: 'Built a client-focused WordPress site for Dahl Family Law serving Nashville, Clarksville, and surrounding Tennessee & Kentucky jurisdictions.',
      challenge: 'Legal prospects need immediate clarity on jurisdiction coverage, attorney credentials, and transparent consultation options without cold legalese.',
      solution: 'Structured custom Attorney and Location views alongside prominent 4.8★ trust signals, clean service area grids, and instant phone/booking CTAs.',
      scope: [
        'Attorney directory & multi-location office pages (Nashville & Clarksville)',
        'County-level local SEO service area grids (TN & KY)',
        'Trust bar metrics (4.8★ Google Rating, 140+ Reviews)',
        'Accessible contrast & mobile consultation conversion flow'
      ]
    },
    {
      id: 'dosa-house',
      title: 'Dosa House',
      subtitle: 'Dartford Dining & Reservations',
      category: 'lifestyle',
      categoryLabel: 'Hospitality',
      domain: 'dosahouse.co.uk',
      url: 'https://dosahouse.co.uk/',
      image: 'assets/projects/dosahouse-1.jpg',
      layers: ['assets/projects/dosahouse-3.jpg', 'assets/projects/dosahouse-2.jpg', 'assets/projects/dosahouse-1.jpg'],
      accent: '#ea580c',
      highlights: [
        'Mobile-First Digital Menus',
        'Table Booking & Ordering Flow',
        'Compressed WebP Asset Pipeline'
      ],
      tools: ['wp', 'el', 'woo'],
      summary: 'Warm, appetite-driven UK restaurant website with mobile menu discovery and instant table reservations.',
      overview: 'Designed and developed the official website for Dosa House, an authentic South Indian & Sri Lankan restaurant in Dartford, UK.',
      challenge: 'Most restaurant visitors browse on smartphones on 4G and quickly abandon sites with heavy PDF menus or confusing reservation buttons.',
      solution: 'Built a fast, mobile-first WordPress & Elementor experience with native responsive menus, one-tap table reservations, and compressed WebP food imagery.',
      scope: [
        'Responsive restaurant branding & structured dish showcase',
        'Mobile-optimized digital menu replacing slow PDF downloads',
        'Table booking CTAs, opening times & location map integration',
        'WebP image compression for sub-2s mobile loads'
      ]
    },
    /* --- NEXT 8 REVEALED VIA HALF-PEEK + LOAD MORE --- */
    {
      id: 'uniquemed',
      title: 'Unique Medical Tech',
      subtitle: 'Hospital Hygiene MedTech Tools',
      category: 'lifestyle',
      categoryLabel: 'MedTech & B2B',
      domain: 'uniquemedicaltech.com',
      url: 'https://uniquemedicaltech.com/',
      image: 'assets/projects/uniquemed-1.jpg',
      layers: ['assets/projects/uniquemed-3.jpg', 'assets/projects/uniquemed-2.jpg', 'assets/projects/uniquemed-1.jpg'],
      accent: '#0284c7',
      highlights: [
        'Product Spotlight Product Showcase',
        'Hospital Procurement Benefit Flow',
        'Clean B2B Medical Landing UI'
      ],
      tools: ['wp', 'el', 'code'],
      summary: 'B2B medical hardware site presenting infection-control tools clearly for hospital procurement teams.',
      overview: 'Built a focused MedTech product launch site for Unique Medical Tech LLC showcasing clinical hygiene devices such as the UTI Bloker.',
      challenge: 'Communicating technical infection-reduction specifications and workflow efficiency quickly to busy clinical buyers.',
      solution: 'Created a modern layered product hero framing hardware details alongside bulleted clinical outcomes, FAQs, and B2B inquiry CTAs.',
      scope: [
        'Product-centric hero presentation with floating spec callouts',
        'Key benefits, clinical advantages & accordion FAQ modules',
        'Clean medical palette with crisp legible copy',
        'Direct procurement contact flow'
      ]
    },
    {
      id: 'k2-agri',
      title: 'K2 Agri Australia',
      subtitle: 'AgriTech & Dairy Farm Management',
      category: 'agency',
      categoryLabel: 'AgriTech & B2B',
      domain: 'k2agri.com.au',
      url: 'https://k2agri.com.au/',
      image: 'assets/projects/k2agri-1.jpg',
      layers: ['assets/projects/k2agri-3.jpg', 'assets/projects/k2agri-2.jpg', 'assets/projects/k2agri-1.jpg'],
      accent: '#059669',
      highlights: [
        'Equipment & Nutrition Catalog',
        'Farm Acquisition & Consulting Flow',
        'Responsive Elementor & ACF Build'
      ],
      tools: ['wp', 'el', 'acf', 'code'],
      summary: 'Australian agricultural consulting & dairy farm equipment showcase built with structured service tabs and partner strips.',
      overview: 'Crafted a modern WordPress presence for K2 Agri in Australia covering dairy nutrition consulting, exoskeleton farm equipment (Skelex 360), and farm brokerage.',
      challenge: 'Primary producers needed fast mobile access to diverse offerings—from nutrition advisory to hardware specs and international farm purchase inquiries.',
      solution: 'Structured clean interactive tabs, floating product feature cards, and partner ecosystems powered by custom Elementor & ACF sections.',
      scope: [
        'AgriTech landing architecture with equipment & consulting splits',
        'Interactive About/Founder/Mission tabs & partner logo showcase',
        'High-contrast outdoor photography paired with clean CTAs',
        'Technical SEO & responsive mobile optimization'
      ]
    },
    {
      id: 'cis-ltd',
      title: 'CIS Ltd',
      subtitle: 'Enterprise Care Delivery Portal',
      category: 'finance',
      categoryLabel: 'Corporate',
      domain: 'cis-ltd.org',
      url: 'https://cis-ltd.org/',
      image: 'assets/projects/cisltd-1.jpg',
      layers: ['assets/projects/cisltd-3.jpg', 'assets/projects/cisltd-2.jpg', 'assets/projects/cisltd-1.jpg'],
      accent: '#2563eb',
      highlights: [
        'Custom Enterprise Branding',
        'Iterative Stakeholder Collaboration',
        'Hardened CMS Handoff'
      ],
      tools: ['wp', 'el', 'code'],
      summary: 'Corporate care-delivery website shaped through close stakeholder collaboration and clean CMS editing.',
      overview: 'Partnered with CIS Ltd leadership to launch a credible corporate portal highlighting care delivery standards and client services.',
      challenge: 'Stakeholders had evolving copy and structural requests during review rounds requiring fast, clean architectural updates.',
      solution: 'Engineered modular Elementor & WordPress components that made rapid design iterations painless and resulted in a 5-star client endorsement.',
      scope: [
        'Corporate visual hierarchy & clean service structure',
        'Rapid iterative stakeholder feedback implementation',
        'WordPress security hardening & backup hygiene',
        'Straightforward editor experience for internal staff'
      ]
    },
    {
      id: 'tx-accountants',
      title: 'TX Accountants Ltd',
      subtitle: 'Fixed-Fee UK Tax & Accountancy',
      category: 'finance',
      categoryLabel: 'Accounting & Tax',
      domain: 'txaccountants.co.uk',
      url: 'https://txaccountants.co.uk/',
      image: 'assets/projects/txaccountants-1.jpg',
      layers: ['assets/projects/txaccountants-3.jpg', 'assets/projects/txaccountants-2.jpg', 'assets/projects/txaccountants-1.jpg'],
      accent: '#0284c7',
      highlights: [
        'UK Tax Package Architecture',
        'Onboarding & Quote Funnels',
        'SEO-Ready WordPress System'
      ],
      tools: ['wp', 'el', 'code'],
      summary: 'UK accountancy website organizing fixed-fee tax and bookkeeping services for small businesses.',
      overview: 'Developed the production website for TX Accountants Ltd, helping UK business owners compare fixed-fee accounting packages cleanly.',
      challenge: 'Tax services often read overly dense; the firm needed approachable copy packaging and clear client onboarding triggers.',
      solution: 'Structured service comparison layouts, transparent pricing clarity, and direct quote forms built cleanly on WordPress & Elementor Pro.',
      scope: [
        'Service landing pages across corporate tax, payroll & VAT',
        'Client consultation funnel & structured contact routing',
        'Yoast/on-page SEO hierarchy for UK regional search',
        'Full mobile & tablet breakpoint QA'
      ]
    },
    {
      id: 'apex-securite',
      title: 'Apex Sécurité',
      subtitle: '24/7 Commercial Security Agency',
      category: 'finance',
      categoryLabel: 'Security & B2B',
      domain: 'apexsecurite.ca',
      url: 'https://apexsecurite.ca/',
      image: 'assets/projects/apexsecurite-1.jpg',
      layers: ['assets/projects/apexsecurite-3.jpg', 'assets/projects/apexsecurite-2.jpg', 'assets/projects/apexsecurite-1.jpg'],
      accent: '#18181b',
      highlights: [
        'Bilingual/French Editorial Hierarchy',
        '24/7 Emergency Dispatch CTAs',
        'Client Portal & Quote Routing'
      ],
      tools: ['wp', 'el', 'acf', 'code'],
      summary: 'Canadian private security portal built for municipal patrols, site monitoring, and event security quotes.',
      overview: 'Engineered a bold editorial WordPress platform for Apex Sécurité across Québec, Lévis, Trois-Rivières, and Lanaudière.',
      challenge: 'Commercial property managers and municipalities need instant 24/7 dispatch access alongside clear client portal navigation.',
      solution: 'Created high-contrast editorial typography paired with tri-panel operational photography, prominent 24/7 hotline blocks, and structured quote forms.',
      scope: [
        'Editorial B2B layout for commercial & municipal security lines',
        'Direct client portal links & 24/7 phone conversion bar',
        'Regional service coverage & career sections via ACF',
        'Mobile-first performance & clean French typography'
      ]
    },
    {
      id: 'solyto',
      title: 'Solyto Storefront',
      subtitle: 'Modern E-Commerce Experience',
      category: 'ai',
      categoryLabel: 'E-Commerce & Web',
      domain: 'solyto.com',
      url: 'https://solyto.com/',
      image: 'assets/projects/solyto-1.jpg',
      layers: ['assets/projects/solyto-3.jpg', 'assets/projects/solyto-2.jpg', 'assets/projects/solyto-1.jpg'],
      accent: '#2563eb',
      highlights: [
        'Modern Storefront Architecture',
        'Category & Collection Merchandising',
        'Fast Mobile Checkout Flow'
      ],
      tools: ['woo', 'code', 'wp'],
      summary: 'High-contrast modern eCommerce platform featuring category carousels, visual collections, and streamlined cart flows.',
      overview: 'Built a conversion-focused eCommerce storefront experience for Solyto.com featuring multi-slice hero merchandising and instant category navigation.',
      challenge: 'Large multi-category consumer catalogs quickly feel cluttered on mobile unless collection discovery and product search stay effortless.',
      solution: 'Structured prominent category tiles, fast search bars, clean cart routing, and responsive layout components engineered for speedy browsing.',
      scope: [
        'Full storefront grid architecture & diagonal hero merchandising',
        'Quick category discovery, live search & mobile drawer navigation',
        'Lightweight markup tuned for fast First Contentful Paint',
        'Cross-browser responsive verification'
      ]
    },
    {
      id: 'lemuria',
      title: 'Lemuria',
      subtitle: 'Editorial Wellness & Brand Experience',
      category: 'lifestyle',
      categoryLabel: 'Wellness & Brand',
      domain: 'lemuria.ca',
      url: 'https://lemuria.ca/home',
      image: 'assets/projects/lemuria-1.jpg',
      layers: ['assets/projects/lemuria-3.jpg', 'assets/projects/lemuria-2.jpg', 'assets/projects/lemuria-1.jpg'],
      accent: '#d97706',
      highlights: [
        'Editorial Brand Aesthetics',
        'Treatment & Service Highlight Grids',
        'Responsive Image Choreography'
      ],
      tools: ['wp', 'el', 'code'],
      summary: 'Serene wellness brand website combining editorial serif typography with structured treatment booking flows.',
      overview: 'Built an expressive minimalist wellness website for Lemuria.ca balancing high-craft brand marks with calm navigation.',
      challenge: 'Minimalist editorial layouts depend on exact grid symmetry and zero layout shift while loading custom gold-accent branding.',
      solution: 'Implemented disciplined grid borders, calm neutral surfaces, custom responsive breakpoints, and crisp typography pacing across desktop and mobile.',
      scope: [
        'Editorial treatment grid layout & serene visual hierarchy',
        'Custom responsive CSS & zero cumulative layout shift',
        'Balanced whitespace & minimalist typography system',
        'Full mobile & tablet QA'
      ]
    },
    {
      id: 'carebridge',
      title: 'CareBridge Medical Clinic',
      subtitle: 'Modern Wound Care & Telehealth',
      category: 'lifestyle',
      categoryLabel: 'Health & Clinic',
      domain: 'carebridgeclinic.com',
      url: 'https://carebridgeclinic.com/',
      image: 'assets/projects/carebridge-1.jpg',
      layers: ['assets/projects/carebridge-3.jpg', 'assets/projects/carebridge-2.jpg', 'assets/projects/carebridge-1.jpg'],
      accent: '#0284c7',
      highlights: [
        'Appointment & Emergency Flow',
        'Clinical Services Grid UI',
        'Patient-First Healthcare Layout'
      ],
      tools: ['wp', 'el', 'acf', 'code'],
      summary: 'Full-service medical clinic website showcasing telehealth, wound care treatments, and fast appointment booking.',
      overview: 'Designed and developed the modern clinic platform for CareBridge Wound Care, organizing clinical specialties, hours, and telehealth booking.',
      challenge: 'Patients seeking urgent wound care or telehealth appointments needed clear service descriptions, opening hours, and immediate call/booking paths.',
      solution: 'Built a clean clinical WordPress & Elementor Pro architecture featuring instant appointment CTAs, structured medical treatment cards, and crisp trust layouts.',
      scope: [
        'Hero appointment funnel with opening-hours & emergency contact card',
        'Modular service cards for skin grafts, telehealth & wound treatments',
        'Humane patient photography balance & high-contrast readable typography',
        'Mobile-first healthcare booking UX across breakpoints'
      ]
    }
  ];

  const PROJECTS_BY_ID = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

  const root = document.documentElement;
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  // 1. Theme Persistence & System Preference Sync (Dark default)
  const THEME_STORAGE_KEY = 'portfolio-v3-theme';
  const lightMediaQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;

  function resolveInitialTheme() {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    if (lightMediaQuery && lightMediaQuery.matches) return 'light';
    return 'dark';
  }

  root.setAttribute('data-theme', resolveInitialTheme());

  lightMediaQuery?.addEventListener('change', (ev) => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (!saved) {
      root.setAttribute('data-theme', ev.matches ? 'light' : 'dark');
    }
  });

  themeToggleBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem(THEME_STORAGE_KEY, next);
  });

  // 2. Scroll Progress & Active Section Nav
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function updateScrollUI() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (scrollProgressBar) {
      scrollProgressBar.style.width = `${progress}%`;
    }

    let currentId = '';
    for (const sec of sections) {
      const top = sec.offsetTop - 150;
      if (scrollTop >= top) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      const target = link.getAttribute('href')?.slice(1);
      link.classList.toggle('is-active', target === currentId);
    });
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // 3. Single-Line Typewriter Clip Animation (Zero Reflow)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroTerms = ['JetEngine', 'WordPress', 'Crocoblock', 'ACF Pro', 'AI Plugins'];
  const aboutTerms = ['JetEngine', 'AI Plugins', 'Crocoblock', 'WordPress'];
  const kineticEl = document.getElementById('kineticWord');
  const aboutSkillEl = document.getElementById('aboutSkillCycle');

  function runTypewriter(el, words, startOffset = 0) {
    if (!el || !words.length) return;
    if (reducedMotion) {
      el.textContent = words[0];
      return;
    }

    let wordIdx = startOffset % words.length;
    let charIdx = words[wordIdx].length;
    let deleting = false;

    function tick() {
      const target = words[wordIdx];
      if (!deleting) {
        if (charIdx < target.length) {
          charIdx += 1;
          el.textContent = target.slice(0, charIdx);
          setTimeout(tick, 68);
        } else {
          deleting = true;
          setTimeout(tick, 1800);
        }
      } else {
        if (charIdx > 1) {
          charIdx -= 1;
          el.textContent = target.slice(0, charIdx);
          setTimeout(tick, 38);
        } else {
          deleting = false;
          wordIdx = (wordIdx + 1) % words.length;
          el.textContent = words[wordIdx].slice(0, 1);
          charIdx = 1;
          setTimeout(tick, 180);
        }
      }
    }

    el.textContent = words[wordIdx];
    setTimeout(() => {
      deleting = true;
      tick();
    }, 1800);
  }

  runTypewriter(kineticEl, heroTerms, 0);
  runTypewriter(aboutSkillEl, aboutTerms, 1);

  // 3B. Infinite Smooth Testimonial Carousel (Verified Fiverr + Direct Client Reviews)
  const REVIEWS = [
    {
      author: '@thomaslimberger',
      role: 'WordPress Website Development · $1,400 · Jun 29',
      source: 'Fiverr Verified',
      isFiverr: true,
      rating: '5.0',
      stars: 5,
      quote: '“Great experience and service! Well done! Deep understanding of the requirements, quick responsiveness throughout, and smooth cooperation across the entire WordPress build.”',
      tags: ['Deep understanding', 'Quick responsiveness', 'Level of cooperation'],
      initial: 'T',
      bg: '#7C2D12'
    },
    {
      author: '@chrismccormi210',
      role: 'WordPress Website Development · $690 · May 20',
      source: 'Fiverr Verified',
      isFiverr: true,
      rating: '5.0',
      stars: 5,
      quote: '“Shahriar was great, really helpful and patient, always ready for feedback and changes if needed”',
      tags: ['Politeness', 'Proactive communication', 'Level of cooperation'],
      initial: 'C',
      bg: '#DB2777'
    },
    {
      author: '@denny2288',
      role: 'WordPress Website Development · $305 · Apr 28',
      source: 'Fiverr Verified',
      isFiverr: true,
      rating: '5.0',
      stars: 5,
      quote: '“Great communication from start to finish. Our WordPress site was built cleanly with clear documentation, strong attention to detail, and top value for the delivery.”',
      tags: ['Documentation', 'Communication 5 ★', 'Quality 5 ★', 'Value 5 ★'],
      initial: 'D',
      bg: '#B45309'
    },
    {
      author: '@thomaslimberger',
      role: 'WordPress Website Development · $700 · Jun 5',
      source: 'Fiverr Verified',
      isFiverr: true,
      rating: '5.0',
      stars: 5,
      quote: '“Great work! Very polite, proactive with every update, and delivered the full responsive WordPress website right on time with clean layout polish.”',
      tags: ['Politeness', 'Proactive communication', 'Delivery time'],
      initial: 'T',
      bg: '#7C2D12'
    },
    {
      author: '@SpSAS',
      role: 'Verified Fiverr Order',
      source: 'Fiverr Verified',
      isFiverr: true,
      rating: '5.0',
      stars: 5,
      quote: '“Very good work! Reliable communication, clean WordPress implementation, and high-quality delivery across desktop and mobile.”',
      tags: ['Communication 5 ★', 'Quality 5 ★', 'Value 5 ★'],
      initial: 'S',
      bg: '#2563EB'
    },
    {
      author: '@kodalton',
      role: 'WordPress Build & Redesign · $220 · Mar 15',
      source: 'Fiverr Verified',
      isFiverr: true,
      rating: '4.3',
      stars: 4,
      quote: '“Rizvi is extremely responsive and I’m happy with the website. He was prepared to keep making changes until we landed where it needed to be.”',
      tags: ['Value of delivery 5 ★', 'Communication 4 ★', 'Quality 4 ★'],
      initial: 'K',
      bg: '#0D9488'
    },
    {
      author: 'Sheik Ally',
      role: 'Director, CIS Ltd',
      source: 'Direct Client',
      isFiverr: false,
      rating: '5.0',
      stars: 5,
      quote: '“We hired Shahriar Alam to do our website. Shahriar was extremely patient with our constant changes and he was professional in his approach. I would definitely re-use him and recommend his 5-star service.”',
      tags: ['WordPress Build', 'Client Support'],
      initial: 'SA',
      bg: '#1D4ED8'
    },
    {
      author: 'Farhad Hossain',
      role: 'Partner, TX Accountants',
      source: 'Direct Client',
      isFiverr: false,
      rating: '5.0',
      stars: 5,
      quote: '“It was great working with Shahriar. He worked proactively throughout the process of creating our company website. I would not hesitate to recommend him :)”',
      tags: ['Corporate Site', 'UI Polish'],
      initial: 'FH',
      bg: '#047857'
    },
    {
      author: 'Atom',
      role: 'Director, Cugini Hub',
      source: 'Direct Client',
      isFiverr: false,
      rating: '5.0',
      stars: 5,
      quote: '“Great communication and effort to clean up and arrange my website to be ready for the public.”',
      tags: ['Site Cleanup', 'Launch Ready'],
      initial: 'AT',
      bg: '#4F46E5'
    },
    {
      author: 'Md Aashikur Rahman',
      role: 'CEO, Ayan Maintenance',
      source: 'Direct Client',
      isFiverr: false,
      rating: '5.0',
      stars: 5,
      quote: '“A very efficient Developer. He works very efficiently. I am very happy with his work.”',
      tags: ['Fast Delivery', 'WordPress'],
      initial: 'AR',
      bg: '#0369A1'
    },
    {
      author: 'Md Rashedul Hasan',
      role: 'Founder, The Digital Care',
      source: 'Direct Client',
      isFiverr: false,
      rating: '5.0',
      stars: 5,
      quote: '“Very young and ambitious web developer!! Delivered quality work and good customer service!! Thank you.”',
      tags: ['Agency Site', 'Responsive UI'],
      initial: 'RH',
      bg: '#6D28D9'
    }
  ];

  function createReviewCard(r) {
    const article = document.createElement('article');
    article.className = 'review-card';

    const filledStars = '&#9733;'.repeat(r.stars);
    const emptyStars = '&#9734;'.repeat(5 - r.stars);
    const tagsHtml = (r.tags || []).map((t) => `<span>${t}</span>`).join('');

    article.innerHTML = `
      <div class="review-card__top">
        <div class="review-rating">
          <span class="stars" aria-label="${r.rating} out of 5 stars">${filledStars}${emptyStars}</span>
          <strong>${r.rating}</strong>
        </div>
        <span class="review-source${r.isFiverr ? ' review-source--fiverr' : ''}">${r.source}</span>
      </div>
      <blockquote>${r.quote}</blockquote>
      <div class="review-tags">${tagsHtml}</div>
      <footer class="review-author">
        <strong>${r.author}</strong>
        <span>${r.role}</span>
      </footer>
    `;
    return article;
  }

  function renderTestimonialsCarousel() {
    const track = document.getElementById('reviewsTrack');
    if (!track) return;

    const makeGroup = (isClone) => {
      const group = document.createElement('div');
      group.className = 'reviews-group';
      if (isClone) group.setAttribute('aria-hidden', 'true');
      REVIEWS.forEach((rev) => group.appendChild(createReviewCard(rev)));
      return group;
    };

    track.replaceChildren(makeGroup(false), makeGroup(true));
  }

  renderTestimonialsCarousel();

  // 4. Render Portfolio Cards with Image-1 Presentation Thumbnails & Load More (+8 w/ Half-Peek)
  const portfolioGrid = document.getElementById('portfolioGrid');
  const loadMoreWrap = document.getElementById('loadMoreWrap');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const loadMoreText = document.getElementById('loadMoreText');
  const loadMoreCount = document.getElementById('loadMoreCount');
  const filterBtns = document.querySelectorAll('.filter-pill');

  let activeFilter = 'all';
  let visibleLimit = 8;
  const PAGE_STEP = 8;

  function buildToolBadge(key) {
    const def = ICONS[key];
    if (!def) return '';
    return `<span class="showcase-tool">${def.svg}<span>${def.label}</span></span>`;
  }

  function renderPortfolio() {
    if (!portfolioGrid) return;
    const matching = PROJECTS.filter((p) => activeFilter === 'all' || p.category === activeFilter);
    const total = matching.length;
    const isMobile = window.matchMedia('(max-width: 640px)').matches;
    const peekCount = isMobile ? 1 : 2;
    const hasMore = total > visibleLimit;

    const fragment = document.createDocumentFragment();
    matching.forEach((p, idx) => {
      const isVisible = idx < visibleLimit;
      const isPeek = !isVisible && hasMore && idx < visibleLimit + peekCount;
      if (!isVisible && !isPeek) return;

      const article = document.createElement('article');
      article.className = `project-card${isPeek ? ' project-card--peek' : ''}`;
      article.dataset.category = p.category;
      article.dataset.projectId = p.id;
      if (isPeek) {
        article.setAttribute('aria-hidden', 'true');
      }

      const bulletsHtml = p.highlights.map((h) => `<li>${h}</li>`).join('');
      const toolsHtml = p.tools.slice(0, 3).map(buildToolBadge).join('');
      const hasLayers = Array.isArray(p.layers) && p.layers.length === 3;
      const backImg = hasLayers ? p.layers[0] : p.image;
      const midImg = hasLayers ? p.layers[1] : p.image;
      const frontImg = hasLayers ? p.layers[2] : p.image;
      const backCls = hasLayers ? 'layer-shot layer-shot--back' : 'layer-shot layer-shot--back layer-shot--tall-back';
      const midCls = hasLayers ? 'layer-shot layer-shot--mid' : 'layer-shot layer-shot--mid layer-shot--tall-mid';

      article.innerHTML = `
        <div class="showcase-thumb" style="--thumb-accent: ${p.accent};">
          <div class="showcase-thumb__copy">
            <div class="showcase-brand">
              <strong>${p.title}</strong>
              <span>${p.subtitle}</span>
            </div>
            <ul class="showcase-bullets">${bulletsHtml}</ul>
            <div class="showcase-tools">${toolsHtml}</div>
          </div>
          <div class="showcase-thumb__layers" aria-hidden="true">
            <div class="${backCls}"><img src="${backImg}" alt="" loading="lazy" /></div>
            <div class="${midCls}"><img src="${midImg}" alt="" loading="lazy" /></div>
            <div class="layer-shot layer-shot--front"><img src="${frontImg}" alt="${p.title} desktop mockup" loading="lazy" /></div>
          </div>
        </div>
        <div class="project-card__content">
          <div class="project-card__top">
            <span class="cat-badge">${p.categoryLabel}</span>
            <span class="mono-meta">${p.domain}</span>
          </div>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <div class="project-card__actions">
            <button type="button" class="btn btn--outline btn--sm inspect-project-btn" data-project="${p.id}">
              More Info
            </button>
            <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="btn btn--ink btn--sm">
              Live Site &#8599;
            </a>
          </div>
        </div>
      `;

      fragment.appendChild(article);
    });

    portfolioGrid.replaceChildren(fragment);

    if (loadMoreWrap) {
      if (hasMore) {
        const remaining = total - visibleLimit;
        const nextBatch = Math.min(PAGE_STEP, remaining);
        loadMoreWrap.hidden = false;
        if (loadMoreText) loadMoreText.textContent = `Load More Projects (+${nextBatch})`;
        if (loadMoreCount) loadMoreCount.textContent = `Showing ${visibleLimit} of ${total} curated websites`;
      } else {
        loadMoreWrap.hidden = true;
      }
    }
  }

  renderPortfolio();

  loadMoreBtn?.addEventListener('click', () => {
    visibleLimit += PAGE_STEP;
    renderPortfolio();
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      visibleLimit = PAGE_STEP;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderPortfolio();
    });
  });

  // 5. Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '140px 0px 140px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // 6. Modals & Mobile Drawer Helpers
  function openLayer(layer) {
    if (!layer) return;
    layer.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLayer(layer) {
    if (!layer) return;
    layer.hidden = true;
    const anyOpen = Array.from(document.querySelectorAll('.modal-backdrop, .drawer-backdrop')).some(
      (el) => !el.hidden
    );
    if (!anyOpen) {
      document.body.style.overflow = '';
    }
  }

  // Mobile Drawer
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');

  mobileMenuBtn?.addEventListener('click', () => {
    openLayer(mobileDrawer);
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
  });

  function hideDrawer() {
    closeLayer(mobileDrawer);
    mobileMenuBtn?.setAttribute('aria-expanded', 'false');
  }

  closeDrawerBtn?.addEventListener('click', hideDrawer);
  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) hideDrawer();
  });
  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', hideDrawer);
  });

  // Developer Dossier Modal
  const dossierModal = document.getElementById('dossierModal');
  document.getElementById('openDossierBtn')?.addEventListener('click', () => openLayer(dossierModal));
  document.getElementById('closeDossierBtn')?.addEventListener('click', () => closeLayer(dossierModal));
  document.getElementById('dossierHireBtn')?.addEventListener('click', () => closeLayer(dossierModal));
  dossierModal?.addEventListener('click', (e) => {
    if (e.target === dossierModal || e.target.classList.contains('modal-shell')) closeLayer(dossierModal);
  });

  // Full Case Study Modal ("More Info") + Multi-View Thumbnail Switcher
  const projectModal = document.getElementById('projectModal');
  const projectModalTitle = document.getElementById('projectModalTitle');
  const projectModalTag = document.getElementById('projectModalTag');
  const projectModalDesc = document.getElementById('projectModalDesc');
  const projectModalChallenge = document.getElementById('projectModalChallenge');
  const projectModalSolution = document.getElementById('projectModalSolution');
  const projectModalScope = document.getElementById('projectModalScope');
  const projectModalStack = document.getElementById('projectModalStack');
  const projectModalUrl = document.getElementById('projectModalUrl');
  const projectModalImg = document.getElementById('projectModalImg');
  const projectModalLiveLink = document.getElementById('projectModalLiveLink');
  const projectModalScroll = document.getElementById('projectModalScroll');
  const modalThumbBtns = Array.from(document.querySelectorAll('.modal-thumb'));
  let activeModalProject = null;

  function setModalView(viewMode) {
    if (!projectModalScroll) return;
    const layers = activeModalProject?.layers;
    const isMulti = Array.isArray(layers) && layers.length === 3;
    projectModalScroll.setAttribute('data-view', viewMode);
    projectModalScroll.setAttribute('data-multiview', isMulti ? 'true' : 'false');
    projectModalScroll.scrollTop = 0;

    if (isMulti && projectModalImg) {
      if (viewMode === 'hero') projectModalImg.src = layers[2];
      else if (viewMode === 'mid') projectModalImg.src = layers[1];
      else projectModalImg.src = layers[0];
    } else if (activeModalProject && projectModalImg) {
      projectModalImg.src = activeModalProject.image;
    }

    modalThumbBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.view === viewMode);
    });
  }

  modalThumbBtns.forEach((btn) => {
    btn.addEventListener('click', () => setModalView(btn.dataset.view || 'hero'));
  });

  // Delegated click handler so Load More & Filtered cards open seamlessly
  portfolioGrid?.addEventListener('click', (e) => {
    const btn = e.target.closest('.inspect-project-btn');
    if (!btn) return;
    const data = PROJECTS_BY_ID[btn.dataset.project];
    if (!data) return;
    activeModalProject = data;

    projectModalTitle.textContent = data.title;
    projectModalTag.textContent = `${data.categoryLabel} · Case Study`;
    projectModalDesc.textContent = data.overview;
    if (projectModalChallenge) projectModalChallenge.textContent = data.challenge;
    if (projectModalSolution) projectModalSolution.textContent = data.solution;
    if (projectModalUrl) projectModalUrl.textContent = data.domain;

    if (projectModalScope) {
      projectModalScope.replaceChildren(
        ...data.scope.map((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          return li;
        })
      );
    }

    if (projectModalStack) {
      projectModalStack.replaceChildren(
        ...data.tools.map((toolKey) => {
          const def = ICONS[toolKey];
          const span = document.createElement('span');
          span.className = `eco-pill eco-pill--${def ? def.cls : 'wp'}`;
          span.innerHTML = `${def ? def.svg : ''}<span>${def ? def.label : toolKey}</span>`;
          return span;
        })
      );
    }

    const isMulti = Array.isArray(data.layers) && data.layers.length === 3;
    projectModalImg.src = isMulti ? data.layers[2] : data.image;
    projectModalImg.alt = `${data.title} desktop mockup preview`;
    projectModalLiveLink.href = data.url;
    modalThumbBtns.forEach((thumb) => {
      const thumbImg = thumb.querySelector('img');
      if (!thumbImg) return;
      thumb.dataset.multiview = isMulti ? 'true' : 'false';
      if (isMulti) {
        const v = thumb.dataset.view;
        thumbImg.src = v === 'hero' ? data.layers[2] : v === 'mid' ? data.layers[1] : data.layers[0];
      } else {
        thumbImg.src = data.image;
      }
    });
    setModalView('hero');
    openLayer(projectModal);
  });

  document.getElementById('closeProjectModalBtn')?.addEventListener('click', () => closeLayer(projectModal));
  projectModal?.addEventListener('click', (e) => {
    if (e.target === projectModal || e.target.classList.contains('modal-shell')) closeLayer(projectModal);
  });

  // Global Escape Key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideDrawer();
      closeLayer(dossierModal);
      closeLayer(projectModal);
    }
  });

  // 7. Copy Email & Service Preselect
  document.querySelectorAll('.copy-email-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied ${text} to clipboard`);
      } catch {
        showToast(text);
      }
    });
  });

  const briefSubjectEl = document.getElementById('briefSubject');
  document.querySelectorAll('.select-service-link').forEach((link) => {
    link.addEventListener('click', () => {
      if (briefSubjectEl && link.dataset.service) {
        briefSubjectEl.value = link.dataset.service;
      }
    });
  });

  // 8. Direct Website Contact Form Submission (FormSubmit AJAX) + Copy Fallback
  const briefForm = document.getElementById('briefForm');
  const copyBriefBtn = document.getElementById('copyBriefBtn');
  const submitBriefBtn = document.getElementById('submitBriefBtn');
  const submitBriefLabel = document.getElementById('submitBriefLabel');
  const formStatus = document.getElementById('formStatus');

  function setFormFeedback(type, message) {
    if (!formStatus) return;
    formStatus.className = `form-feedback form-feedback--${type}`;
    formStatus.textContent = message;
    formStatus.hidden = false;
  }

  function buildBriefPayload() {
    const name = document.getElementById('briefName')?.value.trim() || '';
    const subjectInput = document.getElementById('briefSubject')?.value.trim() || '';
    const phone = document.getElementById('briefPhone')?.value.trim() || '';
    const email = document.getElementById('briefEmail')?.value.trim() || '';
    const details = document.getElementById('briefDetails')?.value.trim() || '';

    const subject = `Portfolio Inquiry: ${subjectInput || 'General'} — ${name || 'Client'}`;
    const body = [
      `Name: ${name || 'Client'}`,
      `Subject: ${subjectInput || 'Not provided'}`,
      `Phone: ${phone || 'Not provided'}`,
      `Email: ${email || 'Not provided'}`,
      ``,
      `Message:`,
      details || 'No message provided.'
    ].join('\n');

    return { name, subjectInput, phone, email, details, subject, body };
  }

  briefForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = buildBriefPayload();

    if (!data.name || !data.subjectInput || !data.phone || !data.email || !data.details || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setFormFeedback('error', 'Please fill in your name, subject, phone, valid email, and message.');
      return;
    }

    if (submitBriefBtn) submitBriefBtn.disabled = true;
    if (submitBriefLabel) submitBriefLabel.textContent = 'Sending...';
    if (formStatus) formStatus.hidden = true;

    try {
      const response = await fetch('https://formsubmit.co/ajax/shahriaralam798@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name: data.name,
          subject: data.subjectInput,
          phone: data.phone,
          email: data.email,
          message: data.details,
          _replyto: data.email,
          _subject: data.subject,
          _template: 'table'
        })
      });

      const result = await response.json().catch(() => ({}));
      if (response.ok && (result.success === 'true' || result.success === true)) {
        setFormFeedback('success', 'Message sent directly to Shahriar! Expect a reply at your email shortly.');
        showToast('Inquiry submitted directly!');
        briefForm.reset();
      } else {
        throw new Error(result.message || 'Submission declined');
      }
    } catch {
      setFormFeedback(
        'error',
        'Direct delivery could not complete right now. Please click "Copy Details" or email shahriaralam798@gmail.com directly.'
      );
    } finally {
      if (submitBriefBtn) submitBriefBtn.disabled = false;
      if (submitBriefLabel) submitBriefLabel.textContent = 'Send Message';
    }
  });

  copyBriefBtn?.addEventListener('click', async () => {
    const { subject, body } = buildBriefPayload();
    const fullText = `${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(fullText);
      showToast('Project summary copied — ready to paste into Email or Telegram!');
    } catch {
      showToast('Select and copy manually if clipboard is blocked.');
    }
  });

  // 9. Ambient Hero Micro-Cube Matrix Canvas
  function initHeroCubeParticles() {
    const hero = document.getElementById('heroSection');
    const canvas = document.getElementById('heroCubeCanvas');
    if (!hero || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const STEP = 12;
    const BASE_SIZE = 2.0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    function resize() {
      const rect = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame(now) {
      const t = now * 0.0009;
      const isDark = root.getAttribute('data-theme') === 'dark';

      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / STEP) + 1;
      const rows = Math.ceil(height / STEP) + 1;

      for (let r = 0; r < rows; r++) {
        const py = r * STEP + 4;
        const ny = py / height;
        for (let c = 0; c < cols; c++) {
          const px = c * STEP + 4;
          const nx = px / width;

          const wave =
            Math.sin(nx * 5.2 + t * 0.7) * Math.cos(ny * 4.4 - t * 0.5) +
            Math.sin((nx + ny) * 8.5 + t * 0.45) * 0.45;
          const ambient = Math.max(0, wave * 0.55 + 0.14);

          if (ambient < 0.14) continue;

          const size = BASE_SIZE + ambient * 0.45;
          const half = size * 0.5;
          const warmZone = nx < 0.55 && ny > 0.68;
          const baseAlpha = ambient * (isDark ? 0.28 : 0.2);

          ctx.fillStyle = warmZone
            ? `rgba(217, 119, 6, ${baseAlpha.toFixed(3)})`
            : isDark
              ? `rgba(99, 102, 241, ${baseAlpha.toFixed(3)})`
              : `rgba(29, 78, 216, ${baseAlpha.toFixed(3)})`;

          ctx.fillRect(px - half, py - half, size, size);
        }
      }

      if (!reducedMotion) {
        requestAnimationFrame(drawFrame);
      }
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (reducedMotion) {
      drawFrame(0);
    } else {
      requestAnimationFrame(drawFrame);
    }
  }

  initHeroCubeParticles();

  // 10. Current Year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
