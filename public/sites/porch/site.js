
const OFFICE = { tz: 'America/New_York', days: [1, 2, 3, 4, 5], open: 8 * 60, close: 16 * 60 + 30 };

const CLAIMS = {
  granary: { name: 'Granary Insurance', short: 'Granary', lines: [['24-hour claims reporting', '555-010-0201']], pay: ['Pay online', ['Pay by phone', '555-010-0202']] },
  wheelwright: { name: 'Wheelwright Insurance', short: 'Wheelwright', lines: [['Claims reporting', '555-010-0203'], ['Emergency after-hours reporting', '555-010-0204', 'after']],
    note: '4:30 pm to 8:00 am Monday to Friday, 24 hours Saturday, Sunday and all holidays', pay: ['Pay online'] },
  paceline: { name: 'Paceline Insurance', short: 'Paceline', lines: [['24-hour claims reporting', '555-010-0205']], online: true, pay: ['Pay online', ['Pay by phone', '555-010-0206']] },
  foreland: { name: 'Foreland Insurance', short: 'Foreland', lines: [['24-hour claims reporting', '555-010-0207']], online: true, pay: ['Pay online'] },
};

const LINES = {
  auto: { name: 'Auto', title: 'Personal auto insurance', lead: 'Competitive premiums and complete coverage for all your vehicles.', items: [
    'Preferred and standard auto', 'High risk auto', 'Motorcycle', 'Motor homes', 'Camping trailers, travel trailers, utility trailers',
    'Recreational vehicles: all-terrain vehicles, trail bikes, snowmobiles, golf carts, mini bikes, dune buggies, jet skis and wet bikes',
    'Antique, classic or special-interest cars'] },
  home: { name: 'Home', title: 'Homeowners insurance', lead: 'Coverage for your home, condo or rental, and what you keep in it.', items: [
    'Homeowners and Homeowners plus protection', "Condominium unit-owner's insurance", 'Renters insurance', 'Personal umbrella liability',
    'Replacement cost contents protection', 'Inland marine personal articles'] },
  farm: { name: 'Farm', title: 'Farm insurance', lead: 'Farm programs which provide all the coverage you need for your farm.', items: [
    'Farm dwelling and household personal property coverage', 'Farmers comprehensive personal liability coverage', 'Medical payments coverage',
    'Coverage for physical damage to the property of others', 'Inflation guard protection', 'TV antennas/satellite dish coverage'] },
  business: { name: 'Business', title: 'Business insurance', lead: 'A broad line of products to meet your business insurance needs.', items: [
    "A Businessowners' Policy, broad and comprehensive, for property and liability", 'The Commercial Package Policy: property, comprehensive general liability, crime, inland marine and automobile',
    'The Commercial Umbrella Policy, with extra limits where general liability and automobile limits end', 'Loss control services to help reduce how often and how badly losses happen'] },
  life: { name: 'Life', title: 'Life insurance', lead: 'Products for your needs, the needs of your family and the needs of your business.', items: [
    'Steady Term Series: a choice of term lengths and coverage amounts', 'Burial insurance for funeral, burial and final expenses',
    'First Step for children: coverage through age 30, with the option to convert to a permanent policy', 'Steady Juvenile Whole Life',
    'Whole life and universal life', 'The Income Protector Policy, for periods you can\'t work due to disability'] },
  health: { name: 'Health & Medicare', title: 'Health and Medicare supplement insurance', lead: 'Turning 65 soon? We can help you design a Medicare supplement plan that fits your needs.', items: [
    'Medicare supplements', 'Group health benefits: self funded, partial self funding and traditional plans', 'Individual plans: optional deductibles, comprehensive or basic coverage',
    'Short term medical plans'] },
  financial: { name: 'Financial', title: 'Financial services', lead: 'Help preparing for retirement.', items: [
    "IRA's, conventional and Roth", 'Our annuity series: competitive interest rates and no monthly fees', 'Retirement planning'] },
};

