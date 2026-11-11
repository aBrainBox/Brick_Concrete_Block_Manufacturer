/**
 * FORMCRETE — PREMIUM BRICK & CONCRETE BLOCK MANUFACTURER
 * Shared JavaScript: assets/js/main.js
 * Tech Stack: Vanilla JavaScript (ES6+)
 */

'use strict';

/* ==========================================================================
   01. ILLUSTRATIVE PRODUCT CATALOGUE DATA (19 SAMPLE ENTRIES)
   ========================================================================== */
const FORMCRETE_PRODUCTS = [
  // HOLLOW CONCRETE BLOCKS (5)
  {
    id: 'hollow-block-4-inch',
    name: '4-Inch Hollow Block',
    category: 'Hollow Concrete Blocks',
    size: '4-Inch Class',
    type: 'Hollow Core',
    application: 'Internal Walls',
    dimensions: '390 × 100 × 190 mm (Sample)',
    image: 'assets/images/products/hollow-block-4-inch.jpg',
    shortDesc: 'Partition-grade hollow concrete unit designed for internal non-load-bearing walls and utility enclosures.',
    fullDesc: 'Manufactured with uniform core geometry and consistent side-wall thickness, the 4-Inch Hollow Block provides a reliable masonry unit for internal partitions, duct shafts, and architectural dividers.',
    applicationsList: ['Internal Partition Walls', 'Service Shaft Enclosures', 'Commercial Office Dividers'],
    technicalInfo: 'Dual/Triple core configuration | Uniform aggregate texture | Sample nominal profile for project estimation.'
  },
  {
    id: 'hollow-block-6-inch',
    name: '6-Inch Hollow Block',
    category: 'Hollow Concrete Blocks',
    size: '6-Inch Class',
    type: 'Hollow Core',
    application: 'External Walls',
    dimensions: '390 × 150 × 190 mm (Sample)',
    image: 'assets/images/products/hollow-block-6-inch.jpg',
    shortDesc: 'Versatile hollow masonry block engineered for residential and commercial infill walls and boundary structures.',
    fullDesc: 'A core staple for modern framed construction, the 6-Inch Hollow Block balances wall thickness with reduced dead weight and practical mortar bed seating.',
    applicationsList: ['Exterior Infill Masonry', 'Compound & Perimeter Walls', 'Multi-Storey Framed Buildings'],
    technicalInfo: 'Two-core standard cavity | Square edge profile | Sample nominal dimensions (editable).'
  },
  {
    id: 'hollow-block-8-inch',
    name: '8-Inch Hollow Block',
    category: 'Hollow Concrete Blocks',
    size: '8-Inch Class',
    type: 'Hollow Core',
    application: 'Commercial Structures',
    dimensions: '390 × 200 × 190 mm (Sample)',
    image: 'assets/images/products/hollow-block-8-inch.jpg',
    shortDesc: 'Heavy-section hollow block suited for exterior building envelopes, warehouse walls, and reinforced masonry cores.',
    fullDesc: 'Designed for projects requiring wider wall footprints and vertical core alignment, the 8-Inch Hollow Block delivers dependable dimensional accuracy across large-scale builds.',
    applicationsList: ['Commercial Building Envelopes', 'Industrial Warehouse Perimeters', 'Reinforced Masonry Walls'],
    technicalInfo: 'Wide-web cavity geometry | Textured mortar-key surface | Sample nominal specification.'
  },
  {
    id: 'hollow-block-10-inch',
    name: '10-Inch Hollow Block',
    category: 'Hollow Concrete Blocks',
    size: '10-Inch Class',
    type: 'Hollow Core',
    application: 'Industrial Projects',
    dimensions: '390 × 250 × 190 mm (Sample)',
    image: 'assets/images/products/hollow-block-10-inch.jpg',
    shortDesc: 'Wide-footprint hollow concrete unit built for heavy industrial enclosures and high-wall masonry assemblies.',
    fullDesc: 'Engineered with deep hollow cores and thick face shells, the 10-Inch Hollow Block supports demanding industrial and infrastructure wall layouts.',
    applicationsList: ['Industrial Plant Enclosures', 'High-Clearance Storage Facilities', 'Acoustic & Thermal Barrier Walls'],
    technicalInfo: 'Deep dual-cavity profile | High-stability base width | Sample nominal dimensions.'
  },
  {
    id: 'large-hollow-block',
    name: 'Large Hollow Block',
    category: 'Hollow Concrete Blocks',
    size: 'Large Format',
    type: 'Hollow Core',
    application: 'Industrial Projects',
    dimensions: '440 × 225 × 215 mm (Sample)',
    image: 'assets/images/products/hollow-block-large.jpg',
    shortDesc: 'Large-format hollow masonry block for rapid wall erection across expansive commercial and logistics sites.',
    fullDesc: 'Reduces laying time per square metre on high-volume construction schedules while maintaining crisp arris lines and uniform coursing height.',
    applicationsList: ['Logistics Centres', 'Large BoundaryPerimeters', 'Infrastructure Utility Buildings'],
    technicalInfo: 'Extended length format | Precision mould compaction | Sample editable dimensions.'
  },

  // SOLID CONCRETE BLOCKS (4)
  {
    id: 'solid-block-4-inch',
    name: '4-Inch Solid Block',
    category: 'Solid Concrete Blocks',
    size: '4-Inch Class',
    type: 'Solid Dense',
    application: 'Internal Walls',
    dimensions: '390 × 100 × 190 mm (Sample)',
    image: 'assets/images/products/solid-block-4-inch.jpg',
    shortDesc: 'Dense solid concrete unit offering firm fixings and acoustic mass for internal masonry partitions.',
    fullDesc: 'Formed without internal voids, the 4-Inch Solid Block provides a solid substrate for bracket mounting, wet-area walls, and utility rooms.',
    applicationsList: ['Internal Wet-Area Walls', 'Equipment Mounting Partitions', 'Residential Core Walls'],
    technicalInfo: '100% solid cross-section | Uniform flat faces | Sample nominal dimensions.'
  },
  {
    id: 'solid-block-6-inch',
    name: '6-Inch Solid Block',
    category: 'Solid Concrete Blocks',
    size: '6-Inch Class',
    type: 'Solid Dense',
    application: 'External Walls',
    dimensions: '390 × 150 × 190 mm (Sample)',
    image: 'assets/images/products/solid-block-6-inch.jpg',
    shortDesc: 'Full-body solid concrete block for structural walling, security perimeters, and plinth-level masonry.',
    fullDesc: 'Widely specified by contractors for ground-floor walling, security enclosures, and exterior masonry requiring full cross-sectional density.',
    applicationsList: ['Exterior Structural Walling', 'Plinth & Sub-Grade Courses', 'Security Compound Walls'],
    technicalInfo: 'Dense compacted concrete matrix | Crisp square edges | Sample nominal dimensions.'
  },
  {
    id: 'solid-block-8-inch',
    name: '8-Inch Solid Block',
    category: 'Solid Concrete Blocks',
    size: '8-Inch Class',
    type: 'Solid Dense',
    application: 'Commercial Structures',
    dimensions: '390 × 200 × 190 mm (Sample)',
    image: 'assets/images/products/solid-block-8-inch.jpg',
    shortDesc: 'High-mass 8-inch solid block built for load-bearing masonry, retaining courses, and commercial basements.',
    fullDesc: 'Provides substantial wall thickness and dependable masonry mass for heavy commercial construction, retaining walls, and plant rooms.',
    applicationsList: ['Basement & Foundation Courses', 'Commercial Plant Rooms', 'Heavy Duty Retaining Masonry'],
    technicalInfo: 'Full solid profile | High surface uniformity | Sample nominal dimensions.'
  },
  {
    id: 'heavy-solid-block',
    name: 'Heavy Solid Block',
    category: 'Solid Concrete Blocks',
    size: 'Large Format',
    type: 'Solid Dense',
    application: 'Industrial Projects',
    dimensions: '400 × 225 × 200 mm (Sample)',
    image: 'assets/images/products/solid-block-heavy.jpg',
    shortDesc: 'Extra-dense solid concrete block engineered for high-impact industrial zones and foundational masonry.',
    fullDesc: 'Produced for rigorous industrial environments where high wall mass, durability, and impact resistance are primary project criteria.',
    applicationsList: ['Industrial Loading Bays', 'Substation & Utility Enclosures', 'Foundation Plinth Beams'],
    technicalInfo: 'Heavy-duty solid mould profile | Controlled aggregate grading | Sample nominal dimensions.'
  },

  // CEMENT BRICKS (3)
  {
    id: 'standard-cement-brick',
    name: 'Standard Cement Brick',
    category: 'Cement Bricks',
    size: 'Modular Brick',
    type: 'Modular Brick',
    application: 'External Walls',
    dimensions: '230 × 110 × 75 mm (Sample)',
    image: 'assets/images/products/cement-brick-standard.jpg',
    shortDesc: 'Classic modular cement brick with uniform dimensions for everyday residential and commercial brickwork.',
    fullDesc: 'A consistent alternative to traditional clay bricks, the Standard Cement Brick promotes straight mortar joints and predictable plaster thickness.',
    applicationsList: ['Residential Brickwork', 'Window & Door Jamb Detailing', 'General Infill Masonry'],
    technicalInfo: 'Modular brick format | Low dimensional variance | Sample nominal dimensions.'
  },
  {
    id: 'solid-cement-brick',
    name: 'Solid Cement Brick',
    category: 'Cement Bricks',
    size: 'Modular Brick',
    type: 'Modular Brick',
    application: 'Commercial Structures',
    dimensions: '230 × 110 × 90 mm (Sample)',
    image: 'assets/images/products/cement-brick-solid.jpg',
    shortDesc: 'Compacted solid cement brick for exposed architectural masonry, courtyards, and structural brickwork.',
    fullDesc: 'Features sharp corners and a tight surface texture suitable for both plastered walls and fair-faced industrial brickwork.',
    applicationsList: ['Architectural Feature Walls', 'Commercial Facade Infill', 'Parapet & Sill Courses'],
    technicalInfo: 'Dense compacted brick unit | Clean arris lines | Sample nominal dimensions.'
  },
  {
    id: 'heavy-duty-cement-brick',
    name: 'Heavy-Duty Cement Brick',
    category: 'Cement Bricks',
    size: 'Modular Brick',
    type: 'Modular Brick',
    application: 'Industrial Projects',
    dimensions: '240 × 115 × 90 mm (Sample)',
    image: 'assets/images/products/cement-brick-heavy-duty.jpg',
    shortDesc: 'Robust cement brick designed for inspection chambers, drainage channels, and industrial masonry.',
    fullDesc: 'Built for sub-surface and utility masonry applications where consistent brick geometry and dense compaction are required.',
    applicationsList: ['Utility Manholes & Chambers', 'Industrial Plinth Courses', 'Boundary Piers & Columns'],
    technicalInfo: 'Heavy-duty industrial grade | Palletized yard dispatch | Sample nominal dimensions.'
  },

  // PAVER BLOCKS (4)
  {
    id: 'rectangular-paver',
    name: 'Rectangular Paver',
    category: 'Paver Blocks',
    size: 'Paver Unit',
    type: 'Surface Paver',
    application: 'Paving Applications',
    dimensions: '200 × 100 × 60 mm (Sample)',
    image: 'assets/images/products/paver-rectangular.jpg',
    shortDesc: 'Clean-lined rectangular concrete paver for walkways, driveways, courtyards, and commercial plazas.',
    fullDesc: 'Supports versatile laying patterns including herringbone, stretcher bond, and basketweave across residential and commercial hardscapes.',
    applicationsList: ['Commercial Forecourts', 'Residential Driveways', 'Pedestrian Walkways'],
    technicalInfo: 'Chamfered top edges | Spacer nibs for uniform joints | Sample nominal dimensions.'
  },
  {
    id: 'zigzag-paver',
    name: 'Zigzag Paver',
    category: 'Paver Blocks',
    size: 'Paver Unit',
    type: 'Surface Paver',
    application: 'Paving Applications',
    dimensions: '225 × 112.5 × 80 mm (Sample)',
    image: 'assets/images/products/paver-zigzag.jpg',
    shortDesc: 'Wave-profile interlocking concrete paver engineered for high-traffic yards, terminals, and access roads.',
    fullDesc: 'The multi-faceted zigzag profile creates rotational interlock between adjacent pavers, distributing wheel loads across the bedding course.',
    applicationsList: ['Industrial Yards & Depots', 'Fuel Stations & Parking Lots', 'Internal Estate Roads'],
    technicalInfo: 'Zigzag interlocking geometry | High-wear surface layer | Sample nominal dimensions.'
  },
  {
    id: 'square-paver',
    name: 'Square Paver',
    category: 'Paver Blocks',
    size: 'Paver Unit',
    type: 'Surface Paver',
    application: 'Paving Applications',
    dimensions: '200 × 200 × 60 mm (Sample)',
    image: 'assets/images/products/paver-square.jpg',
    shortDesc: 'Architectural square concrete paver ideal for landscaping pathways, terraces, and public realm plazas.',
    fullDesc: 'Provides a balanced geometric grid appearance with slip-resistant concrete texture for outdoor pedestrian zones and courtyards.',
    applicationsList: ['Landscape Courtyards', 'Civic Pedestrian Plazas', 'Commercial Terraces'],
    technicalInfo: 'Square architectural format | Non-slip textured face | Sample nominal dimensions.'
  },
  {
    id: 'interlocking-paver',
    name: 'Interlocking Paver',
    category: 'Paver Blocks',
    size: 'Paver Unit',
    type: 'Surface Paver',
    application: 'Paving Applications',
    dimensions: '200 × 165 × 80 mm (Sample)',
    image: 'assets/images/products/paver-interlocking.jpg',
    shortDesc: 'I-shape dumbbell interlocking concrete block designed for heavy vehicular pavements and logistics hubs.',
    fullDesc: 'Locks firmly in both longitudinal and transverse axes, preventing horizontal creep under braking and turning movements.',
    applicationsList: ['Freight & Logistics Yards', 'Factory Access Roads', 'Heavy Commercial Parking'],
    technicalInfo: 'I-Section dumbbell profile | Machine-compacted finish | Sample nominal dimensions.'
  },

  // LIGHTWEIGHT CONCRETE BLOCKS (2)
  {
    id: 'lightweight-concrete-block',
    name: 'Lightweight Concrete Block',
    category: 'Lightweight Concrete Blocks',
    size: 'Large Format',
    type: 'Lightweight Cellular',
    application: 'Commercial Structures',
    dimensions: '600 × 200 × 150 mm (Sample)',
    image: 'assets/images/products/lightweight-concrete-block.jpg',
    shortDesc: 'Reduced-density concrete block formulated to lower structural dead loads in high-rise framed buildings.',
    fullDesc: 'Precision-cut lightweight masonry units allow faster wall assembly and reduced structural frame loading across multi-storey developments.',
    applicationsList: ['High-Rise Residential Towers', 'Commercial Office Cores', 'Steel-Frame Infill Walls'],
    technicalInfo: 'Lightweight cellular matrix | Large-format precision profile | Sample nominal dimensions.'
  },
  {
    id: 'insulating-block',
    name: 'Insulating Block',
    category: 'Lightweight Concrete Blocks',
    size: 'Large Format',
    type: 'Lightweight Cellular',
    application: 'External Walls',
    dimensions: '600 × 200 × 200 mm (Sample)',
    image: 'assets/images/products/lightweight-insulating-block.jpg',
    shortDesc: 'Thermal-focused lightweight concrete block designed for exterior building envelopes and climate-controlled spaces.',
    fullDesc: 'Helps moderate indoor temperature fluctuations while offering clean, straight wall surfaces ready for thin-bed mortar or render.',
    applicationsList: ['Exterior Envelope Walls', 'Cold-Storage Buffer Partitions', 'Institutional Buildings'],
    technicalInfo: 'Cellular thermal profile | Palletized factory supply | Sample nominal dimensions.'
  },

  // CUSTOM CONCRETE BLOCKS (3)
  {
    id: 'custom-dimension-block',
    name: 'Custom Dimension Block',
    category: 'Custom Concrete Blocks',
    size: 'Custom Profile',
    type: 'Custom Moulded',
    application: 'Industrial Projects',
    dimensions: 'Project-Specific Profile (Sample)',
    image: 'assets/images/products/custom-dimension-block.jpg',
    shortDesc: 'Project-specific concrete units including chamfered kerbs, U-blocks, lintel blocks, and custom dimensions.',
    fullDesc: 'For large-scale construction schedules with specialized architectural or civil profiles, FORMCRETE reviews custom mould and batch enquiries.',
    applicationsList: ['Civil Kerbs & Edge Restraints', 'Bond Beam & U-Channel Courses', 'Bespoke Project Specifications'],
    technicalInfo: 'Subject to minimum batch quantity & mould review | Editable sample specification.'
  },
  {
    id: 'custom-kerb-stone',
    name: 'Chamfered Road Kerb Stone',
    category: 'Custom Concrete Blocks',
    size: 'Custom Profile',
    type: 'Custom Moulded',
    application: 'Industrial Projects',
    dimensions: '450 × 300 × 150 mm (Sample)',
    image: 'assets/images/products/custom-kerb-stone.jpg',
    shortDesc: 'Heavy-section chamfered concrete kerb stones for highway edges, commercial parking boundaries, and urban paving.',
    fullDesc: 'Machine-compacted concrete kerbs with chamfered bullnose profile engineered to resist vehicle impacts and control storm runoff along paved corridors.',
    applicationsList: ['Highway Road Edges & Medians', 'Commercial Parking Boundaries', 'Industrial Yard Perimeters'],
    technicalInfo: 'High-density hydraulic pressed concrete | 45-degree bevel chamfer | Sample nominal dimensions.'
  },
  {
    id: 'custom-u-lintel-block',
    name: 'Reinforced U-Lintel Channel Block',
    category: 'Custom Concrete Blocks',
    size: 'Custom Profile',
    type: 'Custom Moulded',
    application: 'Commercial Structures',
    dimensions: '390 × 190 × 190 mm (Sample)',
    image: 'assets/images/products/custom-u-lintel-block.jpg',
    shortDesc: 'Continuous U-channel bond beam block designed for horizontal steel rebar placement and concrete grout pours over openings.',
    fullDesc: 'Eliminates the need for temporary wood formwork above doors and window lintels. Provides seamless surface texture identical to surrounding wall blocks.',
    applicationsList: ['Window & Door Head Lintels', 'Seismic Bond Beam Courses', 'Parapet Wall Reinforcement'],
    technicalInfo: 'Reinforced trough cavity | Matches 8-inch course height | Sample nominal dimensions.'
  }
];

