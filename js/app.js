/* ============================================================
   SAGE ARTS — Interactive layer
============================================================ */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------- PRELOADER ---------- */
  window.addEventListener('load', () => {
    setTimeout(() => $('#preloader')?.classList.add('done'), 900);
  });
  // Safety fallback: even if IntersectionObserver misfires (iframe quirks etc.),
  // force every .reveal element to show after 2.5s so nothing stays hidden.
  setTimeout(() => document.body.classList.add('reveal-fallback'), 2500);


  /* ---------- YEAR ---------- */
  const yr = $('#year'); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- THEME TOGGLE (FIXED) ---------- */
  const body = document.body;
  const savedTheme = localStorage.getItem('sage-theme');
  if (savedTheme) body.setAttribute('data-theme', savedTheme);

  const themeBtn = $('#themeToggle');
  themeBtn?.addEventListener('click', () => {
    const cur = body.getAttribute('data-theme') || 'dark';
    const next = cur === 'dark' ? 'light' : 'dark';
    body.setAttribute('data-theme', next);
    localStorage.setItem('sage-theme', next);
    themeBtn.style.transform = 'rotate(360deg)';
    setTimeout(() => themeBtn.style.transform = '', 500);
  });

  /* ---------- HAMBURGER (FIXED) ---------- */
  const hamburger = $('#hamburger');
  const navMenu = $('#navMenu');
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
  });
  $$('#navMenu a').forEach(a => a.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    navMenu?.classList.remove('open');
  }));

  /* ---------- SCROLL PROGRESS + NAV ---------- */
  const sp = $('#scrollProgress');
  const toTop = $('#toTop');
  window.addEventListener('scroll', () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    if (sp) sp.style.width = pct + '%';
    if (toTop) toTop.classList.toggle('show', h.scrollTop > 600);
  });
  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- CUSTOM CURSOR ---------- */
  const cursor = $('#cursor');
  if (cursor && matchMedia('(hover:hover)').matches) {
    const dot = $('.cursor__dot', cursor);
    const ring = $('.cursor__ring', cursor);
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left = mx + 'px'; dot.style.top = my + 'px'; });
    (function loop() { rx += (mx - rx) * .18; ry += (my - ry) * .18; ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', e => {
      if (e.target.closest('a,button,.float-card,.about__img,.masonry__item,.service,input,textarea,select')) cursor.classList.add('hover');
    });
    document.addEventListener('mouseout', () => cursor.classList.remove('hover'));
  }

  /* ---------- PARTICLES (stars) — reduced for calm vibe ---------- */
  const particles = $('#particles');
  if (particles) {
    const COLORS = ['#E8B339', '#10B981', '#0EA5E9', '#06B6D4'];
    for (let i = 0; i < 14; i++) {
      const p = document.createElement('span');
      p.className = 'particle';
      const sz = 3 + Math.random() * 5;
      p.style.cssText = `width:${sz}px;height:${sz}px;background:${COLORS[i % 4]};left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-duration:${18 + Math.random() * 22}s;animation-delay:${-Math.random() * 20}s;box-shadow:0 0 ${sz * 3}px ${COLORS[i % 4]};opacity:${.35 + Math.random() * .35}`;
      particles.appendChild(p);
    }
  }

  /* ---------- CRYSTAL SHARDS (hero) — reduced ---------- */
  const crystals = $('#crystals');
  if (crystals) {
    for (let i = 0; i < 9; i++) {
      const c = document.createElement('span');
      c.className = 'crystal';
      const w = 8 + Math.random() * 12;
      const h = 30 + Math.random() * 80;
      c.style.cssText = `width:${w}px;height:${h}px;left:${Math.random()*100}%;top:${100 + Math.random()*20}%;animation-duration:${12 + Math.random()*14}s;animation-delay:${-Math.random()*14}s;opacity:${.3 + Math.random()*.35}`;
      crystals.appendChild(c);
    }
  }


  const balls = $('#balls');
  if (balls) {
    const COLORS = ['#E8B339', '#10B981', '#0EA5E9', '#06B6D4', '#F59E0B'];
    for (let i = 0; i < 5; i++) {
      const b = document.createElement('span');
      b.className = 'ball';
      const sz = 22 + Math.random() * 50;
      b.style.cssText = `width:${sz}px;height:${sz}px;background:radial-gradient(circle at 30% 30%, #fff, ${COLORS[i % COLORS.length]});left:${Math.random() * 100}%;top:${Math.random() * 100}%;--tx:${(Math.random() - .5) * 180}px;--ty:${(Math.random() - .5) * 180}px;animation-duration:${6 + Math.random() * 6}s;animation-delay:${-Math.random() * 4}s;box-shadow:0 0 24px ${COLORS[i % COLORS.length]};opacity:.4`;
      balls.appendChild(b);
    }
  }

  /* ============================================================
     DATA: Services
  ============================================================ */
  const SERVICES = [
    { icon: '💡', title: '3D LED Signage', tag: 'Signage', img: 'assets/images/IMG-20260605-WA0030.jpg', desc: 'Illuminated 3D channel-letter signboards with custom LED backlighting. Built for storefronts, corporate offices and brand activations.', grad: 'linear-gradient(135deg,#FFD60A,#FB923C)' },
    { icon: '🔆', title: 'Acrylic Light Boxes', tag: 'Signage', img: 'assets/images/IMG-20260605-WA0028.jpg', desc: 'Crisp, durable acrylic faces with bright internal LED lighting. Designed for visibility day and night.', grad: 'linear-gradient(135deg,#38BDF8,#22C55E)' },
    { icon: '🖼️', title: 'Acrylic Portrait Frames', tag: 'Frames', img: 'assets/images/IMG-20260605-WA0029.jpg', desc: 'Premium UV-printed acrylic portraits with steel stand-off mounts. Birthday gifts, weddings, memorials and corporate awards.', grad: 'linear-gradient(135deg,#EC4899,#A855F7)' },
    { icon: '🎨', title: 'High-Gloss Portraits', tag: 'Portraits', img: 'assets/images/IMG-20260605-WA0031.jpg', desc: 'Gallery-grade portrait printing on glass-finish acrylic. Vivid color, deep blacks, archival quality.', grad: 'linear-gradient(135deg,#EC4899,#FFD60A)' },
    { icon: '👗', title: 'Fashion Portrait Boards', tag: 'Portraits', img: 'assets/images/IMG-20260605-WA0033.jpg', desc: 'Custom fashion portrait boards with multi-pose collage layouts and bold neon accent borders.', grad: 'linear-gradient(135deg,#A855F7,#38BDF8)' },
    { icon: '✨', title: 'LED Neon Frames', tag: 'Signage', img: 'assets/images/IMG-20260605-WA0032.jpg', desc: 'Personalized neon-style framed signs for birthdays, weddings and brand activations. Glow-on backlighting.', grad: 'linear-gradient(135deg,#38BDF8,#EC4899)' },
    { icon: '🛍️', title: 'Brand Packaging', tag: 'Branding', img: 'assets/images/IMG-20260605-WA0021.jpg', desc: 'Custom-printed shopping bags, gift packaging and branded retail merchandise.', grad: 'linear-gradient(135deg,#FFD60A,#22C55E)' },
    { icon: '👕', title: 'Polo & T-Shirt Printing', tag: 'Merchandise', img: 'assets/images/IMG-20260605-WA0025.jpg', desc: 'Heat-pressed and embroidered branded polos, t-shirts and corporate uniforms.', grad: 'linear-gradient(135deg,#22C55E,#FFD60A)' },
    { icon: '☕', title: 'Mugs, Cushions & Gifts', tag: 'Merchandise', img: 'assets/images/IMG-20260605-WA0027.jpg', desc: 'Photo mugs, cushions, memorial keepsakes and corporate gift sets — printed on demand.', grad: 'linear-gradient(135deg,#EC4899,#FB923C)' },
    { icon: '🔑', title: 'Laser-Engraved Keychains', tag: 'Engraving', img: 'assets/images/IMG-20260605-WA0035.jpg', desc: 'Precision-engraved acrylic keychains, tags and pendants in vibrant colors. Perfect giveaways.', grad: 'linear-gradient(135deg,#EC4899,#22C55E)' },
    { icon: '🪪', title: 'Corporate ID & Cards', tag: 'Branding', img: 'assets/images/IMG-20260605-WA0019.jpg', desc: 'Premium ID cards, business cards and corporate stationery — printed on luxury card stock.', grad: 'linear-gradient(135deg,#38BDF8,#A855F7)' },
    { icon: '🎉', title: 'Event & Birthday Frames', tag: 'Frames', img: 'assets/images/IMG-20260605-WA0018.jpg', desc: 'Custom acrylic event boards for birthdays, anniversaries and corporate galas.', grad: 'linear-gradient(135deg,#FFD60A,#EC4899)' },
  ];

  /* ============================================================
     DATA: Portfolio (every image + rich description)
  ============================================================ */
  const PORTFOLIO = [
    { img: 'assets/images/IMG-20260605-WA0030.jpg', cat: 'Signage', title: 'Macwin Tech — Illuminated 3D Storefront Sign', desc: 'Full-build illuminated 3D signboard for Macwin Tech, a computer sales & repairs shop. Channel-letter face with built-in LED backlighting that glows uniformly across every letter.', features: ['Custom 3D channel letters in white & metallic finish', 'Built-in LED backlighting, evenly diffused', 'Aluminium frame for outdoor weather durability', 'Mounted contact info & social handles'] },
    { img: 'assets/images/IMG-20260605-WA0028.jpg', cat: 'Signage', title: 'Macwin Tech — Fabrication In Progress', desc: 'Behind-the-scenes view of a Macwin Tech signboard being fabricated in the studio. Layered 3D letters mounted on a printed acrylic base panel with brand contact details.', features: ['Hand-assembled 3D acrylic letters', 'High-resolution UV print on backing panel', 'Premium edge finishing', 'Custom logo lockup integration'] },
    { img: 'assets/images/IMG-20260605-WA0037.jpg', cat: 'Signage', title: 'Pep Beauty Lounge — Shop Signboard', desc: 'Large-format beauty shop signboard for Pep Beauty Lounge. Bold red typography, custom mascot illustration and a clear printed services menu — designed to grab attention from the street.', features: ['Large-format flex print on metal frame', 'Mascot logo illustration', 'Itemized service menu', 'Multi-channel social & phone branding'] },
    { img: 'assets/images/IMG-20260605-WA0032.jpg', cat: 'Signage', title: 'Swanky Cares — Custom Neon Birthday Frame', desc: 'Personalized backlit neon-style birthday gift frame ("Hbd Vaga G Nwanne M") with bold blue typography and red accent neon. A modern, glow-on-display keepsake.', features: ['LED neon-style backlit panel', 'Custom typography & heart accent', 'Wall-mountable acrylic frame', 'Personalized birthday messaging'] },
    { img: 'assets/images/IMG-20260605-WA0124.jpg', cat: 'Signage', title: '24/7 Solid Stitches — Illuminated Storefront Neon', desc: 'A bold illuminated 3D neon storefront sign for 24/7 Solid Stitches — old-English typography with a glowing hexagonal logo mark. Installed and tested on-site for perfect even glow.', features: ['Custom old-English channel-letter typography', 'Glowing hexagonal logo mark', 'Even diffused LED neon backlighting', 'On-site installation & calibration', 'Designed for 24/7 storefront visibility'] },
    { img: 'assets/images/IMG-20260605-WA0123.jpg', cat: 'Frames', title: 'Premium Birthday Portrait Frame — Ornate Gold & Black', desc: 'A premium ornate gold-and-black framed portrait celebrating a 1st birthday. Hero pose plus two collage accent shots with a custom heartfelt birthday message printed in elegant serif.', features: ['Ornate gold beaded outer frame', 'Glitter-finish print substrate', 'Hero + 2 accent collage composition', 'Custom typeset birthday message', 'Gift-ready presentation packaging'] },

    { img: 'assets/images/IMG-20260605-WA0029.jpg', cat: 'Frames', title: 'Hijab Portrait Frame with Collage', desc: 'Acrylic portrait gift frame featuring a hero shot plus a circular collage of three accent photos. Stand-off chrome mounts on a glossy acrylic panel.', features: ['UV print on premium acrylic', 'Circle-cropped collage layout', 'Stainless steel stand-off mounts', 'Wedding / gift presentation'] },
    { img: 'assets/images/IMG-20260605-WA0033.jpg', cat: 'Portraits', title: 'Fashion Portrait Board — Triple Collage', desc: 'Editorial-style portrait board with a hero pose and two accent posed shots in colored neon-style borders.', features: ['High-density photo print', 'Multi-pose composition', 'Vibrant neon-style accent borders', 'Stand-off mounts for premium feel'] },
    { img: 'assets/images/IMG-20260605-WA0031.jpg', cat: 'Portraits', title: 'Traditional Red Aso-Oke Portrait', desc: 'High-gloss acrylic portrait of a bride in traditional attire — designed for wall hanging in luxury homes and reception venues.', features: ['Gallery-grade UV print', 'Glass-finish acrylic face', 'Premium chrome stand-offs', 'Vivid color reproduction'] },
    { img: 'assets/images/IMG-20260605-WA0034.jpg', cat: 'Portraits', title: 'Outdoor Portrait Panel', desc: 'Wide-format outdoor-ready portrait panel — perfect for studio displays, salons and lifestyle brand activations.', features: ['Weather-resistant ink', 'Rigid backing for outdoor use', 'High color saturation', 'Custom sizing available'] },

    { img: 'assets/images/IMG-20260605-WA0018.jpg', cat: 'Frames', title: '50th Birthday Acrylic Portrait', desc: 'Large-format celebratory acrylic portrait commissioned for a 50th birthday. Polished edges and gold-accent typography.', features: ['Large-format UV print', 'Gold-accent typography', 'Polished acrylic edges', 'Birthday gift packaging'] },
    { img: 'assets/images/IMG-20260605-WA0023.jpg', cat: 'Frames', title: 'Princess Portrait Collage Frame', desc: 'Multi-photo collage acrylic frame designed as a milestone keepsake.', features: ['Multi-image composition', 'Premium acrylic substrate', 'Custom typography', 'Stand-off chrome mounts'] },
    { img: 'assets/images/IMG-20260605-WA0024.jpg', cat: 'Frames', title: 'Traditional Portrait Acrylic Frame', desc: 'Single-portrait acrylic gift with stand-off chrome mounts — designed to be a lifelong keepsake.', features: ['Single-hero composition', 'High-resolution UV print', 'Stand-off chrome mounts', 'Polished safety-edge finish'] },

    { img: 'assets/images/IMG-20260605-WA0021.jpg', cat: 'Branding', title: 'Rycie Pout — Branded Shopping Bag', desc: 'Custom-printed retail shopping bag for the Rycie Pout brand. Bold lockup, reinforced handles and premium matte finish.', features: ['Custom matte finish print', 'Reinforced rope handles', 'Brand-color matched', 'Retail-grade durability'] },
    { img: 'assets/images/IMG-20260605-WA0019.jpg', cat: 'Branding', title: 'Corporate Identity Suite', desc: 'Cohesive corporate identity rollout including business cards, ID and stationery.', features: ['Premium card stock', 'Spot-color brand match', 'Foil & emboss options', 'Volume production'] },
    { img: 'assets/images/IMG-20260605-WA0020.jpg', cat: 'Branding', title: 'Marketing Collateral Pack', desc: 'A coordinated set of brochures, flyers and promotional collateral.', features: ['Edge-to-edge color', 'Heavy-stock options', 'Quick turnaround', 'Multi-piece coordination'] },

    { img: 'assets/images/IMG-20260605-WA0025.jpg', cat: 'Merchandise', title: 'Dry Side — Branded Polo Print Run', desc: 'Heat-pressed polos for the Dry Side team — uniform, durable and bold.', features: ['Heat-press transfer', 'Color-fast pigment', 'Bulk production', 'Multiple size runs'] },
    { img: 'assets/images/IMG-20260605-WA0026.jpg', cat: 'Merchandise', title: 'Corporate Polo Print Run', desc: 'Branded corporate polos for staff and event giveaway packs.', features: ['Bulk uniform printing', 'Logo + tagline placement', 'Multiple colorways', 'Same-week turnaround'] },
    { img: 'assets/images/IMG-20260605-WA0027.jpg', cat: 'Merchandise', title: 'Memorial Frame, Cushion & Mug Set', desc: 'A coordinated memorial gift set — framed portrait, photo cushion and mug. Designed as a thoughtful keepsake bundle.', features: ['Coordinated 3-piece gift set', 'Photo print on cushion & mug', 'Sublimation print process', 'Gift-ready packaging'] },
    { img: 'assets/images/IMG-20260605-WA0022.jpg', cat: 'Merchandise', title: 'Branded Promo Mugs', desc: 'Custom photo and brand-printed mugs for corporate gifting and personal commissions.', features: ['Sublimation print', 'Dishwasher-safe ink', 'Bulk gifting friendly', 'Photo-quality color'] },

    { img: 'assets/images/IMG-20260605-WA0035.jpg', cat: 'Engraving', title: 'Sage Arts — Laser-Engraved Keychains', desc: 'Studio-branded laser-engraved acrylic keychains in vibrant pink & green colorways. Perfect studio giveaways and customizable for any brand.', features: ['Precision laser-engraving', 'Vibrant fluorescent acrylic', 'Custom shapes & colors', 'Bulk giveaway pricing'] },
  ];

  /* ---------- RENDER SERVICES (alternating slide directions) ---------- */
  const dirs = ['reveal--left', 'reveal--up', 'reveal--right'];
  const servicesGrid = $('#servicesGrid');
  if (servicesGrid) {
    servicesGrid.innerHTML = SERVICES.map((s, i) => `
      <article class="service reveal ${dirs[i % 3]}" style="--gradc:${s.grad}" data-svc="${i}">
        <div class="service__img">
          <img src="${s.img}" alt="${s.title}" loading="lazy" />
          <span class="service__icon">${s.icon}</span>
        </div>
        <h3>${s.title}</h3>
        <p>${s.desc}</p>
        <span class="service__tag">${s.tag}</span>
      </article>
    `).join('');
  }

  /* ---------- RENDER PORTFOLIO ---------- */
  const masonry = $('#masonry');
  const filters = $$('.filter');
  let currentItems = [];
  function renderPortfolio(filter = 'all') {
    const list = filter === 'all' ? PORTFOLIO : PORTFOLIO.filter(p => p.cat === filter);
    currentItems = list;
    masonry.innerHTML = list.map((p, i) => `
      <figure class="masonry__item reveal ${dirs[i % 3]}" data-idx="${i}">
        <img src="${p.img}" alt="${p.title}" loading="lazy" />
        <figcaption class="masonry__cap">
          <h4>${p.title}</h4>
          <span>${p.cat}</span>
        </figcaption>
      </figure>
    `).join('');
    bindReveal();
  }
  renderPortfolio();
  filters.forEach(f => f.addEventListener('click', () => {
    filters.forEach(x => x.classList.remove('active'));
    f.classList.add('active');
    renderPortfolio(f.dataset.filter);
  }));


  /* ---------- LIGHTBOX ---------- */
  const lb = $('#lightbox');
  const lbImg = $('#lbImg'), lbTitle = $('#lbTitle'), lbCat = $('#lbCat'),
        lbDesc = $('#lbDesc'), lbFeatures = $('#lbFeatures');
  let lbIndex = 0, lbSource = [];

  const lbWa = $('#lbWa');
  const lbCompare = $('#lbCompare');
  const lbCompareGrid = $('#lbCompareGrid');
  function openLb(source, idx) {
    lbSource = source; lbIndex = idx;
    const it = source[idx]; if (!it) return;
    lbImg.src = it.img; lbImg.alt = it.title;
    lbTitle.textContent = it.title;
    lbCat.textContent = it.cat || it.tag || 'Sage Arts';
    lbDesc.textContent = it.desc || '';
    lbFeatures.innerHTML = (it.features || []).map(f => `<li>${f}</li>`).join('');
    // Build the in-popup comparison grid: current piece vs up to 3 related pieces
    if (lbCompare && lbCompareGrid) {
      const cat = it.cat || it.tag;
      const related = PORTFOLIO.filter(p => p.img !== it.img && (p.cat === cat || !cat)).slice(0, 3);
      if (related.length) {
        lbCompare.hidden = false;
        lbCompareGrid.innerHTML = `
          <figure class="lb-compare__cell" data-img="${it.img}"><img src="${it.img}" alt="This piece" /><span>This piece</span></figure>
          ${related.map(r => `<figure class="lb-compare__cell" data-img="${r.img}" data-title="${r.title.replace(/"/g,'&quot;')}" data-cat="${r.cat}"><img src="${r.img}" alt="${r.title}" /><span>${r.cat}</span></figure>`).join('')}
        `;
      } else { lbCompare.hidden = true; }
    }
    if (lbWa) {
      const msg = encodeURIComponent(`Hello Sage Arts! I'm interested in: "${it.title}" (${it.cat || it.tag || ''}). Can you share pricing and lead time?`);
      lbWa.href = `https://wa.me/2349038042631?text=${msg}`;
    }
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLb() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  function nav(d) { lbIndex = (lbIndex + d + lbSource.length) % lbSource.length; openLb(lbSource, lbIndex); }

  $('#lbClose')?.addEventListener('click', closeLb);
  $('#lbBg')?.addEventListener('click', closeLb);
  $('#lbPrev')?.addEventListener('click', () => nav(-1));
  $('#lbNext')?.addEventListener('click', () => nav(1));
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') nav(-1);
    if (e.key === 'ArrowRight') nav(1);
  });

  // delegate clicks
  document.addEventListener('click', e => {
    // Inside-lightbox compare cell: swap to that piece
    const cell = e.target.closest('.lb-compare__cell');
    if (cell && cell.dataset.img) {
      const target = PORTFOLIO.find(p => p.img === cell.dataset.img);
      if (target) {
        const i = PORTFOLIO.indexOf(target);
        openLb(PORTFOLIO, i);
      }
      return;
    }
    const m = e.target.closest('.masonry__item');
    if (m) { openLb(currentItems, parseInt(m.dataset.idx, 10)); return; }
    const card = e.target.closest('.float-card, .about__img, .testimonial__photo');
    if (card) {
      const img = card.querySelector('img');
      if (img) {
        const item = PORTFOLIO.find(p => img.src.endsWith(p.img)) || {
          img: img.getAttribute('src'), title: img.alt || 'Sage Arts piece', cat: 'Sage Arts',
          desc: 'A premium piece crafted by the Sage Arts studio — branding, signage, frames, engraving and merchandise produced in-house.',
          features: ['Premium materials', 'Hand-finished in-house', 'Custom to your brief', 'Production-grade quality']
        };
        openLb([item], 0);
      }
      return;
    }
    const svc = e.target.closest('.service');
    if (svc) {
      const idx = $$('.service').indexOf(svc);
      const s = SERVICES[idx];
      openLb([{ img: s.img, title: s.title, cat: s.tag, desc: s.desc, features: ['Premium production-grade output', 'In-house craftsmanship', 'Custom-sized to your brief', 'Reliable delivery timeline'] }], 0);
    }
  });

  /* ---------- COMPARISON SLIDER ---------- */
  const COMPARE = [
    { before: 'assets/images/IMG-20260605-WA0028.jpg', after: 'assets/images/IMG-20260605-WA0030.jpg', label: 'Macwin Tech 3D Signboard' },
    { before: 'assets/images/IMG-20260605-WA0034.jpg', after: 'assets/images/IMG-20260605-WA0031.jpg', label: 'Acrylic Portrait Finishing' },
    { before: 'assets/images/IMG-20260605-WA0026.jpg', after: 'assets/images/IMG-20260605-WA0025.jpg', label: 'Polo Branding' },
    { before: 'assets/images/IMG-20260605-WA0024.jpg', after: 'assets/images/IMG-20260605-WA0029.jpg', label: 'Portrait Frame' },
  ];
  const compareGrid = $('#compareGrid');
  if (compareGrid) {
    compareGrid.innerHTML = COMPARE.map((c, i) => `
      <div class="compare__card reveal ${['reveal--left','reveal--up','reveal--right'][i%3]}" data-i="${i}">
        <img class="compare__img compare__before" src="${c.before}" alt="Before — raw material" />
        <img class="compare__img compare__after" src="${c.after}" alt="After — finished by Sage Arts" id="cmp-after-${i}" />
        <span class="compare__label compare__label--before">Raw</span>
        <span class="compare__label compare__label--after">Finished — ${c.label}</span>
        <div class="compare__handle" id="cmp-handle-${i}"></div>
      </div>
    `).join('');

    $$('.compare__card').forEach((card, i) => {
      const handle = $('#cmp-handle-' + i);
      const after = $('#cmp-after-' + i);
      let drag = false;
      const move = (clientX) => {
        const r = card.getBoundingClientRect();
        let pct = ((clientX - r.left) / r.width) * 100;
        pct = Math.max(0, Math.min(100, pct));
        handle.style.left = pct + '%';
        after.style.clipPath = `inset(0 0 0 ${pct}%)`;
      };
      const start = e => { drag = true; e.preventDefault(); };
      const stop = () => drag = false;
      const onMove = e => { if (!drag) return; move(e.touches ? e.touches[0].clientX : e.clientX); };
      handle.addEventListener('mousedown', start);
      handle.addEventListener('touchstart', start, { passive: true });
      window.addEventListener('mousemove', onMove);
      window.addEventListener('touchmove', onMove, { passive: true });
      window.addEventListener('mouseup', stop);
      window.addEventListener('touchend', stop);
      card.addEventListener('click', e => { if (e.target === handle) return; move(e.clientX); });
    });
  }

  /* ---------- TESTIMONIALS (with photos) ---------- */
  const TESTIMONIALS = [
    { name: 'Kaycee Ezigbo Madu', role: 'Corporate Portrait Client', text: 'My acrylic portrait piece came out crisp, premium and exactly on-brand. The sparkle finish on the canvas is unreal — Sage Arts genuinely understood the brief.', initials: 'KM', photo: 'assets/images/IMG-20260605-WA0122.jpg' },
    { name: 'Chinedu O.', role: 'Macwin Tech — Founder', text: 'The 3D illuminated signage Sage Arts built for my shop pulled in customers from the very first day. The finish, the lighting and the craftsmanship are premium.', initials: 'CO', photo: 'assets/images/IMG-20260605-WA0030.jpg' },
    { name: 'Adaeze N.', role: 'Pep Beauty Lounge', text: 'My signboard is the best on the entire street. Bold, professional and exactly what I asked for. They listened and delivered above expectation.', initials: 'AN', photo: 'assets/images/IMG-20260605-WA0037.jpg' },
    { name: 'Emeka K.', role: 'Swanky Cares', text: 'The neon birthday frame was a hit at the party. It glows beautifully and feels luxurious — guests kept asking where we got it.', initials: 'EK', photo: 'assets/images/IMG-20260605-WA0032.jpg' },
    { name: 'Bisola R.', role: 'Bride', text: 'My wedding portrait frame came out absolutely stunning. People still ask me where I got it from — Sage Arts is now my go-to studio.', initials: 'BR', photo: 'assets/images/IMG-20260605-WA0029.jpg' },
    { name: 'Rycie Pout', role: 'Founder, Rycie Pout', text: 'My branded packaging elevated my brand instantly. Customers love the unboxing and it feels like a luxury retail experience.', initials: 'RP', photo: 'assets/images/IMG-20260605-WA0021.jpg' },
  ];
  const tWrap = $('#testimonials');
  if (tWrap) tWrap.innerHTML = TESTIMONIALS.map((t, i) => `
    <article class="testimonial reveal ${['reveal--left','reveal--up','reveal--right'][i%3]}">
      <div class="testimonial__photo"><img src="${t.photo}" alt="${t.name} — Sage Arts client" loading="lazy" /></div>
      <p>${t.text}</p>
      <div class="testimonial__author">
        <div class="testimonial__avatar">${t.initials}</div>
        <div><div class="testimonial__name">${t.name}</div><div class="testimonial__role">${t.role}</div></div>
      </div>
    </article>
  `).join('');

  /* ---------- REVEAL ---------- */
  let io;
  function bindReveal() {
    if (!io) io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: .12 });
    $$('.reveal:not(.in)').forEach(el => io.observe(el));
  }
  bindReveal();

  /* ---------- STATS COUNTER (FIXED) ---------- */
  const statsIo = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const target = parseInt(el.dataset.count, 10);
      const dur = 1800; const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.floor(target * eased);
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = target;
      };
      requestAnimationFrame(step);
      statsIo.unobserve(el);
    });
  }, { threshold: .4 });
  $$('[data-count]').forEach(el => statsIo.observe(el));

  /* ---------- CONTACT FORM ---------- */
  const form = $('#contactForm'); const note = $('#contactNote');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(form);
    const msg = `Hello Sage Arts!%0A%0AName: ${data.get('name')}%0AEmail: ${data.get('email')}%0AService: ${data.get('service')}%0A%0A${data.get('message')}`;
    window.open(`https://wa.me/2349038042631?text=${msg}`, '_blank');
    note.textContent = '✓ Opening WhatsApp with your message…';
    form.reset();
  });
})();
