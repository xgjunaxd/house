(() => {
  const FRAME_COUNT = 360;
  const REDUCED_MOTION_FRAME = 359;

  // 5 connected architectural residence zones matched to the 360-frame 1080p 3D Steadicam walkthrough
  const CHAMBERS = [
    {
      index: "01 / 05",
      name: "Smoked Cedar & Alabaster Pavilion",
      subtitle: "Oblique entrance past fluted travertine columns into the smoked-oak monolith island and backlit honey alabaster shelving.",
      start: 0.0,
      end: 0.21,
      jump: 0.09,
      thumb: "assets/frames/frame_0036.webp",
    },
    {
      index: "02 / 05",
      name: "Double-Height Olive Atrium",
      subtitle: "Sweeping past a curved lime-plaster wall into the sunken bouclé conversation pit, sunlit courtyard glazing, and mature olive tree.",
      start: 0.21,
      end: 0.47,
      jump: 0.34,
      thumb: "assets/frames/frame_0120.webp",
    },
    {
      index: "03 / 05",
      name: "Amber Resin Acoustic Salon",
      subtitle: "Entering through the tall timber portal to view the illuminated amber resin monolith and chiseled basalt wall reliefs.",
      start: 0.47,
      end: 0.62,
      jump: 0.54,
      thumb: "assets/frames/frame_0195.webp",
    },
    {
      index: "04 / 05",
      name: "Nocturne Timber Suite",
      subtitle: "Orbiting past curved plaster walls into the floating walnut bed platform with concealed lighting and doorway sightlines ahead.",
      start: 0.62,
      end: 0.82,
      jump: 0.74,
      thumb: "assets/frames/frame_0268.webp",
    },
    {
      index: "05 / 05",
      name: "Breccia & Mirror-Water Pavilion",
      subtitle: "Passing through the blackened steel threshold to face book-matched Breccia marble, still mirror water, and the carved stone tub.",
      start: 0.82,
      end: 1.01,
      jump: 0.96,
      thumb: "assets/frames/frame_0345.webp",
    },
  ];

  // Interactive Eye Hotspots synced to exact 3D camera angles and progress windows
  const SPECIMENS = [
    {
      id: "alabaster-shelves",
      code: "SPECIMEN · 01A",
      title: "Backlit Honey Alabaster Shelving",
      room: "Chamber 01 · Smoked Cedar & Alabaster Pavilion",
      desc: "Book-matched translucent Spanish alabaster panels illuminated from behind at 2400K, displaying bespoke stoneware vessels.",
      material: "Spanish Honey Alabaster, Smoked Oak",
      dimensions: "420 × 260 × 45 cm",
      origin: "Aragon Quarry · Hand-honed in Zurich",
      light: "2400K High-CRI Diffusion Matrix",
      frame: "assets/frames/frame_0036.webp",
      pStart: 0.0,
      pEnd: 0.16,
      x: 65,
      y: 36,
      jump: 0.08,
    },
    {
      id: "cedar-monolith",
      code: "SPECIMEN · 01B",
      title: "Fluted Smoked Oak Island",
      room: "Chamber 01 · Smoked Cedar & Alabaster Pavilion",
      desc: "Vertical fluted kiln-smoked European oak monolith paired with a patinated bronze surface beside honed travertine piers.",
      material: "Kiln-Smoked Oak, Acid-Patinated Bronze",
      dimensions: "380 × 110 × 91 cm",
      origin: "Black Forest Timber · Bench-fitted",
      light: "Recessed Pin-Spot Downwash",
      frame: "assets/frames/frame_0045.webp",
      pStart: 0.02,
      pEnd: 0.19,
      x: 42,
      y: 72,
      jump: 0.1,
    },
    {
      id: "boucle-rotunda",
      code: "SPECIMEN · 02A",
      title: "Sunken Bouclé Conversation Pit",
      room: "Chamber 02 · Double-Height Olive Atrium",
      desc: "Circular raw wool bouclé modular pit recessed cleanly into honed travertine flooring around a split-stone low table.",
      material: "Unbleached Belgian Bouclé, Roman Travertine",
      dimensions: "Ø 380 × 68 cm",
      origin: "Antwerp Loom · Carved in Tivoli",
      light: "Natural Courtyard Glazing",
      frame: "assets/frames/frame_0120.webp",
      pStart: 0.26,
      pEnd: 0.4,
      x: 46,
      y: 74,
      jump: 0.33,
    },
    {
      id: "oculus-olive",
      code: "SPECIMEN · 02B",
      title: "Double-Height Olive & Courtyard",
      room: "Chamber 02 · Double-Height Olive Atrium",
      desc: "Mature Mediterranean olive tree framed against two-story steel-mullioned glazing bridging the indoor atrium and garden court.",
      material: "Cast Limestone Planter, Blackened Steel Mullions",
      dimensions: "Ø 210 × 410 cm",
      origin: "Girona Nursery · Steel by Atelier Sable",
      light: "Double-Height Daylight Aperture",
      frame: "assets/frames/frame_0135.webp",
      pStart: 0.28,
      pEnd: 0.44,
      x: 60,
      y: 42,
      jump: 0.36,
    },
    {
      id: "amber-resin-table",
      code: "SPECIMEN · 03A",
      title: "Luminous Amber Resin Monolith",
      room: "Chamber 03 · Amber Resin Acoustic Salon",
      desc: "Hand-cast translucent amber bio-resin top anchored onto dark fractured stone with internal optical warm glow.",
      material: "Cast Amber Resin, Fractured Basalt & Travertine",
      dimensions: "260 × 105 × 76 cm",
      origin: "Kyoto Resin Craft · Italian Stone",
      light: "Internal 2200K Core Illumination",
      frame: "assets/frames/frame_0195.webp",
      pStart: 0.49,
      pEnd: 0.61,
      x: 48,
      y: 72,
      jump: 0.54,
    },
    {
      id: "basalt-reliefs",
      code: "SPECIMEN · 03B",
      title: "Carved Basalt Wall Reliefs",
      room: "Chamber 03 · Amber Resin Acoustic Salon",
      desc: "Geometric chiseled volcanic basalt relief panels recessed into lime plaster walls beneath a coffered timber ceiling.",
      material: "Chiseled Volcanic Basalt, Coffered Cedar",
      dimensions: "110 × 165 × 9 cm (Each)",
      origin: "Eifel Quarry · Sculpted Series",
      light: "Narrow-Beam Gallery Track",
      frame: "assets/frames/frame_0188.webp",
      pStart: 0.49,
      pEnd: 0.59,
      x: 24,
      y: 42,
      jump: 0.53,
    },
    {
      id: "nocturne-platform",
      code: "SPECIMEN · 04A",
      title: "Floating Walnut Suite & Cove Light",
      room: "Chamber 04 · Nocturne Timber Suite",
      desc: "Cantilevered smoked walnut platform bed resting on warm plinth lighting with direct threshold sightlines to the stone bath.",
      material: "Smoked European Walnut, Charcoal Linen",
      dimensions: "290 × 235 × 34 cm",
      origin: "Zurich Joinery Bench",
      light: "Headboard & Plinth Architectural Grazing",
      frame: "assets/frames/frame_0268.webp",
      pStart: 0.68,
      pEnd: 0.81,
      x: 38,
      y: 66,
      jump: 0.74,
    },
    {
      id: "breccia-slabs",
      code: "SPECIMEN · 05A",
      title: "Book-Matched Breccia Marble Wall",
      room: "Chamber 05 · Breccia & Mirror-Water Pavilion",
      desc: "Symmetrical floor-to-ceiling book-matched Breccia Calacatta slabs washed from above beside an indoor mirror pool.",
      material: "Book-Matched Breccia Calacatta, Vein-Cut Travertine",
      dimensions: "320 × 340 cm",
      origin: "Carrara Quarry · Milan Fabricators",
      light: "Recessed Skylight Wash & Floor Spots",
      frame: "assets/frames/frame_0345.webp",
      pStart: 0.87,
      pEnd: 1.01,
      x: 48,
      y: 38,
      jump: 0.95,
    },
    {
      id: "stone-soaking-vessel",
      code: "SPECIMEN · 05B",
      title: "Carved Travertine Vessel & Mirror Pool",
      room: "Chamber 05 · Breccia & Mirror-Water Pavilion",
      desc: "Hand-hollowed monolithic travertine soaking vessel resting beside a quiet architectural reflection basin and wall-mounted spout.",
      material: "Solid Carved Roman Travertine, Brushed Steel",
      dimensions: "185 × 95 × 58 cm",
      origin: "Vicenza Stone Works",
      light: "Submerged Pool Perimeter Glow",
      frame: "assets/frames/frame_0355.webp",
      pStart: 0.91,
      pEnd: 1.01,
      x: 86,
      y: 66,
      jump: 0.98,
    },
  ];

  const gallerySequence = document.getElementById("gallerySequence");
  const galleryStage = document.getElementById("galleryStage");
  const stagePoster = document.getElementById("stagePoster");
  const canvas = document.getElementById("stageCanvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  const hotspotsLayer = document.getElementById("hotspotsLayer");
  const chamberIndexEl = document.getElementById("chamberIndex");
  const chamberNameEl = document.getElementById("chamberName");
  const chamberSubtitleEl = document.getElementById("chamberSubtitle");
  const meterFill = document.getElementById("meterFill");
  const railSteps = [...document.querySelectorAll(".rail-step")];

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const frameCache = new Array(FRAME_COUNT);
  let targetProgress = 0;
  let currentProgress = 0;
  let lastDrawnFrame = -1;
  let rafId = 0;
  let autoTourActive = false;
  let autoTourRaf = 0;
  let activeSpecimen = null;

  // Build Eye Hotspots DOM
  const hotspotButtons = SPECIMENS.map((spec) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "eye-hotspot";
    btn.style.left = `${spec.x}%`;
    btn.style.top = `${spec.y}%`;
    btn.setAttribute("aria-label", `Inspect ${spec.title}`);
    btn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z"/>
        <circle cx="12" cy="12" r="2.7"/>
      </svg>
      <span class="hotspot-tip">${spec.title}</span>
    `;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openSpecimen(spec);
    });
    hotspotsLayer.appendChild(btn);
    return { spec, btn };
  });

  // Populate Floor 02 Archive Grid + Lower Catalogue Cards
  const floorArchiveGrid = document.getElementById("floorArchiveGrid");
  SPECIMENS.forEach((spec) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "floor-card";
    card.innerHTML = `
      <img src="${spec.frame}" alt="${spec.title}" loading="lazy">
      <div class="floor-card-body">
        <small>${spec.code}</small>
        <strong>${spec.title}</strong>
        <span>${spec.material}</span>
      </div>
    `;
    card.addEventListener("click", () => {
      closeFloorArchive();
      scrollToProgress(spec.jump);
      setTimeout(() => openSpecimen(spec), 420);
    });
    floorArchiveGrid.appendChild(card);
  });

  const catalogueCards = document.getElementById("catalogueCards");
  CHAMBERS.forEach((ch) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "room-card";
    card.innerHTML = `
      <img src="${ch.thumb}" alt="${ch.name}" loading="lazy">
      <div class="room-card-info">
        <small>CHAMBER ${ch.index}</small>
        <strong>${ch.name}</strong>
        <span>${ch.subtitle}</span>
      </div>
    `;
    card.addEventListener("click", () => {
      scrollToProgress(ch.jump);
    });
    catalogueCards.appendChild(card);
  });

  // Frame Loading & Canvas Rendering
  function framePath(index) {
    return `assets/frames/frame_${String(index + 1).padStart(4, "0")}.webp`;
  }

  function loadFrame(index) {
    if (index < 0 || index >= FRAME_COUNT || frameCache[index]) return;
    const img = new Image();
    img.decoding = "async";
    img.src = framePath(index);
    img.onload = () => {
      if (index === 0 || Math.abs(index - Math.round(currentProgress * (FRAME_COUNT - 1))) <= 3) {
        canvas.classList.add("is-ready");
        drawFrame(Math.round(currentProgress * (FRAME_COUNT - 1)));
      }
    };
    frameCache[index] = img;
  }

  function preloadPriorityFrames() {
    loadFrame(0);
    loadFrame(REDUCED_MOTION_FRAME);
    for (let i = 0; i < FRAME_COUNT; i += 8) {
      loadFrame(i);
    }
    let next = 1;
    const batchLoad = () => {
      const limit = Math.min(FRAME_COUNT, next + 12);
      for (; next < limit; next++) {
        loadFrame(next);
      }
      if (next < FRAME_COUNT) {
        if ("requestIdleCallback" in window) {
          window.requestIdleCallback(batchLoad, { timeout: 250 });
        } else {
          setTimeout(batchLoad, 36);
        }
      }
    };
    setTimeout(batchLoad, 80);
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.floor(galleryStage.clientWidth * dpr));
    const height = Math.max(1, Math.floor(galleryStage.clientHeight * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      lastDrawnFrame = -1;
      drawFrame(Math.round(currentProgress * (FRAME_COUNT - 1)));
    }
  }

  function findNearestLoadedFrame(targetIndex) {
    const exact = frameCache[targetIndex];
    if (exact && exact.complete && exact.naturalWidth > 0) return exact;
    for (let offset = 1; offset < FRAME_COUNT; offset++) {
      if (targetIndex + offset < FRAME_COUNT) {
        const f = frameCache[targetIndex + offset];
        if (f && f.complete && f.naturalWidth > 0) return f;
      }
      if (targetIndex - offset >= 0) {
        const b = frameCache[targetIndex - offset];
        if (b && b.complete && b.naturalWidth > 0) return b;
      }
    }
    return stagePoster.complete && stagePoster.naturalWidth > 0 ? stagePoster : null;
  }

  function drawCover(img) {
    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    if (!cw || !ch || !iw || !ih) return;

    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) * 0.5;
    const dy = (ch - dh) * 0.5;
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  function drawFrame(frameIndex) {
    const clamped = Math.max(0, Math.min(FRAME_COUNT - 1, frameIndex));
    const img = findNearestLoadedFrame(clamped);
    if (!img) return;
    if (clamped === lastDrawnFrame && img === frameCache[clamped]) return;
    drawCover(img);
    if (img === frameCache[clamped]) {
      lastDrawnFrame = clamped;
    }
  }

  function updateUI(progress) {
    meterFill.style.transform = `scaleY(${Math.max(0.06, progress).toFixed(4)})`;

    let activeIdx = 0;
    for (let i = 0; i < CHAMBERS.length; i++) {
      if (progress >= CHAMBERS[i].start && progress < CHAMBERS[i].end) {
        activeIdx = i;
        break;
      }
    }
    if (progress >= CHAMBERS[CHAMBERS.length - 1].start) {
      activeIdx = CHAMBERS.length - 1;
    }

    const ch = CHAMBERS[activeIdx];
    chamberIndexEl.textContent = ch.index;
    chamberNameEl.textContent = ch.name;
    chamberSubtitleEl.textContent = ch.subtitle;
    railSteps.forEach((step, idx) => step.classList.toggle("is-active", idx === activeIdx));

    hotspotButtons.forEach(({ spec, btn }) => {
      const visible = !reducedMotion && progress >= spec.pStart && progress <= spec.pEnd;
      btn.classList.toggle("is-visible", visible);
    });

    updateAmbientAudio(activeIdx);
  }

  function computeScrollProgress() {
    if (reducedMotion) return 1;
    const rect = gallerySequence.getBoundingClientRect();
    const distance = Math.max(1, gallerySequence.offsetHeight - window.innerHeight);
    return Math.min(1, Math.max(0, -rect.top / distance));
  }

  function tick() {
    rafId = 0;
    const diff = targetProgress - currentProgress;
    if (Math.abs(diff) < 0.0005) {
      currentProgress = targetProgress;
    } else {
      currentProgress += diff * 0.22;
      rafId = window.requestAnimationFrame(tick);
    }

    const frameIndex = reducedMotion
      ? REDUCED_MOTION_FRAME
      : Math.round(currentProgress * (FRAME_COUNT - 1));
    drawFrame(frameIndex);
    updateUI(currentProgress);
  }

  function requestRender() {
    targetProgress = computeScrollProgress();
    if (!rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  }

  function scrollToProgress(p) {
    stopAutoTour();
    const distance = Math.max(1, gallerySequence.offsetHeight - window.innerHeight);
    const top = gallerySequence.offsetTop + p * distance;
    window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
  }

  // Horizontal Trackpad Swipe + Click-and-Drag Panning Support
  galleryStage.addEventListener("wheel", (e) => {
    if (!floorArchive.hidden || !specimenDrawer.hidden || !infoModal.hidden || !filmModal.hidden) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
      e.preventDefault();
      stopAutoTour();
      window.scrollBy({ top: e.deltaX * 1.35, behavior: "auto" });
    }
  }, { passive: false });

  let dragStartX = 0;
  let dragStartY = 0;
  let isDragging = false;

  galleryStage.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button, a, .perimeter-frame, .eye-hotspot")) return;
    isDragging = true;
    dragStartX = e.clientX;
    dragStartY = window.scrollY;
    galleryStage.classList.add("is-dragging");
    stopAutoTour();
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = dragStartX - e.clientX;
    window.scrollTo({ top: Math.max(0, dragStartY + dx * 2.1), behavior: "auto" });
  });

  window.addEventListener("pointerup", () => {
    if (!isDragging) return;
    isDragging = false;
    galleryStage.classList.remove("is-dragging");
  });

  // Auto-Glide Tour Toggle
  const autoTourBtn = document.getElementById("autoTourBtn");
  function stopAutoTour() {
    autoTourActive = false;
    autoTourBtn.classList.remove("is-playing");
    autoTourBtn.setAttribute("aria-pressed", "false");
    if (autoTourRaf) {
      window.cancelAnimationFrame(autoTourRaf);
      autoTourRaf = 0;
    }
  }

  function stepAutoTour() {
    if (!autoTourActive) return;
    const distance = Math.max(1, gallerySequence.offsetHeight - window.innerHeight);
    if (window.scrollY >= gallerySequence.offsetTop + distance - 2) {
      stopAutoTour();
      return;
    }
    window.scrollBy({ top: Math.max(1.6, distance / 900), behavior: "auto" });
    autoTourRaf = window.requestAnimationFrame(stepAutoTour);
  }

  autoTourBtn.addEventListener("click", () => {
    if (autoTourActive) {
      stopAutoTour();
    } else {
      if (window.scrollY >= gallerySequence.offsetTop + gallerySequence.offsetHeight - window.innerHeight) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
      autoTourActive = true;
      autoTourBtn.classList.add("is-playing");
      autoTourBtn.setAttribute("aria-pressed", "true");
      autoTourRaf = window.requestAnimationFrame(stepAutoTour);
    }
  });

  // Jump Listeners
  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      galleriesDropdown.hidden = true;
      galleriesBtn.setAttribute("aria-expanded", "false");
      scrollToProgress(Number(btn.dataset.jump || 0));
    });
  });

  document.getElementById("returnStartBtn").addEventListener("click", (e) => {
    e.preventDefault();
    scrollToProgress(0);
  });

  document.getElementById("brandHomeBtn").addEventListener("click", (e) => {
    e.preventDefault();
    closeFloorArchive();
    scrollToProgress(0);
  });

  // Galleries Dropdown
  const galleriesBtn = document.getElementById("galleriesBtn");
  const galleriesDropdown = document.getElementById("galleriesDropdown");
  galleriesBtn.addEventListener("click", () => {
    const open = galleriesDropdown.hidden;
    galleriesDropdown.hidden = !open;
    galleriesBtn.setAttribute("aria-expanded", String(open));
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenuPop = document.getElementById("mobileMenuPop");
  mobileMenuBtn.addEventListener("click", () => {
    const open = mobileMenuPop.hidden;
    mobileMenuPop.hidden = !open;
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
  });

  // Floor 02 Overlay
  const floorsBtn = document.getElementById("floorsBtn");
  const floorsLabel = document.getElementById("floorsLabel");
  const floorArchive = document.getElementById("floorArchive");
  const closeFloorBtn = document.getElementById("closeFloorBtn");
  const mobileFloorBtn = document.getElementById("mobileFloorBtn");

  function openFloorArchive() {
    stopAutoTour();
    mobileMenuPop.hidden = true;
    floorArchive.hidden = false;
    floorsBtn.setAttribute("aria-expanded", "true");
    floorsLabel.textContent = "Floors · 02";
  }

  function closeFloorArchive() {
    floorArchive.hidden = true;
    floorsBtn.setAttribute("aria-expanded", "false");
    floorsLabel.textContent = "Floors · 01";
  }

  floorsBtn.addEventListener("click", () => {
    if (floorArchive.hidden) openFloorArchive();
    else closeFloorArchive();
  });
  mobileFloorBtn.addEventListener("click", openFloorArchive);
  closeFloorBtn.addEventListener("click", closeFloorArchive);

  // Specimen Drawer
  const specimenDrawer = document.getElementById("specimenDrawer");
  const closeSpecBtn = document.getElementById("closeSpecBtn");
  const inquireSpecBtn = document.getElementById("inquireSpecBtn");

  function openSpecimen(spec) {
    activeSpecimen = spec;
    stopAutoTour();
    document.getElementById("specCode").textContent = spec.code;
    document.getElementById("specTitle").textContent = spec.title;
    document.getElementById("specRoom").textContent = spec.room;
    document.getElementById("specDesc").textContent = spec.desc;
    document.getElementById("specMaterial").textContent = spec.material;
    document.getElementById("specDimensions").textContent = spec.dimensions;
    document.getElementById("specOrigin").textContent = spec.origin;
    document.getElementById("specLight").textContent = spec.light;
    const imgEl = document.getElementById("specImg");
    imgEl.src = spec.frame;
    imgEl.alt = spec.title;
    specimenDrawer.hidden = false;
    closeSpecBtn.focus();
  }

  closeSpecBtn.addEventListener("click", () => {
    specimenDrawer.hidden = true;
  });
  specimenDrawer.addEventListener("click", (e) => {
    if (e.target === specimenDrawer) specimenDrawer.hidden = true;
  });

  inquireSpecBtn.addEventListener("click", () => {
    specimenDrawer.hidden = true;
    openInfoPanel("contact", activeSpecimen ? activeSpecimen.title : "");
  });

  // Info Modal (Events, Locations, Contact)
  const infoModal = document.getElementById("infoModal");
  const infoModalEyebrow = document.getElementById("infoModalEyebrow");
  const infoModalTitle = document.getElementById("infoModalTitle");
  const infoModalBody = document.getElementById("infoModalBody");
  const closeInfoBtn = document.getElementById("closeInfoBtn");

  function openInfoPanel(type, prefillSubject = "") {
    mobileMenuPop.hidden = true;
    galleriesDropdown.hidden = true;
    stopAutoTour();

    if (type === "events") {
      infoModalEyebrow.textContent = "EXHIBITION CALENDAR · 2026";
      infoModalTitle.textContent = "Events & Private Viewings";
      infoModalBody.innerHTML = `
        <div class="info-list">
          <div class="info-item"><small>JAN 18 · ZURICH VAULT</small><strong>Alabaster &amp; Acoustic Resonance</strong><p>Nocturnal candlelight listening study inside Chamber 03 with live modular synthesizer textures.</p></div>
          <div class="info-item"><small>FEB 04 · MILAN YARD</small><strong>Splitting Breccia: Quarry to Archive</strong><p>Open-floor demonstration of dry-matched Calacatta and basalt monoliths with stone master Lorenzo Conti.</p></div>
          <div class="info-item"><small>FEB 21 · KYOTO ANNEX</small><strong>Kiln-Smoked Cedar Joinery Study</strong><p>Architectural symposium examining traditional yakisugi surface preservation and unlacquered bronze.</p></div>
        </div>
      `;
    } else if (type === "locations") {
      infoModalEyebrow.textContent = "GLOBAL PAVILIONS";
      infoModalTitle.textContent = "Locations & Viewing Hours";
      infoModalBody.innerHTML = `
        <div class="info-list">
          <div class="info-item"><small>ZURICH · FLAGSHIP</small><strong>Limmatquai 84, 8001 Zürich</strong><p>Tuesday – Saturday · 10:00 – 19:00 · Full five-chamber monolithic showroom.</p></div>
          <div class="info-item"><small>MILAN · STONE ARCHIVE</small><strong>Via Solferino 29, 20121 Milano</strong><p>Monday – Friday · By architectural appointment · Full-height Breccia &amp; travertine library.</p></div>
          <div class="info-item"><small>KYOTO · TIMBER ANNEX</small><strong>Nakagyo-ku, Kyoto 604-8006</strong><p>Wednesday – Sunday · 11:00 – 18:00 · Acoustic resin and smoked-cedar prototype house.</p></div>
        </div>
      `;
    } else {
      infoModalEyebrow.textContent = "ARCHITECTURAL COMMISSION";
      infoModalTitle.textContent = "Contact & Dossier Request";
      infoModalBody.innerHTML = `
        <form class="contact-form" id="contactForm">
          <input type="text" id="contactName" required placeholder="Your name or studio">
          <input type="email" id="contactEmail" required placeholder="studio@example.com">
          <input type="text" id="contactSubject" value="${prefillSubject ? `Commission inquiry: ${prefillSubject}` : ""}" placeholder="Chamber or stone specimen of interest">
          <textarea id="contactMsg" rows="3" placeholder="Project location, dimensions, or viewing appointment request"></textarea>
          <button type="submit" class="primary-action-btn">Send Architectural Inquiry</button>
          <p class="form-status" id="contactStatus" role="status" aria-live="polite"></p>
        </form>
      `;
      const form = document.getElementById("contactForm");
      const status = document.getElementById("contactStatus");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("contactEmail").value.trim();
        status.textContent = `Dossier & material sample request logged for ${email}.`;
        form.reset();
      });
    }

    infoModal.hidden = false;
    closeInfoBtn.focus();
  }

  document.querySelectorAll("[data-panel]").forEach((btn) => {
    btn.addEventListener("click", () => openInfoPanel(btn.dataset.panel));
  });
  closeInfoBtn.addEventListener("click", () => {
    infoModal.hidden = true;
  });
  infoModal.addEventListener("click", (e) => {
    if (e.target === infoModal) infoModal.hidden = true;
  });

  // 1080p Film Modal
  const filmModal = document.getElementById("filmModal");
  const openFilmBtn = document.getElementById("openFilmBtn");
  const closeFilmBtn = document.getElementById("closeFilmBtn");
  const galleryFilmVideo = document.getElementById("galleryFilmVideo");

  function closeFilm() {
    galleryFilmVideo.pause();
    filmModal.hidden = true;
  }

  openFilmBtn.addEventListener("click", () => {
    stopAutoTour();
    filmModal.hidden = false;
    galleryFilmVideo.currentTime = 0;
    galleryFilmVideo.play().catch(() => {});
  });
  closeFilmBtn.addEventListener("click", closeFilm);
  filmModal.addEventListener("click", (e) => {
    if (e.target === filmModal) closeFilm();
  });

  // Generative Ambient Web Audio Acoustics (Optional, muted by default)
  const soundToggleBtn = document.getElementById("soundToggleBtn");
  const soundStateLabel = document.getElementById("soundStateLabel");
  let audioCtx = null;
  let masterGain = null;
  let oscA = null;
  let oscB = null;
  let filterNode = null;
  let audioOn = false;
  const ROOM_FREQS = [110, 123.47, 146.83, 98.0, 130.81];

  function toggleAudio() {
    if (!audioCtx) {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      audioCtx = new AudioContextCtor();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0;
      filterNode = audioCtx.createBiquadFilter();
      filterNode.type = "lowpass";
      filterNode.frequency.value = 380;

      oscA = audioCtx.createOscillator();
      oscA.type = "sine";
      oscA.frequency.value = ROOM_FREQS[0];

      oscB = audioCtx.createOscillator();
      oscB.type = "triangle";
      oscB.frequency.value = ROOM_FREQS[0] * 1.5;

      oscA.connect(filterNode);
      oscB.connect(filterNode);
      filterNode.connect(masterGain);
      masterGain.connect(audioCtx.destination);
      oscA.start();
      oscB.start();
    }

    audioOn = !audioOn;
    if (audioCtx.state === "suspended") audioCtx.resume();
    masterGain.gain.setTargetAtTime(audioOn ? 0.035 : 0, audioCtx.currentTime, 0.25);
    soundToggleBtn.classList.toggle("is-on", audioOn);
    soundToggleBtn.setAttribute("aria-pressed", String(audioOn));
    soundStateLabel.textContent = audioOn ? "Sound On" : "Muted";
  }

  function updateAmbientAudio(roomIdx) {
    if (!audioOn || !audioCtx || !oscA || !oscB) return;
    const base = ROOM_FREQS[roomIdx] || 110;
    oscA.frequency.setTargetAtTime(base, audioCtx.currentTime, 0.45);
    oscB.frequency.setTargetAtTime(base * 1.5, audioCtx.currentTime, 0.45);
  }

  soundToggleBtn.addEventListener("click", toggleAudio);

  // Global Keyboard Shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!galleriesDropdown.hidden) galleriesDropdown.hidden = true;
      if (!mobileMenuPop.hidden) mobileMenuPop.hidden = true;
      if (!specimenDrawer.hidden) specimenDrawer.hidden = true;
      if (!infoModal.hidden) infoModal.hidden = true;
      if (!filmModal.hidden) closeFilm();
      if (!floorArchive.hidden) closeFloorArchive();
    }
  });

  window.addEventListener("scroll", requestRender, { passive: true });
  window.addEventListener("resize", () => {
    resizeCanvas();
    requestRender();
  });

  resizeCanvas();
  if (reducedMotion) {
    loadFrame(REDUCED_MOTION_FRAME);
    currentProgress = 1;
    targetProgress = 1;
    drawFrame(REDUCED_MOTION_FRAME);
    updateUI(1);
  } else {
    preloadPriorityFrames();
    currentProgress = computeScrollProgress();
    targetProgress = currentProgress;
    drawFrame(Math.round(currentProgress * (FRAME_COUNT - 1)));
    updateUI(currentProgress);
  }
})();