/* ==========================================================================
   02. DOM INITIALIZATION
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initThemeAndRTL();
  initStickyHeader();
  initBackToTop();
  initMobileNavigation();
  initScrollReveal();
  initHeroContentSlider();
  initHomeProjectLedger();
  initProductsCatalogue();
  initProductModal();
  initBulkQuotationForm();
  initContactEnquiryForm();
  initFaqAccordions();
  initHome2SpecSwitcher();
  initHome2MfgConsole();
  initHome2BlockEstimator();
});

/* ==========================================================================
   03. STICKY HEADER & MOBILE NAVIGATION DRAWER
   ========================================================================== */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

function initBackToTop() {
  const btn = document.getElementById('backToTopBtn');
  if (!btn) return;

  const toggleVisibility = () => {
    if (window.scrollY > 280) {
      btn.classList.add('is-visible');
    } else {
      btn.classList.remove('is-visible');
    }
  };

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

function initMobileNavigation() {
  const toggleBtn = document.getElementById('hamburgerBtn');
  const closeBtn = document.getElementById('mobileDrawerClose');
  const drawer = document.getElementById('mobileDrawer');
  const overlay = document.getElementById('mobileNavOverlay');

  if (!toggleBtn || !drawer || !overlay) return;

  const openMenu = () => {
    toggleBtn.setAttribute('aria-expanded', 'true');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.classList.add('is-open');
    document.body.classList.add('menu-open');
  };

  const closeMenu = () => {
    toggleBtn.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeMenu);
  }

  overlay.addEventListener('click', closeMenu);

  // Close when any mobile navigation link is clicked
  const drawerLinks = drawer.querySelectorAll('a');
  drawerLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeMenu();
      toggleBtn.focus();
    }
  });

  // Automatically close if viewport resizes above 1024px
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024 && drawer.classList.contains('is-open')) {
      closeMenu();
    }
  });
}