const THINGS = [
  ['car', 'Car', 'auto'], ['truck', 'Truck or SUV', 'auto'], ['motorcycle', 'Motorcycle', 'auto'], ['motorhome', 'Motor home', 'auto'], ['camper', 'Camper or trailer', 'auto'],
  ['atv', 'ATV', 'auto'], ['snowmobile', 'Snowmobile', 'auto'], ['golfcart', 'Golf cart', 'auto'], ['jetski', 'Jet ski', 'auto'], ['antique', 'Antique car', 'auto'],
  ['house', 'Home', 'home'], ['condo', 'Condo or rental', 'home'], ['farm', 'Farm', 'farm'], ['business', 'Business', 'business'],
  ['family', 'Your family', 'life'], ['sixtyfive', 'Turning 65', 'health'], ['retire', 'Retirement', 'financial'],
];

const BEATS = [
  [1, 'First car', 'It starts in the driveway.', 'A first car, and a first policy to go with it. Preferred, standard and high-risk auto, and motorcycles too.', ['car', 'truck', 'motorcycle']],
  [2, 'First home', 'Then, a porch of your own.', 'A house, a condo or a rental, and everything you carry through the door.', ['house', 'condo']],
  [3, 'Children', 'Somebody new on the swing.', 'Life insurance for the people who count on you, and First Step coverage for the children, through age 30.', ['family']],
  [4, 'Own business', 'You hang out your own sign.', 'A businessowners’ policy or a commercial package. Dev Carter, our commercial lines specialist, can talk it through.', ['business']],
  [5, 'The farm', 'More land. More sky.', 'The farmhouse, what you keep in it and your liability, in farm programs built for the way you work.', ['farm']],
  [6, 'Weekends', 'Saturdays get longer.', 'The camper, the golf cart, the jet ski. Add everything in the garage.', ['camper', 'golfcart', 'jetski', 'motorhome', 'atv', 'snowmobile']],
  [7, 'Turning 65', 'Sixty-five, and a full yard.', 'Turning 65 soon? We can help you design a Medicare supplement plan that fits your needs.', ['sixtyfive']],
  [8, 'Retirement', 'Same porch. Slower chairs.', 'IRAs, annuities and retirement planning. And that first car? It’s an antique now. We cover those, too.', ['retire', 'antique']],
];

const PEOPLE = [
  ['Neil Hollis', 'Owner and agent', 'KM'], ['Joan Hollis', 'Owner and agent', 'BM'], ['Dev Carter', 'Commercial lines specialist', 'DP'],
  ['Rae Weller', 'Customer service and agent', 'KW'], ['Ivy Sayer', 'Customer service and agent', 'AS'],
];

const COMPANIES = ['Wheelwright', 'Dairy Lane', 'Dunmere', 'Compass Rose', 'Evertrust', 'Foreland', 'Granary', 'Greenhill Mutual', 'Hartwell', 'Inglewood', 'Hancourt',
  'Mapleford', 'Mariner Mutual', 'Mutual of Alder', 'Paceline', 'Safe Harbor', 'Wayfarers', 'Wyndham Vale Mutual'];

if (typeof module !== 'undefined') module.exports = { OFFICE, CLAIMS, LINES, THINGS, BEATS, PEOPLE, COMPANIES };

