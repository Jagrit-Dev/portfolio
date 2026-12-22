
const INGREDIENTS = [
  { id: 'solids', label: 'Suspended solids', hint: 'Particles that cloud the water' },
  { id: 'slurry', label: 'Abrasive or high-solids slurry', hint: 'Thick, gritty, hard on pumps' },
  { id: 'oil', label: 'Oil', hint: 'A sheen or a layer on top' },
  { id: 'metals', label: 'Dissolved metals', hint: 'Plating, finishing, mining streams' },
  { id: 'bod', label: 'BOD / COD (organics)', hint: 'Organic load to bring down' },
  { id: 'ions', label: 'Ions to remove or exchange', hint: 'What a resin bed takes out' },
];

const STAGES = [
  { id: 'pump', name: 'Move it', by: ['slurry'], products: 'Adaro pumps for abrasive, high-solids, high-viscosity, high-maintenance fluids',
    plain: 'Get the difficult stuff to the equipment without wrecking a pump every month.' },
  { id: 'oil', name: 'Separate the oil', by: ['oil'], products: 'Oil/water separation · membranes · high "G" force centrifuges',
    plain: 'Take the free oil off first, so it does not foul everything after it.' },
  { id: 'chem', name: 'Treat & precipitate', by: ['metals', 'bod'], products: 'Physical-chemical systems · traditional precipitation · BOD/COD reduction',
    plain: 'Turn what is dissolved into something that can be settled or filtered, and bring the organic load down.' },
  { id: 'dewater', name: 'Dewater the solids', by: ['solids', 'slurry', 'metals'], products: 'Filter presses · pressure leaf · pressure Nutsche · centrifuges · auto-backwashing tubular · auto-indexing filters',
    plain: 'Pull the solids out as a cake you can handle, and send on clear liquid.' },
  { id: 'polish', name: 'Polish & recover', by: ['metals', 'ions'], products: 'Ion exchange resins (chelated, cation, anion, special) · electrowinning · metal recovery · resource conservation',
    plain: 'Take out what is left, and get metal back where it is worth recovering.' },
];

const BRANDS = ['Hydrapress', 'Fenwick', 'Durrell', 'Dunmore', 'Enfield'];
const EQUIPMENT = ['Filter press', 'Pressure leaf filter', 'Dryer', 'Tubular filter'];
const FOUR_WAY = ['Is it true?', 'Is it a fair price?', 'Would we fit it in our own shop?', 'Will it still help in five years?'];

if (typeof module !== 'undefined') module.exports = { INGREDIENTS, STAGES, BRANDS, EQUIPMENT, FOUR_WAY };