/* ==========================================================================
   04. INTERSECTION OBSERVER SCROLL REVEAL
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   04B. HOME PAGE: HERO CONTENT-ONLY CAROUSEL SLIDER (AUTOMATIC ROTATION)
   ========================================================================== */
function initHeroContentSlider() {
  const slider = document.getElementById('heroHomeSlider');
  if (!slider) return;

  const slides = slider.querySelectorAll('.hero-home__slide');
  const dots = document.querySelectorAll('.hero-home__dot');
  const prevBtn = document.getElementById('heroPrevBtn');
  const nextBtn = document.getElementById('heroNextBtn');

  if (!slides.length) return;

  let currentSlide = 0;
  let autoTimer = null;
  const slideInterval = 4000; // 4 seconds automatic rotation

  const showSlide = (index) => {
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, idx) => {
      if (idx === currentSlide) {
        slide.classList.add('is-active');
        slide.setAttribute('aria-hidden', 'false');
      } else {
        slide.classList.remove('is-active');
        slide.setAttribute('aria-hidden', 'true');
      }
    });

    dots.forEach((dot, idx) => {
      if (idx === currentSlide) {
        dot.classList.add('is-active');
        dot.setAttribute('aria-selected', 'true');
      } else {
        dot.classList.remove('is-active');
        dot.setAttribute('aria-selected', 'false');
      }
    });
  };

  const nextSlide = () => {
    showSlide(currentSlide + 1);
  };

  const prevSlide = () => {
    showSlide(currentSlide - 1);
  };

  const startAutoPlay = () => {
    stopAutoPlay();
    autoTimer = setInterval(nextSlide, slideInterval);
  };

  const stopAutoPlay = () => {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  };

  // Dots click listener: immediately switch slide and restart 4s countdown
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const targetIdx = parseInt(dot.getAttribute('data-slide-index'), 10);
      if (!isNaN(targetIdx)) {
        showSlide(targetIdx);
        startAutoPlay();
      }
    });
  });

  // Next / Prev button listeners
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
      startAutoPlay();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      startAutoPlay();
    });
  }

  // Handle tab visibility (pause when user switches away, resume on return)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopAutoPlay();
    } else {
      startAutoPlay();
    }
  });

  // Keyboard navigation when user presses Arrow keys
  window.addEventListener('keydown', (e) => {
    if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) {
      return;
    }
    if (e.key === 'ArrowRight') {
      nextSlide();
      startAutoPlay();
    } else if (e.key === 'ArrowLeft') {
      prevSlide();
      startAutoPlay();
    }
  });

  // Touch Swipe for Mobile Devices
  let touchStartX = 0;
  let touchEndX = 0;

  slider.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  slider.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > 40) {
      if (diff < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
      startAutoPlay();
    }
  }, { passive: true });

  // Start with Slide 0 and begin automatic rotation immediately
  showSlide(0);
  startAutoPlay();
}

