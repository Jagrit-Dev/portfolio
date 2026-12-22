
const CHOICES = {
  none: {
    svc: 'Clear the glass', title: 'Pick what you’re doing.',
    text: 'The fog lifts from the part of the street that matters, and this card shows who here has done it. Or wipe the glass yourself.',
    who: 'Noah Whitlow and Sam Okafor', whoText: 'A broker and a Realtor, with decades of combined experience between them.',
  },
  buy: {
    label: 'Buying', form: 'Buying',
    svc: 'Purchase · Residential & Commercial', title: 'Hear the day a home comes out.',
    text: 'Sam emails his customers on the day new properties become available, so they have timely information on the ones that interest them.',
    who: 'Sam Okafor and Noah Whitlow', whoText: 'The details for an informed decision on financing, market values and any other questions about your transaction.',
  },
  sell: {
    label: 'Selling', form: 'Selling',
    svc: 'Sale · Residential & Commercial', title: 'Condos to high end homes.',
    text: 'Sam has sold condos, ordinary homes, luxurious high end homes, land, new homes and commercial real estate.',
    who: 'Sam Okafor, Realtor', whoText: 'He deals with the financial institutions, home inspectors and builders, and brings them together for a successful sale.',
  },
  lease: {
    label: 'Leasing', form: 'Leasing',
    svc: 'Leasing', title: 'Leasing, with the same care as a sale.',
    text: 'Buying, selling or leasing a property in Alder and Linden counties, Fairpane gives you expert real estate guidance.',
    who: 'The whole team', whoText: 'Their team approach means your needs are important to each and every member of the organization.',
  },
  manage: {
    label: 'Managing', form: 'Managing a property',
    svc: 'Property Management · Commercial', title: 'Management from a broker who’s done it.',
    text: 'Noah had long been involved in all stages of building, development and property management before he founded Fairpane in 2011.',
    who: 'Noah Whitlow, Broker', whoText: 'A background in business management, with an MBA from the Stonebridge University.',
  },
  build: {
    label: 'Building or developing', short: 'Building', form: 'Building or developing',
    svc: 'New Construction Management · Property Development', title: 'Sam built homes for ten years.',
    text: 'Then he became a real estate agent. “I know what is behind the drywall.”',
    who: 'Sam Okafor and Noah Whitlow', whoText: 'Sam has formal training in new construction. Noah has long been involved in building and development.',
  },
};

const OFFICE = ['Elmhaven', -73.454, 41.394, 'Alder County'];
const TOWNS = [
  ['Southmere', -73.213, 41.481, 'Linden County'],
  ['Woodmere', -73.209, 41.545, 'Marlow County'],
  ['Midvale', -73.128, 41.528, 'Linden County'],
  ['Oxley', -73.117, 41.434, 'Linden County'],
  ['Waterleigh', -73.051, 41.558, 'Linden County'],
  ['Nettleton', -73.051, 41.486, 'Linden County'],
  ['Beacon Mill', -73.063, 41.443, 'Linden County'],
  ['Selby', -73.076, 41.397, 'Linden County'],
  ['Ashby', -73.079, 41.346, 'Linden County'],
  ['Birchall', -72.993, 41.422, 'Linden County'],
  ['Wexley', -73.008, 41.353, 'Linden County'],
];

if (typeof module !== 'undefined') module.exports = { CHOICES, OFFICE, TOWNS };

