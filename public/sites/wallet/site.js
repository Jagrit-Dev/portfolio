
const KINDS = {
  health: { name: 'Health insurance', tag: 'Health', band: 'coral', line: 'Individual and group health plans, including HSA/HRA-compatible plans.',
    carriers: ['Fernway', 'Bluebell Health', 'Orchard Mutual', 'Meadow Health', 'Truelark'] },
  dental: { name: 'Dental', tag: 'Dental', band: 'sky', line: 'Dental cover for you, your family or your staff.', carriers: ['Brightside Dental'] },
  vision: { name: 'Vision', tag: 'Vision', band: 'sky', line: 'Eye exams and glasses or contacts.', carriers: [] },
  life: { name: 'Life insurance', tag: 'Life', band: 'butter', line: 'Protection for the people who depend on you.',
    carriers: ['Fernway', 'Bluebell Health', 'Riverbend Life', 'Kindred Life', 'Oakmoor National', 'The Harrow', 'Orchard Mutual', 'Pillarstone', 'Prestwick', 'Meadow Health'] },
  disability: { name: 'Disability insurance', tag: 'Disability', band: 'sage', line: 'Income protection if illness or injury keeps you from working.',
    carriers: ['Goldfinch', 'Assurance Hill', 'Gatehouse', 'The Harrow', 'Pillarstone', 'Prestwick', 'Harbor Central'] },
  ltc: { name: 'Long term care', tag: 'Long term care', band: 'sage', line: 'Cover for care over a long period, at home or in a facility.', carriers: [] },
  medsupp: { name: 'Medicare Supplement', tag: 'Medicare', band: 'plum', medicare: true, line: "Helps pay the costs Original Medicare doesn't cover.",
    carriers: ['Silverline', 'Fernway', 'Calla Health', 'Hearthwell', 'Mutual of Alder', 'Sterling Vale'] },
  advantage: { name: 'Medicare Advantage', tag: 'Medicare', band: 'plum', medicare: true, line: 'Medicare benefits through a private plan.', carriers: ['Hearthwell', 'Orchard Mutual'] },
  voluntary: { name: 'Voluntary & supplemental', tag: 'Voluntary', band: 'clay', employer: true,
    line: 'Goldfinch helps keep employees from losing their savings in case of accidents or illness.', carriers: ['Goldfinch'] },
  s125: { name: 'Section 125 plans', tag: 'Section 125', band: 'pine', employer: true, line: 'Lets employees pay for some benefits before tax.', carriers: [] },
  aca: { name: 'ACA employer reporting', tag: 'ACA reporting', band: 'pine', employer: true, line: 'Help with the reporting the Affordable Care Act asks of employers.', carriers: [] },
};

const WHO = {
  family: { label: 'Me or my family', pocket: 'For you and your family', kinds: ['health', 'dental', 'vision', 'life', 'disability', 'ltc'], basis: 'Individual or family plan' },
  medicare: { label: "I'm on Medicare or turning 65", pocket: 'For Medicare', kinds: ['medsupp', 'advantage', 'dental', 'vision', 'life', 'ltc'], basis: 'Individual plan' },
  employer: { label: 'My employees', pocket: 'For your employees', kinds: ['health', 'dental', 'vision', 'life', 'disability', 'voluntary', 's125', 'aca'], basis: 'Group plan' },
};

const PEOPLE = [
  { name: 'June Alder', role: 'President', creds: '', initials: 'DR', email: 'hello@copperline.example' },
  { name: 'Priya Nolan', role: 'Licensed agent', initials: 'LP', email: 'hello@copperline.example' },
  { name: 'Owen Tate', role: 'Licensed agent', initials: 'MP', email: 'hello@copperline.example' },
  { name: 'Mara Finch', role: 'Licensed agent', initials: 'JS', email: 'hello@copperline.example' },
];