/* ==========================================================================
   05. HOME PAGE: SECTION 03 INTERACTIVE PROJECT LEDGER
   ========================================================================== */
function initHomeProjectLedger() {
  const rows = document.querySelectorAll('.project-ledger__row');
  const stageImg = document.getElementById('projectStageImg');
  const stageTitle = document.getElementById('projectStageTitle');
  const stageSpec = document.getElementById('projectStageSpec');
  const stageSubtitle = document.querySelector('.project-stage__subtitle');
  const stageIndexText = document.getElementById('projectStageIndexText');
  const specStrength = document.getElementById('projectSpecStrength');
  const specStandard = document.getElementById('projectSpecStandard');
  const specFire = document.getElementById('projectSpecFire');
  const specWater = document.getElementById('projectSpecWater');
  const stageProducts = document.getElementById('projectStageProducts');
  const stageCtaText = document.getElementById('projectStageCtaText');

  if (!rows.length || !stageImg) return;

  let isTransitioning = false;

  rows.forEach((row) => {
    const activateRow = () => {
      if (row.classList.contains('is-active') && !isTransitioning) return;

      rows.forEach((r) => r.classList.remove('is-active'));
      row.classList.add('is-active');

      const newImg = row.getAttribute('data-image');
      const newTitle = row.getAttribute('data-title');
      const newSpec = row.getAttribute('data-spec');
      const newSubtitle = row.getAttribute('data-subtitle');
      const newIndex = row.getAttribute('data-index');
      const newStrength = row.getAttribute('data-strength');
      const newStandard = row.getAttribute('data-standard');
      const newFire = row.getAttribute('data-fire');
      const newWater = row.getAttribute('data-water');
      const newProducts = row.getAttribute('data-products');
      const newBtnText = row.getAttribute('data-btn-text');

      // Smooth Cross-Fade Transition
      if (newImg && stageImg.getAttribute('src') !== newImg) {
        isTransitioning = true;
        stageImg.style.opacity = '0.3';
        stageImg.style.transform = 'scale(0.985)';

        const tempImage = new Image();
        tempImage.onload = () => {
          stageImg.src = newImg;
          stageImg.alt = newTitle || 'Construction application visual';
          stageImg.style.opacity = '1';
          stageImg.style.transform = 'scale(1)';
          isTransitioning = false;
        };
        tempImage.onerror = () => {
          stageImg.style.opacity = '1';
          stageImg.style.transform = 'scale(1)';
          isTransitioning = false;
        };
        tempImage.src = newImg;
      }

      if (stageTitle && newTitle) stageTitle.textContent = newTitle;
      if (stageSpec && newSpec) stageSpec.textContent = newSpec;
      if (stageSubtitle && newSubtitle) stageSubtitle.textContent = newSubtitle;
      if (stageIndexText && newIndex) stageIndexText.textContent = newIndex;
      if (specStrength && newStrength) specStrength.textContent = newStrength;
      if (specStandard && newStandard) specStandard.textContent = newStandard;
      if (specFire && newFire) specFire.textContent = newFire;
      if (specWater && newWater) specWater.textContent = newWater;
      if (stageCtaText && newBtnText) stageCtaText.textContent = newBtnText;

      // Update Recommended Products Tags
      if (stageProducts && newProducts) {
        const prodList = newProducts.split(',');
        stageProducts.innerHTML = prodList
          .map((prod) => `<a href="products.html" class="rec-tag">${prod.trim()}</a>`)
          .join('');
      }
    };

    row.addEventListener('click', activateRow);
    row.addEventListener('mouseenter', activateRow);
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateRow();
      }
    });
  });
}

/* ==========================================================================
   06. PRODUCTS PAGE: CATALOGUE RENDERING, FILTERING & SORTING
   ========================================================================== */