if (typeof document !== 'undefined') {
  document.documentElement.classList.add('js');
  const addFonts = () => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = document.documentElement.dataset.fonts; document.head.append(l); };
  if (document.readyState === 'complete') addFonts(); else addEventListener('load', addFonts);
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const btn = $('.menu-btn'), drawer = $('#drawer');
  if (btn && drawer) {
    const set = open => { btn.setAttribute('aria-expanded', open); drawer.classList.toggle('open', open); document.body.classList.toggle('locked', open); };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    $$('a', drawer).forEach(a => a.addEventListener('click', () => set(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); } });
  }

  $$('[data-window]').forEach(win => {
    const picks = $$('[data-pick]', win), card = $('.card', win), pane = $('.pane', win), fog = $('.fog', pane);
    const fill = k => {
      const c = CHOICES[k];
      $('.c-svc', card).textContent = c.svc; $('.c-title', card).textContent = c.title; $('.c-text', card).textContent = c.text;
      $('.c-who', card).textContent = c.who; $('.c-whotext', card).textContent = c.whoText;
    };
    const choose = k => {
      win.dataset.on = k;
      picks.forEach(b => b.setAttribute('aria-pressed', b.dataset.pick === k));
      fill(k); wake();
    };
    picks.forEach(b => b.addEventListener('click', () => choose(b.getAttribute('aria-pressed') === 'true' ? 'none' : b.dataset.pick)));

    const W = 640, H = 340, K = 2, ctx = fog.getContext('2d');
    const layer = (w, h, draw) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * K); c.height = Math.ceil(h * K); const g = c.getContext('2d'); g.scale(K, K); draw(g); return c; };
    const blurred = (g, sigma, color, path) => { g.shadowColor = color; g.shadowBlur = sigma * 2 * K; g.shadowOffsetX = 2000 * K; g.translate(-2000, 0); g.fillStyle = '#000'; path(g); };
    const haze = layer(W, H, g => {
      g.fillStyle = 'rgba(243,247,247,.86)'; g.fillRect(0, 0, W, H);
      blurred(g, 14, 'rgba(255,255,255,.6)', g => [[90, 110, 70], [260, 230, 90], [400, 90, 80], [560, 230, 80]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }));
    });
    const PAD = 30, zones = [['buy sell', 6, 92, 200, 214], ['lease', 196, 84, 144, 222], ['manage', 326, 136, 122, 170], ['build', 442, 30, 194, 276]].map(([on, x, y, w, h]) => ({
      on: on.split(' '), x, y, w, h, v: 0,
      img: layer(w + PAD * 2, h + PAD * 2, g => blurred(g, 9, '#000', g => { const r = 44, a = PAD, b = PAD; g.beginPath(); g.moveTo(a + r, b); g.arcTo(a + w, b, a + w, b + h, r); g.arcTo(a + w, b + h, a, b + h, r); g.arcTo(a, b + h, a, b, r); g.arcTo(a, b, a + w, b, r); g.fill(); })),
    }));
    const R = 48, dab = layer(R * 2, R * 2, g => blurred(g, 9, '#000', g => { g.beginPath(); g.arc(R, R, 30, 0, 7); g.fill(); }));
    const words = () => layer(W, H, g => { g.font = `italic 600 92px ${getComputedStyle(document.documentElement).getPropertyValue('--serif')}`; g.textAlign = 'center'; g.shadowColor = '#000'; g.shadowBlur = 2; g.fillText('clear', 166, 132); g.fillText('view', 478, 132); });
    let scrawl = words(), ink = 1, dabs = [], raf = 0, prev = 0;
    const toward = (v, to, step) => still ? to : v < to ? Math.min(to, v + step) : Math.max(to, v - step);
    const draw = now => {
      const dt = Math.min(50, now - prev); prev = now;
      const on = win.dataset.on, inkTo = on !== 'none' || win.classList.contains('wiped') ? 0 : 1;
      ink = toward(ink, inkTo, dt / 800);
      dabs = dabs.filter(d => now - d.t < 5000);
      ctx.globalCompositeOperation = 'copy'; ctx.globalAlpha = 1; ctx.drawImage(haze, 0, 0);
      ctx.globalCompositeOperation = 'destination-out';
      let moving = ink !== inkTo || dabs.length > 0;
      zones.forEach(z => {
        const to = z.on.includes(on) ? 1 : 0; z.v = toward(z.v, to, dt / 850); if (z.v !== to) moving = true;
        if (!z.v) return;
        const e = 1 - (1 - z.v) ** 3, k = (.4 + .6 * e) * K, w = (z.w + PAD * 2) * k, h = (z.h + PAD * 2) * k;
        ctx.globalAlpha = e; ctx.drawImage(z.img, (z.x + z.w / 2) * K - w / 2, (z.y + z.h / 2) * K - h / 2, w, h);
      });
      dabs.forEach(d => { ctx.globalAlpha = Math.min(1, Math.max(0, 1 - (now - d.t - 1600) / 3400)); ctx.drawImage(dab, (d.x - R) * K, (d.y - R) * K); });
      if (ink) { ctx.globalAlpha = ink; ctx.drawImage(scrawl, 0, 0); }
      raf = moving ? requestAnimationFrame(draw) : 0;
    };
    const wake = () => { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(draw); } };
    draw(performance.now()); fog.classList.add('on');
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => pane.classList.toggle('live', e.isIntersecting))).observe(pane);
    else pane.classList.add('live');
    if (document.fonts) document.fonts.addEventListener('loadingdone', () => { scrawl = words(); wake(); });

    let last = null;
    const wipe = e => {
      if (still) return;
      const r = pane.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H;
      const d = last ? Math.hypot(x - last[0], y - last[1]) : 0;
      if (last && d < 12) return;
      const n = last ? Math.min(12, Math.ceil(d / 16)) : 1, from = last || [x, y], t = performance.now();
      for (let i = 1; i <= n; i++) dabs.push({ x: from[0] + (x - from[0]) * i / n, y: from[1] + (y - from[1]) * i / n, t });
      if (dabs.length > 400) dabs.splice(0, dabs.length - 400);
      last = [x, y]; win.classList.add('wiped'); wake();
    };
    pane.addEventListener('pointermove', wipe);
    pane.addEventListener('pointerleave', () => { last = null; });

    $('[data-ask]', win).addEventListener('click', () => {
      const k = win.dataset.on, sel = $('#f-doing');
      if (sel && k && k !== 'none') sel.value = CHOICES[k].form;
    });
  });

  $$('[data-map]').forEach(box => {
    const btns = $$('[data-town]', box), dots = $$('.dot', box), label = $('.tlabel', box), note = $('.tnote', box);
    const all = [OFFICE, ...TOWNS];
    const route = $('.route', box), ping = $('.ping', box), oc = dots[0];
    const show = name => {
      const t = all.find(a => a[0] === name), dot = dots.find(d => d.dataset.t === name);
      btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.town === name));
      dots.forEach(d => d.classList.toggle('on', d === dot));
      const x = +dot.getAttribute('cx'), y = +dot.getAttribute('cy');
      label.setAttribute('x', x + (x > 560 ? -14 : 14)); label.setAttribute('y', y + 5);
      label.setAttribute('text-anchor', x > 560 ? 'end' : 'start'); label.textContent = name;
      const ox = +oc.getAttribute('cx'), oy = +oc.getAttribute('cy');
      route.setAttribute('d', dot === oc ? `M${ox} ${oy}` : `M${ox} ${oy}Q${(ox + x) / 2} ${Math.min(oy, y) - 70} ${x} ${y}`);
      ping.setAttribute('cx', x); ping.setAttribute('cy', y);
      route.classList.remove('go'); void route.getBoundingClientRect(); route.classList.add('go');
      note.innerHTML = t === OFFICE
        ? '<b>Elmhaven, Alder County.</b> The office, on Mill Lane. Open Monday to Sunday, 7 am to 5 pm.'
        : `<b>${t[0]}, ${t[3]}.</b> One of the eleven towns Sam knows well: he has lived in the Nettleton Valley for more than fifteen years.`;
    };
    btns.forEach(b => b.addEventListener('click', () => show(b.dataset.town)));
    if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { box.classList.add('seen'); io.disconnect(); } }, { threshold: .3 }); io.observe(box); }
    else box.classList.add('seen');
  });

  if ('IntersectionObserver' in window && !still) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.band .intro, .person, .ticks li, .words blockquote, .lang, .svc li, .path li, .profile > *').forEach((el, i, all) => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      el.style.transitionDelay = Math.min(sib, 5) * 90 + 'ms';
      el.classList.add('rv'); io.observe(el);
    });
  }

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const I = {
      win: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v16M4 12h16"/>',
      home: '<path d="M4 11 12 4l8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
      pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
      hand: '<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7 6 6 0 0 1-5-3l-2.5-4.5a1.5 1.5 0 0 1 2.5-1.6L8 15"/>',
      phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
      mail: '<path d="M3 6h18v12H3z"/><path d="m3 7 9 6 9-6"/>',
      talk: '<path d="M4 5h16v11H9l-5 4z"/>',
      key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3"/>',
      crane: '<path d="M6 21V4h13M6 8h13M16 4v7M3 21h8"/>'
    };
    const PICK_ICON = { buy: 'home', sell: 'home', lease: 'key', manage: 'win', build: 'crane' };
    const CYCLE = [['A clear view', 'win'], ['Elmhaven', 'pin'], ['Buying · Selling · Leasing', 'home'], ['Managing · Building', 'crane'], ['Falamos português', 'talk'], ['Hablamos español', 'talk']];
    $$('a[href^="tel"]').forEach(a => { a.dataset.tag = a.href.includes('5370819') ? 'Call Sam' : a.href.includes('7980158') ? 'Call the office' : 'Call Fairpane'; a.dataset.tagIcon = 'phone'; });
    $$('a[href^="mailto"]').forEach(a => { a.dataset.tag = 'Email Fairpane'; a.dataset.tagIcon = 'mail'; });
    $$('.pane').forEach(el => { el.dataset.tag = 'Wipe the glass'; el.dataset.tagIcon = 'hand'; });
    $$('[data-ask]').forEach(el => { el.dataset.tag = 'Take it to the form'; el.dataset.tagIcon = 'talk'; });
    $$('.map-art').forEach(el => { el.dataset.tag = 'Pick a town on the right'; el.dataset.tagIcon = 'pin'; });
    $$('[data-town]').forEach(el => { const t = [OFFICE, ...TOWNS].find(a => a[0] === el.dataset.town); el.dataset.tag = t === OFFICE ? 'The office · Mill Lane' : `${t[0]} · ${t[3]}`; el.dataset.tagIcon = 'pin'; });
    $$('.person').forEach(el => { el.dataset.tag = 'Meet ' + $('h3', el).textContent.split(' ')[0]; el.dataset.tagIcon = 'talk'; });
    $$('.lang').forEach(el => { el.dataset.tag = 'English · Português · Español'; el.dataset.tagIcon = 'talk'; });
    const pickTag = b => { const c = CHOICES[b.dataset.pick]; b.dataset.tag = b.getAttribute('aria-pressed') === 'true' ? 'Mist it back' : 'Clear: ' + (c.short || c.label); b.dataset.tagIcon = PICK_ICON[b.dataset.pick]; };
    $$('[data-pick]').forEach(b => { pickTag(b); b.addEventListener('click', () => { $$('[data-pick]').forEach(pickTag); ctx = null; refresh(); }); });
    const tag = document.createElement('div'); tag.className = 'ctag'; tag.setAttribute('aria-hidden', 'true');
    tag.innerHTML = '<span class="ctag-pill"><span class="ctag-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></svg></span><span class="ctag-txt"></span><i class="ctag-ping"></i></span>';
    document.body.append(tag);
    const pill = tag.firstChild, ico = $('svg', pill), txt = $('.ctag-txt', pill);
    let shown = '', k = 0, ctx = null, mx = 0, my = 0, x = 0, y = 0, seen = false, raf = 0;
    const show = (t, icon) => {
      if (t === shown) return;
      shown = t; txt.textContent = t; ico.innerHTML = I[icon] || I.win;
      if (!still) { pill.classList.remove('pop'); void pill.offsetWidth; pill.classList.add('pop'); }
    };
    show(...CYCLE[0]);
    setInterval(() => { if (!ctx && tag.classList.contains('on') && !still) { k = (k + 1) % CYCLE.length; show(...CYCLE[k]); } }, 2400);
    const tick = () => {
      raf = 0;
      const px = x; x += (mx - x) * 0.22; y += (my - y) * 0.22;
      if (still || Math.abs(mx - x) + Math.abs(my - y) < 0.3) { x = mx; y = my; }
      const tilt = still ? 0 : Math.max(-8, Math.min(8, (x - px) * .8));
      tag.style.transform = `translate3d(${x + 16}px,${y + 20}px,0) rotate(${tilt}deg)`;
      if (x !== mx || y !== my) raf = requestAnimationFrame(tick);
    };
    const refresh = () => { const t = document.elementFromPoint(mx, my), el = t && t.closest('[data-tag]'); if (el !== ctx) { ctx = el; if (el) show(el.dataset.tag, el.dataset.tagIcon); else show(...CYCLE[k]); } };
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX; my = e.clientY;
      if (!seen) { seen = true; x = mx; y = my; }
      const t = e.target.closest ? e.target : null;
      tag.classList.toggle('on', !(t && t.closest('input,textarea,select,.drawer')));
      const el = t && t.closest('[data-tag]');
      if (el !== ctx) { ctx = el; if (el) show(el.dataset.tag, el.dataset.tagIcon); else show(...CYCLE[k]); }
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => tag.classList.remove('on'));
    let sr = 0;
    addEventListener('scroll', () => { if (!seen || sr) return; sr = requestAnimationFrame(() => { sr = 0; refresh(); }); }, { passive: true });
  }

  $$('[data-demo-form]').forEach(box => {
    const form = $('form', box);
    form.addEventListener('submit', e => {
      e.preventDefault();
      let first = null;
      $$('[required]', form).forEach(input => {
        const bad = !input.value.trim();
        input.closest('.field').classList.toggle('bad', bad); input.setAttribute('aria-invalid', bad);
        if (bad && !first) first = input;
      });
      const ph = $('#f-phone', form), em = $('#f-email', form), either = !ph.value.trim() && !em.value.trim();
      em.closest('.field').classList.toggle('bad', either); em.setAttribute('aria-invalid', either);
      if (either && !first) first = ph;
      if (first) { first.focus(); return; }
      box.classList.add('sent'); $('.receipt', box).focus();
    });
  });
}