if (typeof document !== 'undefined') {
  document.documentElement.classList.add('js');
  const addFonts = () => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = document.documentElement.dataset.fonts; document.head.append(l); };
  if (document.readyState === 'complete') addFonts(); else addEventListener('load', addFonts);
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const tel = n => `+1${n.replace(/\D/g, '')}`;

  const btn = $('.menu-btn'), drawer = $('#drawer');
  if (btn && drawer) {
    const set = open => { btn.setAttribute('aria-expanded', open); drawer.classList.toggle('open', open); document.body.classList.toggle('locked', open); };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    $$('a', drawer).forEach(a => a.addEventListener('click', () => set(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); } });
  }

  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const vanWert = () => {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: OFFICE.tz, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
    return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), mins: (+p.hour % 24) * 60 + +p.minute };
  };
  const isOpen = t => OFFICE.days.includes(t.day) && t.mins >= OFFICE.open && t.mins < OFFICE.close;
  const clock = m => { const h = Math.floor(m / 60), mm = String(m % 60).padStart(2, '0'); return `${h % 12 || 12}:${mm} ${h < 12 ? 'am' : 'pm'}`; };
  const nextOpen = t => {
    if (OFFICE.days.includes(t.day) && t.mins < OFFICE.open) return 'today at 8:00 am';
    for (let i = 1; i <= 7; i++) { const d = (t.day + i) % 7; if (OFFICE.days.includes(d)) return `${i === 1 ? 'tomorrow' : DAYS[d]} at 8:00 am`; }
  };
  const SAMPLE = { open: { day: 2, mins: 10 * 60 + 15 }, closed: { day: 6, mins: 21 * 60 + 40 } };

  $$('[data-now]').forEach(card => {
    const when = $('.when', card), state = $('.state', card), openBox = $('.is-open', card), shutBox = $('.is-closed', card), ans = $('.answer', card), hand = $('.hand-h', card), handM = $('.hand-m', card), other = $('[data-other]', card);
    let sample = null, company = null;
    const render = () => {
      const t = sample || vanWert(), open = isOpen(t);
      when.textContent = `${sample ? 'Say it’s ' : 'It’s '}${DAYS[t.day]}, ${clock(t.mins)} in Van Wert`;
      state.textContent = open ? 'We’re in the office.' : 'The office is closed.';
      card.classList.toggle('open', open);
      openBox.hidden = !open; shutBox.hidden = open;
      hand.setAttribute('transform', `rotate(${(t.mins % 720) / 2} 27 27)`); handM.setAttribute('transform', `rotate(${(t.mins % 60) * 6} 27 27)`);
      other.textContent = sample ? 'Back to the real time' : `Show me ${open ? 'after hours' : 'office hours'}`;
      $$('.next', card).forEach(n => { n.textContent = nextOpen(t); });
      $$('[data-co]', card).forEach(b => b.setAttribute('aria-pressed', b.dataset.co === company));
      if (!company) { ans.hidden = true; return; }
      ans.hidden = false;
      if (company === 'unsure') { ans.innerHTML = `<p>The company's name is on your policy and your ID card. Or call us when we open, <b>${nextOpen(t)}</b>: <a class="num" href="tel:+15550101981">555-010-1981</a></p>`; return; }
      const c = CLAIMS[company], main = c.lines.find(l => l[2] === 'after') || c.lines[0], rest = c.lines.filter(l => l !== main);
      ans.innerHTML = `<p>${c.name}: ${main[0].toLowerCase()}, right now</p><a class="num" href="tel:${tel(main[1])}">${main[1]}</a>`
        + rest.map(l => `<p>${l[0]}: <a href="tel:${tel(l[1])}">${l[1]}</a></p>`).join('')
        + (c.online ? `<p>You can also file a claim online on ${c.short}'s site.</p>` : '');
    };
    $$('[data-co]', card).forEach(b => b.addEventListener('click', () => { company = b.dataset.co; render(); }));
    other.addEventListener('click', () => { const real = isOpen(vanWert()); sample = sample ? null : (real ? SAMPLE.closed : SAMPLE.open); render(); });
    render();
    setInterval(() => { if (!sample) render(); }, 30000);
  });

  const label = k => (THINGS.find(t => t[0] === k) || [])[1] || k;
  const lower = k => ({ family: 'your family', sixtyfive: 'turning 65', retire: 'your retirement', atv: 'the ATV' })[k] || 'the ' + label(k).toLowerCase();
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const story = $('.story');
  if (story) {
    const scene = $('.stage', story), worlds = $$('.world', scene), objs = $$('[data-on]', scene).map(el => [el, el.dataset.on.split(' ').map(Number)]);
    const range = $('#years'), marks = $$('.marks button', story), bulbs = $$('.bulb', scene), chips = $$('[data-thing]', story);
    const names = ['The beginning', ...BEATS.map(b => b[1]), 'Tonight'], LAST = names.length - 1;
    const LOOK = { wide: [945, 1130, 960, 930, 1060, 1120, 1080, 940, 1000, 945], slim: [945, 1150, 945, 880, 1190, 1290, 1260, 930, 1010, 945] };
    let top = 0, h = 1, w = 1, W = 1, slim = false, now = -1, queued = 0;
    const measure = () => {
      slim = matchMedia('(max-width:760px),(max-width:980px) and (orientation:portrait)').matches; h = scene.offsetHeight; w = scene.offsetWidth; W = worlds[0].offsetWidth;
      top = story.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(scene).top) || 0); now = -1; paint();
    };
    const set = s => {
      if (s === now) return;
      now = s; scene.dataset.s = s;
      objs.forEach(([el, on]) => el.classList.toggle('in', on.includes(s)));
      marks.forEach((m, i) => { if (i === s) m.setAttribute('aria-current', 'step'); else m.removeAttribute('aria-current'); });
      range.setAttribute('aria-valuetext', names[s]); $('.yr-now', story).textContent = names[s];
    };
    const paint = () => {
      queued = 0;
      const at = Math.max(0, Math.min(LAST, (scrollY - top) / h)), i = Math.min(LAST - 1, Math.floor(at)), f = at - i, e = f * f * (3 - 2 * f), look = slim ? LOOK.slim : LOOK.wide;
      const x = (look[i] + (look[i + 1] - look[i]) * e) / 1600 * W, tx = Math.max(w - W, Math.min(0, w * (slim ? .5 : .66) - x));
      worlds.forEach(el => { el.style.transform = `translate3d(${tx.toFixed(1)}px,0,0)`; });
      if (document.activeElement !== range || !range.matches(':active')) range.value = at;
      range.style.setProperty('--p', at / LAST);
      set(Math.round(at));
    };
    const go = (s, smooth = true) => scrollTo({ top: top + s * h, behavior: smooth && !calm ? 'smooth' : 'instant' });
    addEventListener('scroll', () => { if (!queued) queued = requestAnimationFrame(paint); }, { passive: true });
    addEventListener('resize', measure); addEventListener('load', measure); measure();
    range.addEventListener('input', () => go(+range.value, false));
    range.addEventListener('keydown', e => {
      const to = { ArrowRight: now + 1, ArrowUp: now + 1, ArrowLeft: now - 1, ArrowDown: now - 1, Home: 0, End: LAST }[e.key];
      if (to === undefined) return;
      e.preventDefault(); go(Math.max(0, Math.min(LAST, to)), false);
    });
    marks.forEach((m, i) => m.addEventListener('click', () => go(i)));
    $$('[data-go]', story).forEach(a => a.addEventListener('click', e => { e.preventDefault(); go(+a.dataset.go); }));
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => scene.classList.toggle('live', e.isIntersecting))).observe(story);
    else scene.classList.add('live');

    const picked = () => chips.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.thing);
    const count = $('.count', story), list = $('.yours', story), none = $('.none', story), send = $('[data-quote]', story);
    const update = () => {
      const on = picked();
      bulbs.forEach((b, i) => b.classList.toggle('lit', i < on.length));
      count.textContent = on.length ? `${on.length} ${on.length === 1 ? 'light' : 'lights'} on your porch` : 'Add something to light the porch';
      list.innerHTML = on.map(k => `<li>${label(k)}</li>`).join(''); list.hidden = !on.length; none.hidden = !!on.length;
      send.textContent = on.length ? 'Request a quote for these' : 'Request a quote';
    };
    const flip = k => { const b = chips.find(c => c.dataset.thing === k); if (b) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); update(); } };
    chips.forEach(b => b.addEventListener('click', () => flip(b.dataset.thing)));
    $$('[data-k]', scene).forEach(o => o.addEventListener('click', () => flip(o.dataset.k)));
    send.addEventListener('click', () => {
      const on = picked(), f = $('#f-what');
      f.value = on.map(label).join(', '); f.closest('.field').hidden = !on.length;
      if (on.length) $('#f-line').value = THINGS.find(t => t[0] === on[0])[2];
    });
    update();
  }

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const I = {
      lamp: '<path d="M9 3h6M8 7h8l2 10H6zM9 21h6M12 10v4"/>',
      phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
      plus: '<path d="M12 5v14M5 12h14"/>', check: '<path d="m5 12 5 5 9-10"/>',
      heart: '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
      pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
      mail: '<path d="M3 6h18v12H3z"/><path d="m3 7 9 6 9-6"/>', list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    };
    const CYCLE = [['One porch, one family', 'heart'], ['Cedar Fork, Ohio', 'pin'], ['Since 1981', 'lamp'], [`${COMPANIES.length} companies, one family`, 'list'], ['555-010-1981', 'phone']];
    const name = (sel, t, i) => $$(sel).forEach(el => { el.dataset.tag = typeof t === 'function' ? t(el) : t; el.dataset.tagIcon = i; });
    name('a[href^="tel"]', a => 'Call ' + a.textContent.replace(/^Call\s*/, '').trim(), 'phone');
    name('a[href^="mailto"]', 'Email the office', 'mail');
    name('.wall li', `One of our ${COMPANIES.length}`, 'list');
    name('.boxes li', li => 'Meet ' + $('b', li).textContent.split(' ')[0], 'mail');
    name('.marks button', b => 'Go to: ' + b.textContent.trim(), 'lamp');
    name('#years', 'Drag through the years', 'lamp');
    const retag = () => $$('.stage [data-k], .story [data-thing]').forEach(el => {
      const k = el.dataset.k || el.dataset.thing, chip = $(`.story [data-thing="${k}"]`); if (!chip) return;
      const on = chip.getAttribute('aria-pressed') === 'true';
      el.dataset.tag = on ? `${label(k)}: light’s on` : `Add ${lower(k)}`; el.dataset.tagIcon = on ? 'check' : 'plus';
    });
    retag();
    const tag = document.createElement('div'); tag.className = 'ctag'; tag.setAttribute('aria-hidden', 'true');
    tag.innerHTML = '<span class="ctag-pill"><span class="ctag-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></svg></span><span class="ctag-txt"></span></span>';
    document.body.append(tag);
    const pill = tag.firstChild, ico = $('svg', pill), txt = $('.ctag-txt', pill);
    let shown = '', k = 0, ctx = null, mx = 0, my = 0, x = 0, y = 0, seen = false, raf = 0;
    const show = (t, i) => {
      if (t === shown) return;
      shown = t; txt.textContent = t; ico.innerHTML = I[i] || I.lamp;
      if (!calm) { pill.classList.remove('pop'); void pill.offsetWidth; pill.classList.add('pop'); }
    };
    show(...CYCLE[0]);
    setInterval(() => { if (!ctx && tag.classList.contains('on') && !calm) { k = (k + 1) % CYCLE.length; show(...CYCLE[k]); } }, 2400);
    const tick = () => {
      raf = 0;
      const px = x; x += (mx - x) * .22; y += (my - y) * .22;
      if (calm || Math.abs(mx - x) + Math.abs(my - y) < .3) { x = mx; y = my; }
      const tilt = calm ? 0 : Math.max(-10, Math.min(10, (x - px) * .9)), edge = innerWidth - pill.offsetWidth - 12;
      tag.style.transform = `translate3d(${Math.min(x + 16, edge)}px,${y + 20}px,0) rotate(${tilt}deg)`;
      if (x !== mx || y !== my) raf = requestAnimationFrame(tick);
    };
    const pick = (t, force) => { const el = t && t.closest ? t.closest('[data-tag]') : null; if (el !== ctx || force) { ctx = el; if (el) show(el.dataset.tag, el.dataset.tagIcon); else show(...CYCLE[k]); } };
    document.addEventListener('click', () => setTimeout(() => { retag(); if (seen) pick(document.elementFromPoint(mx, my), true); }));
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX; my = e.clientY;
      if (!seen) { seen = true; x = mx; y = my; }
      const t = e.target.closest ? e.target : null;
      tag.classList.toggle('on', !(t && t.closest('form,.drawer')));
      pick(t);
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => tag.classList.remove('on'));
    let sr = 0;
    addEventListener('scroll', () => { if (!seen || sr) return; sr = requestAnimationFrame(() => { sr = 0; pick(document.elementFromPoint(mx, my)); }); }, { passive: true });
  }

  $$('[data-for-line]').forEach(a => a.addEventListener('click', () => { const s = $('#f-line'); if (s) s.value = a.dataset.forLine; }));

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