function initProductsCatalogue() {
  const grid = document.getElementById('productCatalogueGrid');
  if (!grid) return;

  const searchInput = document.getElementById('filterSearch');
  const categorySelect = document.getElementById('filterCategory');
  const sizeSelect = document.getElementById('filterSize');
  const typeSelect = document.getElementById('filterType');
  const appSelect = document.getElementById('filterApplication');
  const sortSelect = document.getElementById('filterSort');
  const clearBtns = document.querySelectorAll('.js-clear-filters');
  const countText = document.getElementById('productCountText');
  const noResultsBox = document.getElementById('noResultsBox');
  const explorerBtns = document.querySelectorAll('.cat-explorer-btn');

  // Check URL parameters for pre-selected category (e.g. products.html?category=Hollow+Concrete+Blocks)
  const params = new URLSearchParams(window.location.search);
  const urlCategory = params.get('category');
  if (urlCategory && categorySelect) {
    const matchingOption = Array.from(categorySelect.options).find(
      (opt) => opt.value.toLowerCase() === urlCategory.toLowerCase()
    );
    if (matchingOption) {
      categorySelect.value = matchingOption.value;
    }
  }

  const syncExplorerHighlight = (selectedCat) => {
    explorerBtns.forEach((btn) => {
      const btnCat = btn.getAttribute('data-category');
      if (btnCat === selectedCat) {
        btn.classList.add('is-active');
      } else {
        btn.classList.remove('is-active');
      }
    });
  };

  const renderCatalogue = () => {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    const cat = categorySelect ? categorySelect.value : 'all';
    const size = sizeSelect ? sizeSelect.value : 'all';
    const type = typeSelect ? typeSelect.value : 'all';
    const app = appSelect ? appSelect.value : 'all';
    const sort = sortSelect ? sortSelect.value : 'default';

    syncExplorerHighlight(cat);

    let filtered = FORMCRETE_PRODUCTS.filter((item) => {
      const matchSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.shortDesc.toLowerCase().includes(query) ||
        item.application.toLowerCase().includes(query);

      const matchCat = cat === 'all' || item.category === cat;
      const matchSize = size === 'all' || item.size === size;
      const matchType = type === 'all' || item.type === type;
      const matchApp = app === 'all' || item.application === app;

      return matchSearch && matchCat && matchSize && matchType && matchApp;
    });

    if (sort === 'name-asc') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'name-desc') {
      filtered.sort((a, b) => b.name.localeCompare(a.name));
    }

    if (countText) {
      countText.textContent = `Showing ${filtered.length} of ${FORMCRETE_PRODUCTS.length} Catalogue Products`;
    }

    grid.innerHTML = '';

    if (filtered.length === 0) {
      if (noResultsBox) noResultsBox.classList.add('is-visible');
      return;
    }

    if (noResultsBox) noResultsBox.classList.remove('is-visible');

    filtered.forEach((prod) => {
      const article = document.createElement('article');
      article.className = 'product-item';
      article.innerHTML = `
        <div class="product-item__media">
          <img src="${prod.image}" alt="${prod.name} — ${prod.category}" loading="lazy" width="480" height="330">
          <span class="product-item__cat-badge">${prod.category}</span>
        </div>
        <div class="product-item__body">
          <h3 class="product-item__title">${prod.name}</h3>
          <div class="product-item__specs">
            <div><span>Dimensions:</span> <strong>${prod.dimensions}</strong></div>
            <div><span>Application:</span> <strong>${prod.application}</strong></div>
          </div>
          <p class="product-item__desc">${prod.shortDesc}</p>
          <div class="product-item__actions">
            <button type="button" class="btn btn--outline-dark btn--sm js-view-details" data-product-id="${prod.id}">
              View Details
            </button>
            <a href="bulk-pricing.html?product=${encodeURIComponent(prod.id)}" class="btn btn--primary btn--sm">
              Request Quote
            </a>
          </div>
        </div>
      `;
      grid.appendChild(article);
    });
  };

  // Event listeners for filters
  if (searchInput) searchInput.addEventListener('input', renderCatalogue);
  if (categorySelect) categorySelect.addEventListener('change', renderCatalogue);
  if (sizeSelect) sizeSelect.addEventListener('change', renderCatalogue);
  if (typeSelect) typeSelect.addEventListener('change', renderCatalogue);
  if (appSelect) appSelect.addEventListener('change', renderCatalogue);
  if (sortSelect) sortSelect.addEventListener('change', renderCatalogue);

  // Category Explorer Buttons click
  explorerBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const chosenCat = btn.getAttribute('data-category');
      if (categorySelect && chosenCat) {
        categorySelect.value = chosenCat;
        renderCatalogue();
        const catalogueSection = document.getElementById('catalogue-section');
        if (catalogueSection) {
          catalogueSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  // Clear filters
  clearBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (categorySelect) categorySelect.value = 'all';
      if (sizeSelect) sizeSelect.value = 'all';
      if (typeSelect) typeSelect.value = 'all';
      if (appSelect) appSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'default';
      renderCatalogue();
    });
  });

  renderCatalogue();
}

/* ==========================================================================
   07. PRODUCTS PAGE: ACCESSIBLE PRODUCT DETAIL MODAL
   ========================================================================== */
function initProductModal() {
  const backdrop = document.getElementById('productModalBackdrop');
  const closeBtn = document.getElementById('productModalClose');
  const grid = document.getElementById('productCatalogueGrid');

  if (!backdrop || !grid) return;

  const modalImg = document.getElementById('modalProductImg');
  const modalCategory = document.getElementById('modalProductCategory');
  const modalTitle = document.getElementById('modalProductTitle');
  const modalDesc = document.getElementById('modalProductDesc');
  const modalDimensions = document.getElementById('modalProductDimensions');
  const modalSize = document.getElementById('modalProductSize');
  const modalType = document.getElementById('modalProductType');
  const modalApplications = document.getElementById('modalProductApplications');
  const modalTech = document.getElementById('modalProductTech');
  const modalQuoteBtn = document.getElementById('modalRequestQuoteBtn');

  let lastFocusedTrigger = null;

  const openModal = (productId, triggerEl) => {
    const prod = FORMCRETE_PRODUCTS.find((p) => p.id === productId);
    if (!prod) return;

    lastFocusedTrigger = triggerEl || null;

    if (modalImg) {
      modalImg.src = prod.image;
      modalImg.alt = `${prod.name} close-up view`;
    }
    if (modalCategory) modalCategory.textContent = prod.category;
    if (modalTitle) modalTitle.textContent = prod.name;
    if (modalDesc) modalDesc.textContent = prod.fullDesc;
    if (modalDimensions) modalDimensions.textContent = prod.dimensions;
    if (modalSize) modalSize.textContent = prod.size;
    if (modalType) modalType.textContent = prod.type;
    if (modalApplications) modalApplications.textContent = prod.applicationsList.join(' • ');
    if (modalTech) modalTech.textContent = prod.technicalInfo;
    if (modalQuoteBtn) {
      modalQuoteBtn.href = `bulk-pricing.html?product=${encodeURIComponent(prod.id)}`;
    }

    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    if (closeBtn) closeBtn.focus();
  };

  const closeModal = () => {
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
    }
  };

  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.js-view-details');
    if (btn) {
      const prodId = btn.getAttribute('data-product-id');
      openModal(prodId, btn);
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
      closeModal();
    }
  });
}

/* ==========================================================================
   08. BULK PRICING PAGE: DYNAMIC QUOTATION FORM & VALIDATION
   ========================================================================== */