if (typeof document !== 'undefined') {
  document.documentElement.classList.add('js');
  const addFonts = () => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = document.documentElement.dataset.fonts; document.head.append(l); };
  if (document.readyState === 'complete') addFonts(); else addEventListener('load', addFonts);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const btn = $('.menu-btn'), drawer = $('#drawer');
  if (btn && drawer) {
    const set = open => { btn.setAttribute('aria-expanded', open); drawer.classList.toggle('open', open); drawer.inert = !open; };
    set(false);
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    drawer.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); } });
  }

  const fill = (area, text) => {
    const sel = $('#f-area'), box = $('#f-about');
    if (sel) [...sel.options].forEach(o => { if (o.value === area) o.selected = true; });
    if (box) box.value = text;
  };

  const jar = $('[data-jar]');
  let loadJar = null; // lets the hero beaker hand its sample to the jar test
  if (jar) {
    const boxes = $$('input[type=checkbox]', jar), sample = $('.sample svg', jar), list = $('.route ol', jar);
    const status = $('.route .status', jar), run = $('.run', jar), send = $('.send', jar), empty = $('.route .empty', jar);
    let timers = [];
    const chosen = () => boxes.filter(b => b.checked).map(b => b.value);
    const stop = () => { timers.forEach(clearTimeout); timers = []; jar.classList.remove('running'); list.style.setProperty('--p', 0); };
    const render = (fromUser = false) => {
      stop();
      const has = chosen();
      sample.dataset.has = has.join(' ');
      sample.classList.remove('clear');
      jar.classList.remove('settled');
      const stages = STAGES.filter(s => s.by.some(x => has.includes(x)));
      list.innerHTML = stages.map((s, i) => `<li data-stage="${s.id}"><span class="ic">${String(i + 1).padStart(2, '0')}</span><div><b>${s.name}</b><span class="prod">${s.products}</span><span class="plain">${s.plain}</span></div></li>`).join('')
        + (stages.length ? `<li class="end"><span class="ic">pH</span><div><b>Endpoint: clear liquid</b><span class="plain">Run the jar test to see it settle.</span></div></li>` : '');
      empty.hidden = !!stages.length;
      run.disabled = !stages.length; send.hidden = !stages.length;
      status.textContent = stages.length ? `The usual route · ${stages.length} stage${stages.length > 1 ? 's' : ''}` : 'Tick what is in your stream';
      if (fromUser) history.replaceState(null, '', `?has=${has.join(',')}${location.hash}`);
    };
    boxes.forEach(b => b.addEventListener('change', () => render(true)));
    run.addEventListener('click', () => {
      render();
      const r = sample.getBoundingClientRect();
      if (r.top < 70 || r.bottom > innerHeight) sample.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      const items = $$('li', list), step = reduce ? 0 : 700;
      jar.classList.add('running');
      items.forEach((li, i) => timers.push(setTimeout(() => {
        items.forEach(x => x.classList.remove('now')); li.classList.add('now', 'passed');
        list.style.setProperty('--p', items.length > 1 ? i / (items.length - 1) : 1);
        if (li.classList.contains('end')) {
          sample.classList.add('clear'); jar.classList.add('settled'); jar.classList.remove('running');
          $('.plain', li).textContent = 'Clear liquid, solids out as cake. Now let Marcus see the real thing.';
          status.textContent = 'Endpoint reached';
        }
      }, step * (i + 1))));
    });
    send.addEventListener('click', () => {
      const has = chosen().map(id => INGREDIENTS.find(x => x.id === id).label.toLowerCase());
      fill('Filtration / separation', `What's in the stream: ${has.join(', ')}.\nThe process: `);
    });
    loadJar = ids => { boxes.forEach(b => { b.checked = ids.includes(b.value); }); render(true); };
    const pre = new URLSearchParams(location.search).get('has');
    boxes.forEach(b => { b.checked = pre ? pre.split(',').includes(b.value) : ['solids', 'metals'].includes(b.value); });
    render();
  }

  $$('[data-plate]').forEach(box => {
    const plate = $('.plate', box), state = { brand: 'Hydrapress', eq: 'Filter press' };
    const draw = () => {
      $('.p-brand', plate).textContent = state.brand.toUpperCase();
      $('.p-eq', plate).textContent = state.eq.toUpperCase();
      $$('[data-brand]', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.brand === state.brand));
      $$('[data-eq]', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.eq === state.eq));
      plate.classList.remove('stamp'); void plate.offsetWidth; if (!reduce) plate.classList.add('stamp');
    };
    $$('[data-brand]', box).forEach(b => b.addEventListener('click', () => { state.brand = b.dataset.brand; draw(); }));
    $$('[data-eq]', box).forEach(b => b.addEventListener('click', () => { state.eq = b.dataset.eq; draw(); }));
    const go = $('.plate-send', box);
    if (go) go.addEventListener('click', () => {
      const model = $('#p-model', box)?.value.trim(), serial = $('#p-serial', box)?.value.trim();
      fill('Hydrapress / Fenwick parts & service', `${state.brand} ${state.eq.toLowerCase()}${model ? `, model ${model}` : ''}${serial ? `, serial ${serial}` : ''}.\nWhat we need (parts or field service): `);
    });
    draw();
  });

  const valve = $('[data-valve]');
  if (valve) {
    const qs = $$('li', valve), rotor = $('.rotor', valve);
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const i = qs.indexOf(e.target);
      qs.forEach((q, j) => q.classList.toggle('on', j === i));
      rotor.style.transform = `rotate(${i * 90}deg)`;
      valve.dataset.flow = i % 2 ? 'h' : 'v';
    }), { rootMargin: '-45% 0px -45% 0px' });
    qs.forEach(q => io.observe(q));
    qs[0].classList.add('on'); valve.dataset.flow = 'v';
  }

  const live = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('live', e.isIntersecting)));
  $$('.sample, .pump-art, .waves, .valve-wrap, .vial').forEach(el => live.observe(el));

  if (!reduce) {
    const rv = $$('.intro, .jar, .deal-copy, .orphan-grid > *, .pump-grid > *, .row, .ready > *, .cover > *, .c-grid > *').filter(el => el.getBoundingClientRect().top > innerHeight);
    const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(el => { el.classList.add('rv'); seen.observe(el); });
  }

  const lab = $('[data-lab]');
  if (lab) {
    const hero = lab.closest('.hero'), glass = $('.lab-glass', lab), say = $('.lab-say', lab), bar = $('.lab-meter i', lab), parts = $('.b-parts', lab);
    const el = k => $('.b-' + k, lab), liq = el('liq'), metalEl = el('metal'), murk = el('murk'), oilEl = el('oil'), top = el('top'), cake = el('cake'), flash = el('flash'), rod = el('rod');
    const TOP = 96, FLOOR = 364, R = Math.random, NS = 'http://www.w3.org/2000/svg';
    const COL = { grit: ['#6F6146', '#5A4E36', '#857550'], oil: ['#D6A23E', '#C08E33'], floc: ['#5F87A0', '#4C7590'], spl: ['#8CCBC4'], dye: ['#2E7FC0'], pink: ['#D23D72'] };
    let P = [], swirl = 0, slosh = 0, sv = 0, rodT = 0, rodA = 0, metal = 0, metalTo = 0, cakeH = 42, oilH = 0, murkA = 0, flashT = 1, treating = 0, raf = 0, last = 0, on = true, quiet = true, dropped = new Set(), murky = false;
    const add = (type, o) => {
      const c = document.createElementNS(NS, 'circle'), set = COL[type];
      c.setAttribute('fill', set[Math.floor(R() * set.length)]);
      const p = Object.assign({ type, el: c, a: R() * 6.28, d: .15 + R() * .85, y: TOP + 20, vy: 0, vs: 24 + R() * 34, r: 1.5 + R() * 1.6, rest: false, fall: false }, o);
      c.setAttribute('r', p.r.toFixed(1)); parts.append(c); P.push(p); return p;
    };
    const kill = p => { p.el.remove(); p.dead = true; };
    const count = (t, rest) => P.reduce((n, p) => n + (p.type === t && (rest === undefined || p.rest === rest)), 0);
    const tell = t => { if (say.textContent !== t) say.textContent = t; };
    for (let i = 0; i < 34; i++) add('grit', { y: FLOOR, rest: true });

    const lift = (share, power) => P.forEach(p => {
      if (p.fall || p.type === 'spl' || R() > share) return;
      if (p.type === 'oil') { p.rest = false; p.vy = power * (.4 + R() * .9); }
      else { if (p.rest) p.y = FLOOR - cakeH * R(); p.rest = false; p.vy = -power * (.25 + R()); }
    });
    const splash = x => { sv += (x < 120 ? 1 : -1) * 2.2; for (let i = 0; i < 4; i++) add('spl', { fx: x, vx: (R() - .5) * 90, y: TOP - 2, vy: -90 - R() * 110, r: 1.6 + R(), fall: true }); };
    const dropIn = (type, n, o = {}) => { for (let i = 0; i < n; i++) add(type, { fx: 120 + (R() - .5) * 34, y: -10 - i * 9 - R() * 10, vy: 60, fall: true, ...o }); };

    const step = dt => {
      swirl *= Math.exp(-.75 * dt);
      if (rodT > 0) { rodT -= dt; swirl += (9 - swirl) * Math.min(1, 5 * dt); }
      rodA += swirl * dt;
      sv += (-70 * slosh - 3.2 * sv) * dt; slosh += sv * dt;
      metal += (metalTo - metal) * Math.min(1, 1.6 * dt);
      if (flashT < 1) flashT = Math.min(1, flashT + dt / 1.1);
      if (treating > 0) { treating -= dt; if (treating < 1.6 && oilH > 0) P.filter(p => p.type === 'oil' && p.rest).slice(0, 1).forEach(kill); }
      const oilLine = TOP + oilH + 4;
      P.forEach(p => {
        if (p.dead) return;
        if (p.fall) {
          p.vy += 780 * dt; p.y += p.vy * dt; p.x = p.fx += (p.vx || 0) * dt;
          if (p.type === 'spl') { if (p.y > TOP) kill(p); return; }
          if (p.y < TOP) return;
          if (p.type === 'dye') { splash(p.x); metalTo = 1; kill(p); return; }
          if (p.type === 'pink') { splash(p.x); react(); kill(p); return; }
          if (!p.quietIn && R() < .35) splash(p.x);
          p.fall = false; p.vy = 110; p.a = Math.acos(Math.max(-1, Math.min(1, (p.x - 120) / 54))) * (R() < .5 ? 1 : -1); p.d = 1;
        }
        if (p.rest) return;
        const target = p.type === 'oil' ? -46 - p.r * 6 : p.vs * (treating > 0 || p.type === 'floc' ? 2.4 : 1);
        p.vy += (target - p.vy) * Math.min(1, 1.7 * dt) + (R() - .5) * swirl * 46 * dt * 4;
        p.y += p.vy * dt; p.a += swirl * (1.25 - p.d * .5) * dt;
        p.x = 120 + Math.cos(p.a) * p.d * 54;
        if (p.type === 'oil') { if (p.y < oilLine) { p.y = oilLine; if (swirl < 3.5) p.rest = true; } if (p.y > FLOOR - 10) p.y = FLOOR - 10; }
        else { if (p.y < TOP + 7) { p.y = TOP + 7; p.vy = Math.abs(p.vy) * .3; } if (p.y > FLOOR - cakeH + 2 && p.vy > 0) { if (swirl < 4) p.rest = true; p.y = FLOOR - cakeH + 2; } }
      });
      P = P.filter(p => !p.dead);
      const settled = count('grit', true) + count('floc', true), air = count('grit', false);
      const ease = Math.min(1, 3.5 * dt);
      cakeH += (Math.min(74, 8 + settled) - cakeH) * ease;
      oilH += (Math.min(34, count('oil', true) * 1.5) - oilH) * ease;
      murkA += (Math.min(.78, air / 44) - murkA) * ease;
    };

    const draw = () => {
      const t = slosh * 16, dip = Math.min(30, swirl * 3.2), yl = TOP - t, yr = TOP + t, yc = TOP + dip * 2 - 0, f = n => n.toFixed(1);
      const l = f(yl - dip * .3), r = f(yr - dip * .3), body = `M62 ${l}Q120 ${f(yc)} 178 ${r}V366H62z`;
      liq.setAttribute('d', body); metalEl.setAttribute('d', body); murk.setAttribute('d', body);
      top.setAttribute('d', `M62 ${l}Q120 ${f(yc)} 178 ${r}`);
      metalEl.setAttribute('opacity', f(metal * 5) / 10); murk.setAttribute('opacity', murkA.toFixed(2));
      oilEl.setAttribute('d', oilH < .4 ? '' : `M62 ${l}Q120 ${f(yc)} 178 ${r}L178 ${f(+r + oilH)}Q120 ${f(yc + oilH * .9)} 62 ${f(+l + oilH)}z`);
      const c = FLOOR - cakeH;
      cake.setAttribute('d', `M62 ${f(c)}q20 -6 40 -2t40 1 36 -3V366H62z`);
      rod.style.opacity = rodT > 0 ? Math.min(1, rodT * 4) : 0;
      rod.setAttribute('transform', `translate(${f(120 + Math.cos(rodA) * 30)} 0) rotate(${f(Math.cos(rodA) * -4)})`);
      flash.setAttribute('opacity', flashT < 1 ? (.5 * (1 - flashT)).toFixed(2) : 0);
      flash.setAttribute('transform', `translate(${f(120 * (1 - (1 + flashT * 26)))} ${f(100 * (1 - (1 + flashT * 26)))}) scale(${f(1 + flashT * 26)})`);
      P.forEach(p => {
        const hide = p.rest;
        if (p.hid !== hide) { p.el.style.display = hide ? 'none' : ''; p.hid = hide; }
        if (hide) return;
        p.el.setAttribute('cx', f(p.x ?? 120)); p.el.setAttribute('cy', f(p.y));
        if (!p.fall) p.el.setAttribute('opacity', (.6 + .4 * Math.sin(p.a)).toFixed(2));
      });
      const clarity = Math.max(.06, 1 - murkA * 1.05 - metal * .42 - oilH / 34 * .3);
      bar.style.transform = `scaleX(${clarity.toFixed(3)})`;
      if (murky !== clarity < .72) { murky = !murky; hero.classList.toggle('murky', murky); }
    };

    const idle = () => swirl < .05 && Math.abs(slosh) + Math.abs(sv) < .01 && rodT <= 0 && treating <= 0 && flashT >= 1 && Math.abs(metal - metalTo) < .01 && P.every(p => p.rest) && Math.abs(cakeH - Math.min(74, 8 + count('grit', true) + count('floc', true))) < .4 && murkA < .01;
    const finish = () => {
      if (quiet) return; quiet = true;
      if (lab.dataset.treated) {
        delete lab.dataset.treated;
        let extra = P.length - 34; P.filter(p => p.rest && p.type !== 'oil').forEach(p => { if (extra-- > 0) kill(p); }); P = P.filter(p => !p.dead);
        tell('Endpoint: clear liquid on top, solids out as cake.');
      } else if (metalTo) tell(count('oil') ? 'Oil still floating, metals still dissolved. Treat it.' : 'The grit settled. The metals are still dissolved. Treat it.');
      else if (count('oil')) tell('The grit sank and the oil floated back up. Treat it.');
      else tell('Settled: clear on top, cake at the bottom. Stir it again?');
    };
    const loop = now => {
      raf = 0;
      const dt = Math.min(.033, (now - last) / 1000 || .016); last = now;
      step(dt); draw();
      if (idle()) finish(); else if (on) raf = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (reduce) { for (let i = 0; i < 1500; i++) { step(.033); if (idle()) break; } draw(); finish(); return; }
      if (!raf && on) { last = performance.now(); raf = requestAnimationFrame(loop); }
    };
    function react() {
      flashT = 0; treating = 3; swirl = Math.max(swirl, 3); lab.dataset.treated = 1;
      if (metalTo) { metalTo = 0; for (let i = 0; i < 16; i++) add('floc', { y: TOP + 24 + R() * 190, r: 2.4 + R() * 1.8, vs: 34 + R() * 26 }); }
      tell('Treated: it clumps, drops and clears.');
    }
    const stir = () => { quiet = false; rodT = 1.7; lift(1, 430); tell(count('oil') || metalTo ? 'Stirred: everything at once.' : 'Stirred: cloudy. Now watch it settle.'); wake(); };
    glass.addEventListener('click', stir);
    glass.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch' || reduce) return;
      const dx = Math.max(-30, Math.min(30, e.movementX || 0));
      sv += dx * .035; swirl = Math.min(Math.max(swirl, 3.2), swirl + Math.abs(dx) * .03);
      if (Math.abs(dx) > 2 && rodT <= 0) lift(.02, 150);
      quiet = quiet && Math.abs(dx) <= 2; wake();
    }, { passive: true });
    $$('[data-drop]', lab).forEach(b => b.addEventListener('click', () => {
      const t = b.dataset.drop; quiet = false; dropped.add(t);
      if (t === 'solids') { if (count('grit') < 70) dropIn('grit', 14); else lift(.5, 200); tell('Grit in. It clouds the water, then sinks.'); }
      if (t === 'oil') { if (count('oil') < 24) dropIn('oil', 8, { r: 3 + R() * 2 }); else lift(.4, 160); tell('Oil in. It floats back to the top.'); }
      if (t === 'metals') { dropIn('dye', 1, { r: 6, fx: 120 }); tell('Metals in. They dissolve, so they will not settle.'); }
      wake();
    }));
    $('.lab-treat', lab).addEventListener('click', () => { quiet = false; dropIn('pink', 1, { r: 6, fx: 120 }); wake(); });
    $('.lab-go', lab).addEventListener('click', () => { if (loadJar && dropped.size) loadJar([...dropped]); });
    new IntersectionObserver(es => { on = es[0].isIntersecting; if (on && !quiet) wake(); }).observe(lab);
    draw();
    if (!reduce) { const hello = () => setTimeout(() => { if (quiet) stir(); }, 500); if (document.readyState === 'complete') hello(); else addEventListener('load', hello); }
  }

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const I = {
      drop: '<path d="M12 3s6.5 7 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 10 12 3 12 3z"/>',
      stir: '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4"/>',
      jar: '<path d="M7 3h10M8 3v15a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3V3M8 11h8"/>',
      check: '<path d="m5 12 5 5 9-10"/>',
      plate: '<path d="M3 6h18v12H3zM7 11h10M7 14h6"/>',
      phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
      mail: '<path d="M3 6h18v12H3z"/><path d="m3 7 9 6 9-6"/>',
      pump: '<circle cx="12" cy="12" r="8"/><path d="M12 12V6M12 12l5 3M12 12l-5 3"/>',
      pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>'
    };
    const C = { water: '#2C9E98', pink: '#D23D72', grit: '#8E7F5E', oil: '#D6A23E', metal: '#2E7FC0', steel: '#8C989C', ink: '#13353A' };
    const CYCLE = [['Clear answers for cloudy problems', 'drop', C.water], ['Millbrook, Ohio', 'pin', C.pink], ['Sleeves up, boots on', 'jar', C.grit], ['Hydrapress & Fenwick parts', 'plate', C.steel], ['What\'s in your liquid?', 'jar', C.metal]];
    const set = (sel, tag, icon, col) => $$(sel).forEach(e => { const t = typeof tag === 'function' ? tag(e) : tag; if (!t) return; e.dataset.tag = t; e.dataset.tagIcon = icon; e.dataset.tagCol = col; });
    set('.lab-glass', 'Stir me', 'stir', C.grit);
    set('[data-drop=solids]', 'Sinks', 'drop', C.grit); set('[data-drop=oil]', 'Floats', 'drop', C.oil); set('[data-drop=metals]', 'Dissolves', 'drop', C.metal);
    set('.lab-treat', 'Add the treatment', 'drop', C.pink);
    set('.lab-go, .try[href*="has="], .hero .btn[href="#liquid"]', 'To the jar test', 'jar', C.water);
    set('.run', 'Watch it settle', 'jar', C.water); set('.send', 'Marcus gets the list', 'mail', C.pink);
    set('.sample', 'Your sample', 'jar', C.water);
    set('.fourway', 'The four-way test', 'stir', C.pink);
    set('[data-brand]', b => 'Stamp ' + b.dataset.brand, 'plate', C.steel); set('[data-eq]', b => 'Stamp ' + b.dataset.eq.toLowerCase(), 'plate', C.steel);
    set('.plate', 'Parts & service: yes', 'check', C.water);
    set('.pump-art', 'Adaro', 'pump', C.grit);
    set('a[href^="tel"]', a => a.closest('.facts') ? 'Call Marcus' : 'Call the office', 'phone', C.pink);
    set('a[href^="mailto"]', a => a.href.includes('darrell') ? 'Email Marcus' : 'Email the office', 'mail', C.pink);
    const chk = () => $$('.chk').forEach(l => { const i = $('input', l), x = INGREDIENTS.find(g => g.id === i.value); l.dataset.tag = i.checked ? 'Take it out' : 'Add it to the jar'; l.dataset.tagIcon = i.checked ? 'stir' : 'drop'; l.dataset.tagCol = { solids: C.grit, slurry: C.grit, oil: C.oil, metals: C.metal }[x.id] || C.water; });
    chk();
    const tag = document.createElement('div'); tag.className = 'ctag'; tag.setAttribute('aria-hidden', 'true');
    tag.innerHTML = '<span class="ctag-pill"><i class="ctag-pad"></i><span class="ctag-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"></svg></span><span class="ctag-txt"></span></span>';
    document.body.append(tag);
    const pill = tag.firstChild, ico = $('svg', pill), txt = $('.ctag-txt', pill);
    let shown = '', k = 0, ctx = null, mx = 0, my = 0, x = 0, y = 0, seen = false, raf = 0;
    const show = (t, icon, col) => {
      pill.style.setProperty('--tb', col || C.water);
      if (t === shown) return;
      shown = t; txt.textContent = t; ico.innerHTML = I[icon] || I.drop;
      if (!reduce) { pill.classList.remove('pop'); void pill.offsetWidth; pill.classList.add('pop'); }
    };
    show(...CYCLE[0]);
    setInterval(() => { if (!ctx && tag.classList.contains('on') && !reduce) { k = (k + 1) % CYCLE.length; show(...CYCLE[k]); } }, 2400);
    const tick = () => {
      raf = 0;
      const px = x; x += (mx - x) * .22; y += (my - y) * .22;
      if (reduce || Math.abs(mx - x) + Math.abs(my - y) < .3) { x = mx; y = my; }
      const tilt = reduce ? 0 : Math.max(-8, Math.min(8, (x - px) * .8)), w = pill.offsetWidth;
      tag.style.transform = `translate3d(${x + 18 + w > innerWidth ? x - w - 14 : x + 18}px,${y + 22}px,0) rotate(${tilt}deg)`;
      if (x !== mx || y !== my) raf = requestAnimationFrame(tick);
    };
    const pick = (t, force) => {
      const e = t && t.closest ? t.closest('[data-tag]') : null;
      if (e !== ctx || force) { ctx = e; if (e) show(e.dataset.tag, e.dataset.tagIcon, e.dataset.tagCol); else show(...CYCLE[k]); }
    };
    document.addEventListener('change', () => { chk(); if (seen) pick(document.elementFromPoint(mx, my), true); });
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX; my = e.clientY;
      if (!seen) { seen = true; x = mx; y = my; }
      const t = e.target.closest ? e.target : null;
      tag.classList.toggle('on', !(t && t.closest('input:not([type=checkbox]),textarea,select,#drawer')));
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
      em.closest('.field').classList.toggle('bad', either); em.setAttribute('aria-invalid', either); if (either && !first) first = em;
      if (first) { first.focus(); return; }
      box.classList.add('sent'); $('.done', box).focus();
    });
  });
}