const MEDICARE_NOTE = 'We do not offer every plan available in your area. Any information we provide is limited to those plans we do offer in your area. Please contact Medicare.gov or 1-800-MEDICARE, or your local State Health Insurance Program (SHIP) to get information on all of your options.';

if (typeof module !== 'undefined') module.exports = { KINDS, WHO, PEOPLE, MEDICARE_NOTE };

if (typeof document !== 'undefined') {
  document.documentElement.classList.add('js');
  const addFonts = () => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = document.documentElement.dataset.fonts; document.head.append(l); };
  if (document.readyState === 'complete') addFonts(); else addEventListener('load', addFonts);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const btn = $('.menu-btn'), drawer = $('#drawer');
  if (btn && drawer) {
    const set = open => { btn.setAttribute('aria-expanded', open); drawer.classList.toggle('open', open); document.body.classList.toggle('locked', open); };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    $$('a', drawer).forEach(a => a.addEventListener('click', () => set(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); } });
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-turn]'); if (!b) return;
    const card = b.closest('.pcard'), back = card.classList.toggle('turned'); card.classList.toggle('unturned', !back);
    $$('[data-turn]', card).forEach(x => x.setAttribute('aria-expanded', back));
    $('.front', card).inert = back; $('.back', card).inert = !back;
    (back ? $('.back [data-turn]', card) : $('.front [data-turn]', card)).focus({ preventScroll: true });
  });

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-sub]'); if (!b) return;
    const box = b.closest('.subsidy');
    $$('[data-sub]', box).forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('.ans', box).forEach(a => { a.hidden = a.dataset.for !== b.dataset.sub; });
  });

  const builder = $('[data-wallet]');
  let current = null;
  if (builder) {
    const opts = $$('[data-who]', builder), slots = $$('.slot', builder), cards = $$('.pcard', builder.parentNode), count = $('.count', builder), pocket = $('.pocket-label', builder);
    const pick = (key, fromUser) => {
      const w = WHO[key]; current = key;
      opts.forEach(o => o.setAttribute('aria-pressed', o.dataset.who === key));
      slots.forEach(s => { s.classList.remove('in'); s.style.animationDelay = ''; });
      w.kinds.forEach((k, i) => { const s = slots.find(x => x.dataset.k === k); s.style.order = i; s.style.animationDelay = `${i * 70}ms`; void s.offsetWidth; s.classList.add('in'); });
      pocket.textContent = w.pocket;
      cards.forEach(c => {
        const on = w.kinds.includes(c.dataset.k);
        c.hidden = !on; c.style.order = w.kinds.indexOf(c.dataset.k);
        c.classList.remove('turned', 'unturned'); $$('[data-turn]', c).forEach(x => x.setAttribute('aria-expanded', false)); $('.front', c).inert = false; $('.back', c).inert = true;
        $('.basis', c).textContent = c.dataset.k === 'aca' || c.dataset.k === 's125' ? 'For employers' : w.basis;
        const sub = $('.subsidy', c); if (sub) sub.hidden = key !== 'family';
      });
      count.textContent = `${w.kinds.length} cards ${w.pocket.replace(/^F/, 'f')}`;
      if (fromUser) history.replaceState(null, '', `?for=${key}`);
    };
    opts.forEach(o => o.addEventListener('click', () => pick(o.dataset.who, true)));
    const pre = new URLSearchParams(location.search).get('for');
    pick(WHO[pre] ? pre : 'family', false);

    $('[data-send]', builder).addEventListener('click', () => {
      const w = WHO[current], sel = $('#f-for'), sum = $('#f-wallet'), list = w.kinds.map(k => KINDS[k].name).join(', ');
      if (sel) sel.value = current;
      if (sum) { sum.value = list; sum.closest('.field').hidden = false; }
    });
  }

  const shelf = $('[data-shelf]');
  if (shelf) {
    const fb = $$('[data-filter]', shelf), rows = $$('.row', shelf), out = $('.shown', shelf);
    const filter = key => {
      fb.forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === key));
      let n = 0;
      rows.forEach(r => { const on = key === 'all' || r.dataset.who.split(' ').includes(key); r.hidden = !on; if (on) n++; });
      out.textContent = key === 'all' ? `All ${n} kinds of cover` : `${n} kinds of cover ${WHO[key].pocket.replace(/^F/, 'f')}`;
    };
    fb.forEach(b => b.addEventListener('click', () => filter(b.dataset.filter)));
    const pre = new URLSearchParams(location.search).get('for');
    filter(WHO[pre] ? pre : 'all');
  }

  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  $$('.pcard').forEach(c => {
    c.addEventListener('click', e => {
      if (e.target.closest('a,button,input,select,textarea,.subsidy')) return;
      const face = c.classList.contains('turned') ? $('.back', c) : $('.front', c);
      $('[data-turn]', face).click();
    });
    if (!fine || reduce) return;
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      c.classList.add('tilt');
      c.style.setProperty('--ry', `${(px - .5) * 14}deg`); c.style.setProperty('--rx', `${(.5 - py) * 12}deg`);
      c.style.setProperty('--gx', `${px * 100}%`); c.style.setProperty('--gy', `${py * 100}%`);
    });
    c.addEventListener('pointerleave', () => { c.classList.remove('tilt'); ['--rx', '--ry'].forEach(p => c.style.removeProperty(p)); });
  });
  $$('.wallet .slot').forEach(s => s.addEventListener('click', () => {
    const c = $(`.pcard[data-k="${s.dataset.k}"]`); if (!c || c.hidden) return;
    s.classList.add('out'); setTimeout(() => s.classList.remove('out'), reduce ? 0 : 900);
    c.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    setTimeout(() => {
      if (!c.classList.contains('turned')) $('.front [data-turn]', c).click();
      c.classList.remove('pulled'); void c.offsetWidth; c.classList.add('pulled');
    }, reduce ? 0 : 450);
  }));
  $$('.hwallet').forEach(h => {
    const st = $('.stack', h);
    if (fine && !reduce) {
      h.addEventListener('pointermove', e => { const r = h.getBoundingClientRect(); st.style.setProperty('--hy', `${((e.clientX - r.left) / r.width - .5) * 10}deg`); st.style.setProperty('--hx', `${(.5 - (e.clientY - r.top) / r.height) * 8}deg`); });
      h.addEventListener('pointerleave', () => { st.style.removeProperty('--hx'); st.style.removeProperty('--hy'); });
    }
    $$('.hcard', h).forEach(c => c.addEventListener('click', () => {
      const b = $(`[data-who="${c.dataset.hwho}"]`); if (b) b.click();
      const w = $('#wallet'); if (w) w.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }));
  });

  if (fine) {
    const I = {
      card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>',
      flip: '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4"/>',
      wallet: '<path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a1 1 0 0 1-1-1z"/><path d="M4 7l11-3v3M16 13h2"/>',
      phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
      mail: '<path d="M3 6h18v12H3z"/><path d="m3 7 9 6 9-6"/>',
      pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
      route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h6"/>',
      star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'
    };
    const BAND = { coral: '#C4512F', sky: '#3A78A8', butter: '#E7B53C', sage: '#4F7259', plum: '#7E4F7A', clay: '#9A5A2E', pine: '#16302B' };
    const bandOf = el => { const m = (el.className.baseVal ?? el.className).match(/band-(\w+)/); return m ? BAND[m[1]] : ''; };
    const CYCLE = [['For every stage of life', 'star'], ['Millbrook, Ohio', 'pin'], ['40+ years in benefits', 'card'], ['Every agent licensed', 'star'], ['Every card in your wallet', 'wallet']];
    const set = (els, tag, icon) => els.forEach(el => { el.dataset.tag = typeof tag === 'function' ? tag(el) : tag; el.dataset.tagIcon = icon; });
    const nameOf = c => KINDS[c.dataset.k].name;
    const retag = () => $$('.pcard').forEach(c => { c.dataset.tag = c.classList.contains('turned') ? 'Turn it back' : `Turn over: ${nameOf(c)}`; c.dataset.tagIcon = 'flip'; });
    retag();
    set($$('.wallet .slot'), s => `Pull out ${KINDS[s.dataset.k].name.replace(/^(?!Medicare)[A-Z](?![A-Z])/, c => c.toLowerCase())}`, 'card');
    set($$('.hcard'), c => c.dataset.hwho === 'medicare' ? 'Open the Medicare wallet' : 'Open your wallet', 'wallet');
    set($$('[data-who]'), b => 'Fill the wallet', 'wallet');
    set($$('[data-send]'), 'Send it to Copperline', 'mail');
    set($$('a[href^="tel"]'), 'Call Copperline', 'phone');
    set($$('a[href^="mailto"]'), a => { const p = PEOPLE.find(p => a.href === 'mailto:' + p.email); return 'Email ' + (p ? p.name.split(' ')[0] : 'Copperline'); }, 'mail');
    set($$('.routes li'), li => 'Route ' + $('.n', li).textContent, 'route');
    const tag = document.createElement('div'); tag.className = 'ctag'; tag.setAttribute('aria-hidden', 'true');
    tag.innerHTML = '<span class="ctag-pill"><span class="ctag-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></svg></span><span class="ctag-txt"></span><i class="ctag-ping"></i></span>';
    document.body.append(tag);
    const pill = tag.firstChild, ico = $('svg', pill), txt = $('.ctag-txt', pill);
    let shown = '', k = 0, ctx = null, mx = 0, my = 0, x = 0, y = 0, seen = false, raf = 0;
    const show = (t, icon, band) => {
      pill.style.setProperty('--tb', band || '#C4512F');
      if (t === shown) return;
      shown = t; txt.textContent = t; ico.innerHTML = I[icon] || I.card;
      if (!reduce) { pill.classList.remove('pop'); void pill.offsetWidth; pill.classList.add('pop'); }
    };
    show(...CYCLE[0]);
    setInterval(() => { if (!ctx && tag.classList.contains('on') && !reduce) { k = (k + 1) % CYCLE.length; show(...CYCLE[k], Object.values(BAND)[k]); } }, 2400);
    const tick = () => {
      raf = 0;
      const px = x; x += (mx - x) * 0.22; y += (my - y) * 0.22;
      if (reduce || Math.abs(mx - x) + Math.abs(my - y) < 0.3) { x = mx; y = my; }
      const tilt = reduce ? 0 : Math.max(-8, Math.min(8, (x - px) * .8));
      tag.style.transform = `translate3d(${x + 16}px,${y + 22}px,0) rotate(${tilt}deg)`;
      if (x !== mx || y !== my) raf = requestAnimationFrame(tick);
    };
    const pick = (t, force) => {
      let el = t && t.closest ? t.closest('[data-tag]') : null;
      if (el && el.classList.contains('pcard') && t.closest('a,.subsidy')) el = null;
      if (el !== ctx || force) { ctx = el; if (el) show(el.dataset.tag, el.dataset.tagIcon, bandOf(el)); else show(...CYCLE[k]); }
    };
    document.addEventListener('click', e => { if (e.target.closest && e.target.closest('.pcard,.slot,[data-who]')) setTimeout(() => { retag(); pick(document.elementFromPoint(mx, my), true); }, 60); });
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX; my = e.clientY;
      if (!seen) { seen = true; x = mx; y = my; }
      const t = e.target.closest ? e.target : null;
      tag.classList.toggle('on', !(t && t.closest('input,textarea,select,#drawer,.drawer')));
      pick(t);
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => tag.classList.remove('on'));
    let sr = 0;
    addEventListener('scroll', () => { if (!seen || sr) return; sr = requestAnimationFrame(() => { sr = 0; pick(document.elementFromPoint(mx, my)); }); }, { passive: true });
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