function initBulkQuotationForm() {
  const form = document.getElementById('bulkQuoteForm');
  if (!form) return;

  const categorySelect = document.getElementById('quoteCategory');
  const productSelect = document.getElementById('quoteProduct');
  const prefillBanner = document.getElementById('prefillNoticeBanner');
  const prefillProductName = document.getElementById('prefillProductName');
  const feedbackPanel = document.getElementById('bulkFormFeedback');
  const resetBtn = document.getElementById('bulkFormResetBtn');

  const populateProductsByCategory = (selectedCategory, selectedProductId = '') => {
    if (!productSelect) return;
    productSelect.innerHTML = '<option value="">Select Specific Product...</option>';

    const matchingProducts = selectedCategory
      ? FORMCRETE_PRODUCTS.filter((p) => p.category === selectedCategory)
      : FORMCRETE_PRODUCTS;

    matchingProducts.forEach((prod) => {
      const opt = document.createElement('option');
      opt.value = prod.id;
      opt.textContent = `${prod.name} — ${prod.dimensions}`;
      if (prod.id === selectedProductId) {
        opt.selected = true;
      }
      productSelect.appendChild(opt);
    });
  };

  if (categorySelect) {
    categorySelect.addEventListener('change', () => {
      populateProductsByCategory(categorySelect.value);
    });
  }

  // Check URL parameters for ?product=slug
  const params = new URLSearchParams(window.location.search);
  const preselectedId = params.get('product');
  if (preselectedId) {
    const matchedProd = FORMCRETE_PRODUCTS.find((p) => p.id === preselectedId);
    if (matchedProd && categorySelect) {
      categorySelect.value = matchedProd.category;
      populateProductsByCategory(matchedProd.category, matchedProd.id);

      if (prefillBanner && prefillProductName) {
        prefillProductName.textContent = `${matchedProd.name} (${matchedProd.category})`;
        prefillBanner.style.display = 'flex';
      }
    } else {
      populateProductsByCategory('');
    }
  } else {
    populateProductsByCategory('');
  }

  // Validation helper
  const setFieldError = (inputEl, errorMsg) => {
    const group = inputEl.closest('.form-group');
    const errorEl = group ? group.querySelector('.field-error') : null;
    if (errorMsg) {
      inputEl.classList.add('is-invalid');
      if (group) group.classList.add('has-error');
      if (errorEl) errorEl.textContent = errorMsg;
      return false;
    } else {
      inputEl.classList.remove('is-invalid');
      if (group) group.classList.remove('has-error');
      if (errorEl) errorEl.textContent = '';
      return true;
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const companyName = document.getElementById('quoteCompany');
    const contactPerson = document.getElementById('quoteContactPerson');
    const email = document.getElementById('quoteEmail');
    const phone = document.getElementById('quotePhone');
    const quantity = document.getElementById('quoteQuantity');
    const unit = document.getElementById('quoteUnit');
    const location = document.getElementById('quoteLocation');
    const projectType = document.getElementById('quoteProjectType');

    if (!companyName.value.trim()) {
      isValid = setFieldError(companyName, 'Please enter Customer or Company Name.') && isValid;
    } else {
      setFieldError(companyName, '');
    }

    if (!contactPerson.value.trim()) {
      isValid = setFieldError(contactPerson, 'Please enter Contact Person name.') && isValid;
    } else {
      setFieldError(contactPerson, '');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      isValid = setFieldError(email, 'Please enter a valid email address.') && isValid;
    } else {
      setFieldError(email, '');
    }

    const phoneRegex = /^[0-9+\-\s()]{7,20}$/;
    if (!phoneRegex.test(phone.value.trim())) {
      isValid = setFieldError(phone, 'Please enter a valid contact phone number (7–20 digits).') && isValid;
    } else {
      setFieldError(phone, '');
    }

    if (!categorySelect.value) {
      isValid = setFieldError(categorySelect, 'Please select a Product Category.') && isValid;
    } else {
      setFieldError(categorySelect, '');
    }

    if (!productSelect.value) {
      isValid = setFieldError(productSelect, 'Please select a Specific Product.') && isValid;
    } else {
      setFieldError(productSelect, '');
    }

    const qtyNum = Number(quantity.value);
    if (!quantity.value.trim() || isNaN(qtyNum) || qtyNum <= 0) {
      isValid = setFieldError(quantity, 'Please enter a valid required quantity greater than 0.') && isValid;
    } else {
      setFieldError(quantity, '');
    }

    if (!unit.value) {
      isValid = setFieldError(unit, 'Please select a Unit of Measurement.') && isValid;
    } else {
      setFieldError(unit, '');
    }

    if (!location.value.trim()) {
      isValid = setFieldError(location, 'Please specify the Delivery Location / Project Site.') && isValid;
    } else {
      setFieldError(location, '');
    }

    if (!projectType.value) {
      isValid = setFieldError(projectType, 'Please select a Project Type.') && isValid;
    } else {
      setFieldError(projectType, '');
    }

    if (!isValid) {
      if (feedbackPanel) feedbackPanel.classList.remove('is-visible');
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Valid Frontend Demo Feedback
    const selectedProdObj = FORMCRETE_PRODUCTS.find((p) => p.id === productSelect.value);
    const summaryEl = document.getElementById('bulkFeedbackSummary');
    if (summaryEl) {
      summaryEl.textContent = `Frontend Enquiry Demonstration Recorded: ${qtyNum} ${unit.value} of ${
        selectedProdObj ? selectedProdObj.name : productSelect.value
      } for ${companyName.value.trim()} (${location.value.trim()}). Please note: This is a frontend-only demonstration interface; no data has been transmitted to a server.`;
    }
    if (feedbackPanel) {
      feedbackPanel.classList.add('is-visible');
      feedbackPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      populateProductsByCategory('');
      form.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
      form.querySelectorAll('.has-error').forEach((el) => el.classList.remove('has-error'));
      if (feedbackPanel) feedbackPanel.classList.remove('is-visible');
      if (prefillBanner) prefillBanner.style.display = 'none';
    });
  }
}

/* ==========================================================================
   09. CONTACT PAGE: GENERAL ENQUIRY FORM VALIDATION
   ========================================================================== */
function initContactEnquiryForm() {
  const form = document.getElementById('contactEnquiryForm');
  if (!form) return;

  const feedbackPanel = document.getElementById('contactFormFeedback');
  const resetBtn = document.getElementById('contactFormResetBtn');

  const setFieldError = (inputEl, errorMsg) => {
    const group = inputEl.closest('.form-group');
    const errorEl = group ? group.querySelector('.field-error') : null;
    if (errorMsg) {
      inputEl.classList.add('is-invalid');
      if (group) group.classList.add('has-error');
      if (errorEl) errorEl.textContent = errorMsg;
      return false;
    } else {
      inputEl.classList.remove('is-invalid');
      if (group) group.classList.remove('has-error');
      if (errorEl) errorEl.textContent = '';
      return true;
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const fullName = document.getElementById('contactFullName');
    const email = document.getElementById('contactEmail');
    const phone = document.getElementById('contactPhone');
    const enquiryType = document.getElementById('contactEnquiryType');
    const message = document.getElementById('contactMessage');

    if (!fullName.value.trim()) {
      isValid = setFieldError(fullName, 'Please enter your Full Name.') && isValid;
    } else {
      setFieldError(fullName, '');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      isValid = setFieldError(email, 'Please enter a valid Email Address.') && isValid;
    } else {
      setFieldError(email, '');
    }

    const phoneRegex = /^[0-9+\-\s()]{7,20}$/;
    if (!phoneRegex.test(phone.value.trim())) {
      isValid = setFieldError(phone, 'Please enter a valid Phone Number.') && isValid;
    } else {
      setFieldError(phone, '');
    }

    if (!enquiryType.value) {
      isValid = setFieldError(enquiryType, 'Please select an Enquiry Type.') && isValid;
    } else {
      setFieldError(enquiryType, '');
    }

    if (message.value.trim().length < 10) {
      isValid = setFieldError(message, 'Please enter a message of at least 10 characters.') && isValid;
    } else {
      setFieldError(message, '');
    }

    if (!isValid) {
      if (feedbackPanel) feedbackPanel.classList.remove('is-visible');
      const firstInvalid = form.querySelector('.is-invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const summaryEl = document.getElementById('contactFeedbackSummary');
    if (summaryEl) {
      summaryEl.textContent = `Thank you, ${fullName.value.trim()}. Your "${enquiryType.value}" enquiry has been validated in this frontend demonstration. Because this is a static frontend showcase, no message has been dispatched to a backend server.`;
    }
    if (feedbackPanel) {
      feedbackPanel.classList.add('is-visible');
      feedbackPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      form.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
      form.querySelectorAll('.has-error').forEach((el) => el.classList.remove('has-error'));
      if (feedbackPanel) feedbackPanel.classList.remove('is-visible');
    });
  }
}

/* ==========================================================================
   10. ACCESSIBLE FAQ ACCORDIONS
   ========================================================================== */
function initFaqAccordions() {
  const triggers = document.querySelectorAll('.faq-trigger');
  if (!triggers.length) return;

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : trigger.nextElementSibling;

      // Close sibling items in the same container
      const container = trigger.closest('.faq-container');
      if (container) {
        container.querySelectorAll('.faq-trigger').forEach((otherTrigger) => {
          if (otherTrigger !== trigger) {
            otherTrigger.setAttribute('aria-expanded', 'false');
            const otherPanel = otherTrigger.nextElementSibling;
            if (otherPanel) otherPanel.style.maxHeight = null;
          }
        });
      }

      if (isExpanded) {
        trigger.setAttribute('aria-expanded', 'false');
        if (panel) panel.style.maxHeight = null;
      } else {
        trigger.setAttribute('aria-expanded', 'true');
        if (panel) panel.style.maxHeight = `${panel.scrollHeight}px`;
      }
    });
  });
}

/* ==========================================================================
   11. HOME 2: INTERACTIVE PRODUCT SPEC BLUEPRINT SWITCHER (SECTION 02)
   ========================================================================== */
function initHome2SpecSwitcher() {
  const tabs = document.querySelectorAll('.h2-spec-tab');
  if (!tabs.length) return;

  const imgEl = document.getElementById('h2SpecImg');
  const badgeEl = document.getElementById('h2SpecBadge');
  const titleEl = document.getElementById('h2SpecTitle');
  const descEl = document.getElementById('h2SpecDesc');
  const dimEl = document.getElementById('h2SpecDim');
  const coreEl = document.getElementById('h2SpecCore');
  const zoneEl = document.getElementById('h2SpecZone');
  const supplyEl = document.getElementById('h2SpecSupply');
  const linkEl = document.getElementById('h2SpecLink');

  const specData = {
    hollow: {
      img: 'assets/images/home/home2-product-blueprint-showcase.jpg',
      badge: 'SPECIFICATION // HOLLOW MASONRY',
      title: 'Hollow Concrete Blocks',
      desc: 'Engineered with precision internal cavities that reduce structural dead weight while providing clean vertical alignment for reinforcement cores and utility conduits.',
      dim: '390 × 100/150/200 × 190 mm (Sample)',
      core: 'Dual & Multi-Core Cavity Profile',
      zone: 'Framed Infill, Partitions & Envelopes',
      supply: 'Cubed & Strapped Wooden Pallets',
      link: 'products.html?category=Hollow+Concrete+Blocks'
    },
    solid: {
      img: 'assets/images/home/solid-blocks-stack.jpg',
      badge: 'SPECIFICATION // HIGH-DENSITY SOLID',
      title: 'Solid Concrete Blocks',
      desc: 'Full cross-sectional concrete units formed under high vibration-compaction for load-bearing walls, plinth courses, retaining perimeters, and acoustic barriers.',
      dim: '390 × 100/150/200 × 190 mm (Sample)',
      core: '100% Solid Compacted Cross-Section',
      zone: 'Load-Bearing Walls, Plinths & Basements',
      supply: 'Heavy-Duty Yard Pallets',
      link: 'products.html?category=Solid+Concrete+Blocks'
    },
    bricks: {
      img: 'assets/images/home/cement-bricks-stack.jpg',
      badge: 'SPECIFICATION // MODULAR BRICKWORK',
      title: 'Cement Bricks',
      desc: 'Dimensionally uniform modular cement bricks offering crisp edges and consistent mortar joint seating for residential walls, chambers, and architectural detailing.',
      dim: '230 × 110 × 75/90 mm (Sample)',
      core: 'Solid Modular Brick Format',
      zone: 'Residential Masonry & Utility Chambers',
      supply: 'Strapped Pallet Lots',
      link: 'products.html?category=Cement+Bricks'
    },
    pavers: {
      img: 'assets/images/home/paver-blocks-pallet.jpg',
      badge: 'SPECIFICATION // INTERLOCKING HARDSCAPE',
      title: 'Paver Blocks',
      desc: 'High-wear concrete surface pavers in zigzag, I-section dumbbell, rectangular, and square formats engineered for industrial yards, roads, and landscaped plazas.',
      dim: '200 × 100/165 × 60/80 mm (Sample)',
      core: 'Chamfered & Spacer-Nib Interlock',
      zone: 'Industrial Depots, Driveways & Walkways',
      supply: 'Layered Production Pallets',
      link: 'products.html?category=Paver+Blocks'
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-spec-key');
      const data = specData[key];
      if (!data) return;

      tabs.forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');

      if (imgEl) {
        imgEl.src = data.img;
        imgEl.alt = data.title;
      }
      if (badgeEl) badgeEl.textContent = data.badge;
      if (titleEl) titleEl.textContent = data.title;
      if (descEl) descEl.textContent = data.desc;
      if (dimEl) dimEl.textContent = data.dim;
      if (coreEl) coreEl.textContent = data.core;
      if (zoneEl) zoneEl.textContent = data.zone;
      if (supplyEl) supplyEl.textContent = data.supply;
      if (linkEl) linkEl.href = data.link;
    });
  });
}

/* ==========================================================================
   12. HOME 2: INTERACTIVE 6-STAGE MANUFACTURING CONSOLE (SECTION 04)
   ========================================================================== */
function initHome2MfgConsole() {
  const stepBtns = document.querySelectorAll('.h2-mfg-step-btn');
  if (!stepBtns.length) return;

  const imgEl = document.getElementById('h2MfgStageImg');
  const codeEl = document.getElementById('h2MfgStageCode');
  const titleEl = document.getElementById('h2MfgStageTitle');
  const descEl = document.getElementById('h2MfgStageDesc');
  const focusEl = document.getElementById('h2MfgStageFocus');
  const outputEl = document.getElementById('h2MfgStageOutput');
  const progressBar = document.getElementById('h2MfgProgressBar');
  const prevBtn = document.getElementById('h2MfgPrevBtn');
  const nextBtn = document.getElementById('h2MfgNextBtn');

  const stages = [
    {
      code: 'STAGE 01 OF 06 // MATERIAL SELECTION',
      title: '01. Raw Material Preparation',
      desc: 'Crushed stone aggregates, graded sand, and cementitious materials are screened and inspected to ensure clean particle distribution prior to batching.',
      focus: 'Aggregate Screening & Hopper Staging',
      output: 'Graded Mineral Aggregates & Cement Feed',
      img: 'assets/images/manufacturing/stage-01-raw-material-plant.jpg'
    },
    {
      code: 'STAGE 02 OF 06 // HOMOGENEOUS BATCHING',
      title: '02. Material Mixing',
      desc: ' proportioned aggregates, cement, and controlled moisture are blended in industrial mixers to achieve a consistent semi-dry concrete batch.',
      focus: 'Moisture & Mix Uniformity Control',
      output: 'Homogeneous Semi-Dry Concrete Mix',
      img: 'assets/images/manufacturing/stage-02-mixing-facility.jpg'
    },
    {
      code: 'STAGE 03 OF 06 // PRECISION MOULDING',
      title: '03. Block Moulding',
      desc: 'The mixed concrete is fed into precision steel mould boxes configured for the target hollow block, solid unit, cement brick, or paver geometry.',
      focus: 'Cavity & Wall Thickness Accuracy',
      output: 'Mould-Formed Concrete Units',
      img: 'assets/images/manufacturing/stage-03-block-moulding-machine.jpg'
    },
    {
      code: 'STAGE 04 OF 06 // MECHANICAL CONSOLIDATION',
      title: '04. Compaction & Formation',
      desc: 'Synchronized mechanical compaction consolidates the concrete inside the mould so each block achieves dense walls, sharp arris edges, and uniform height.',
      focus: 'High-Density Matrix Consolidation',
      output: 'Freshly Formed Green Blocks on Pallets',
      img: 'assets/images/manufacturing/stage-04-compaction-conveyor.jpg'
    },
    {
      code: 'STAGE 05 OF 06 // CONTROLLED HYDRATION',
      title: '05. Curing',
      desc: 'Palletized blocks are transferred to multi-tier curing racks and dedicated curing yards where moisture and time build structural block strength.',
      focus: 'Curing Rack & Yard Hydration Cycle',
      output: 'Hardened Structural Concrete Units',
      img: 'assets/images/home/home2-automated-curing-rack.jpg'
    },
    {
      code: 'STAGE 06 OF 06 // FINAL VERIFICATION',
      title: '06. Quality Inspection',
      desc: 'Cured batches undergo dimensional caliper checks and visual edge inspection before being cubed, strapped on wooden pallets, and staged for dispatch.',
      focus: 'Dimensional Caliper & Visual Audit',
      output: 'Dispatch-Ready Strapped Block Pallets',
      img: 'assets/images/home/home2-quality-lab-inspection.jpg'
    }
  ];

  let currentIndex = 0;

  const updateStage = (idx) => {
    currentIndex = (idx + stages.length) % stages.length;
    const st = stages[currentIndex];

    stepBtns.forEach((btn, i) => {
      if (i === currentIndex) {
        btn.classList.add('is-active');
      } else {
        btn.classList.remove('is-active');
      }
    });

    if (imgEl) {
      imgEl.src = st.img;
      imgEl.alt = st.title;
    }
    if (codeEl) codeEl.textContent = st.code;
    if (titleEl) titleEl.textContent = st.title;
    if (descEl) descEl.textContent = st.desc;
    if (focusEl) focusEl.textContent = st.focus;
    if (outputEl) outputEl.textContent = st.output;
    if (progressBar) {
      progressBar.style.width = `${((currentIndex + 1) / stages.length) * 100}%`;
    }
  };

  stepBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => updateStage(idx));
  });

  if (prevBtn) prevBtn.addEventListener('click', () => updateStage(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => updateStage(currentIndex + 1));
}

/* ==========================================================================
   13. HOME 2: INTERACTIVE BLOCK APPLICATION & SAMPLE ESTIMATOR (SECTION 06)
   ========================================================================== */
function initHome2BlockEstimator() {
  const zoneSelect = document.getElementById('h2EstZone');
  const areaInput = document.getElementById('h2EstArea');
  if (!zoneSelect || !areaInput) return;

  const recNameEl = document.getElementById('h2EstRecName');
  const recDimEl = document.getElementById('h2EstRecDim');
  const estUnitsEl = document.getElementById('h2EstUnits');
  const estPalletsEl = document.getElementById('h2EstPallets');
  const quoteLinkEl = document.getElementById('h2EstQuoteLink');

  const zoneProfiles = {
    'internal-partition': {
      productId: 'hollow-block-4-inch',
      name: '4-Inch Hollow Block',
      dim: '390 × 100 × 190 mm (Sample)',
      unitsPerSqm: 12.5,
      unitsPerPallet: 120
    },
    'exterior-wall': {
      productId: 'hollow-block-6-inch',
      name: '6-Inch Hollow Block',
      dim: '390 × 150 × 190 mm (Sample)',
      unitsPerSqm: 12.5,
      unitsPerPallet: 90
    },
    'commercial-envelope': {
      productId: 'hollow-block-8-inch',
      name: '8-Inch Hollow Block',
      dim: '390 × 200 × 190 mm (Sample)',
      unitsPerSqm: 12.5,
      unitsPerPallet: 72
    },
    'load-bearing-solid': {
      productId: 'solid-block-6-inch',
      name: '6-Inch Solid Block',
      dim: '390 × 150 × 190 mm (Sample)',
      unitsPerSqm: 12.5,
      unitsPerPallet: 65
    },
    'modular-brickwork': {
      productId: 'standard-cement-brick',
      name: 'Standard Cement Brick',
      dim: '230 × 110 × 75 mm (Sample)',
      unitsPerSqm: 50,
      unitsPerPallet: 400
    },
    'industrial-paving': {
      productId: 'zigzag-paver',
      name: 'Zigzag Interlocking Paver',
      dim: '225 × 112.5 × 80 mm (Sample)',
      unitsPerSqm: 39,
      unitsPerPallet: 320
    }
  };

  const calculateEstimate = () => {
    const profile = zoneProfiles[zoneSelect.value] || zoneProfiles['exterior-wall'];
    const rawArea = Math.max(1, Math.min(50000, Number(areaInput.value) || 100));

    const totalUnits = Math.ceil(rawArea * profile.unitsPerSqm);
    const totalPallets = Math.max(1, Math.ceil(totalUnits / profile.unitsPerPallet));

    if (recNameEl) recNameEl.textContent = profile.name;
    if (recDimEl) recDimEl.textContent = profile.dim;
    if (estUnitsEl) estUnitsEl.textContent = `${totalUnits.toLocaleString()} pcs (Sample)`;
    if (estPalletsEl) estPalletsEl.textContent = `~${totalPallets.toLocaleString()} pallets (Sample)`;
    if (quoteLinkEl) {
      quoteLinkEl.href = `bulk-pricing.html?product=${encodeURIComponent(profile.productId)}`;
    }
  };

  zoneSelect.addEventListener('change', calculateEstimate);
  areaInput.addEventListener('input', calculateEstimate);
  calculateEstimate();
}

/* ==========================================================================
   14. THEME (DARK / LIGHT) & RTL TOGGLE CONTROLLER
   ========================================================================== */
function initThemeAndRTL() {
  const THEME_KEY = 'formcrete_theme';
  const DIR_KEY = 'formcrete_dir';

  const themeButtons = document.querySelectorAll('.theme-toggle-btn');
  const rtlButtons = document.querySelectorAll('.rtl-toggle-btn');

  const applyTheme = (theme) => {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      /* ignore storage quota / sandbox limits */
    }

    themeButtons.forEach((btn) => {
      const isLight = theme === 'light';
      btn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
      btn.setAttribute('title', isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode');
      btn.setAttribute('aria-label', isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode');
    });
  };

  const applyDir = (dir) => {
    if (dir === 'rtl') {
      document.documentElement.setAttribute('dir', 'rtl');
    } else {
      document.documentElement.removeAttribute('dir');
    }
    try {
      localStorage.setItem(DIR_KEY, dir);
    } catch (e) {
      /* ignore storage quota / sandbox limits */
    }

    rtlButtons.forEach((btn) => {
      const isRtl = dir === 'rtl';
      btn.setAttribute('aria-pressed', isRtl ? 'true' : 'false');
      btn.setAttribute('title', isRtl ? 'Switch to LTR' : 'Switch to RTL');
      btn.setAttribute('aria-label', isRtl ? 'Switch to LTR' : 'Switch to RTL');
      const label = btn.querySelector('.rtl-text-label');
      if (label) {
        label.textContent = isRtl ? 'LTR' : 'RTL';
      }
    });
  };

  let currentTheme = 'dark';
  let currentDir = 'ltr';

  try {
    currentTheme = localStorage.getItem(THEME_KEY) || (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
    currentDir = localStorage.getItem(DIR_KEY) || (document.documentElement.getAttribute('dir') === 'rtl' ? 'rtl' : 'ltr');
  } catch (e) {
    currentTheme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    currentDir = document.documentElement.getAttribute('dir') === 'rtl' ? 'rtl' : 'ltr';
  }

  applyTheme(currentTheme);
  applyDir(currentDir);

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const isCurrentlyLight = document.documentElement.getAttribute('data-theme') === 'light';
      applyTheme(isCurrentlyLight ? 'dark' : 'light');
    });
  });

  rtlButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const isCurrentlyRtl = document.documentElement.getAttribute('dir') === 'rtl';
      applyDir(isCurrentlyRtl ? 'ltr' : 'rtl');
    });
  });
}



