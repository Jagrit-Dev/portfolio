
const TYPES = { res: 'Residential', com: 'Commercial', mun: 'State & municipal', sur: 'Land surveying' };

const TOWNS = {
  Tilden: [330, 160], Wexley: [450, 128], Marlow: [252, 92], Selby: [262, 30],
  Harlan: [214, 184], Corby: [372, 252], Colby: [404, 360], 'West Linden': [58, 232],
};

const PROJECTS = [
  { id: 'wexley-parcel', type: 'sur', town: 'Wexley', title: 'One parcel, start to finish',
    fact: '54.5 acres → 15 lots + 2 open spaces',
    text: 'Property survey of two parcels totalling 54.5 acres, then the subdivision plan, the construction stakeout, the road as-built, utility easements and improvement location surveys for the new houses.',
    services: ['Property survey', 'Subdivision plan', 'Construction stakeout', 'Road as-built (record drawing)', 'Utility easement plans', 'Improvement location surveys'],
    approvals: 'Inland Wetlands Commission; Planning & Zoning Commission', link: 'index.html#parcel' },
  { id: 'wexley-road', type: 'res', town: 'Wexley', title: 'Subdivision road and 14 lots',
    fact: '1,600 ft road · 14 lots',
    text: 'A new 1,600-foot subdivision road and 14 building lots, laid out to avoid the inland wetlands and steep slopes and to leave a wildlife corridor through the middle of the subdivision.',
    services: ['Boundary and topographic survey', 'Road design and lot layout', 'Soil investigation for septic systems', 'Lot corner and road monumentation'],
    approvals: 'Local approvals and permits' },
  { id: 'corby-septic', type: 'res', town: 'Corby', title: 'Residential septic system design',
    fact: 'Designing septic systems since the 1960s',
    text: 'Septic systems for new houses and for repairs, using leaching products approved by the State Department of Public Health, with the house placed on the lot for the best views.',
    services: ['Deep test pits and percolation tests', 'Septic design to the State Public Health Code', 'House location on the lot'],
    approvals: 'Septic design to the State Public Health Code' },
  { id: 'tilden-lots', type: 'res', town: 'Tilden', title: 'Three lots on 20.7 acres',
    fact: '20.7 acres · no new public road',
    text: 'Three new building lots designed with no public infrastructure or roadway improvements, which gave the developer the best return without maximising the number of lots.',
    services: ['Boundary survey', 'Location of field-delineated wetlands', 'Presentation to local land use commissions'],
    approvals: 'Local land use commissions' },
  { id: 'harlan-mixed', type: 'res', town: 'Harlan', title: 'Apartments and industrial sites',
    fact: '648 units · 5 industrial sites',
    text: 'Surveying and engineering to win local, state and federal approvals and permits for 648 apartment units and five industrial sites.',
    services: ['Stormwater quality and quantity design', 'Local, state and federal permitting'],
    approvals: 'Local, state and federal' },
  { id: 'marlow-mixed', type: 'res', town: 'Marlow', title: 'Mixed-use residential development',
    fact: 'Since 1991 · 180 lots + 250 units',
    text: 'What began as a small residential subdivision has grown into 180 building lots and a 250-unit apartment complex, with the firm involved from preliminary site planning to construction administration.',
    services: ['Boundary and topographic survey', 'Stormwater design', 'Erosion and sediment control plan', 'Construction layout', 'Individual building lot permitting'],
    approvals: 'Inland Wetlands; Planning & Zoning; state and federal permits' },
  { id: 'selby-elderly', type: 'res', town: 'Selby', title: 'Elderly housing redevelopment',
    fact: '19,500 sq ft building · 52 units rehabilitated',
    text: 'Construction plans for a grant-funded elderly housing development: a new 19,500 sq ft apartment building, 52 existing units rehabilitated, with new parking, septic systems and storm drainage.',
    services: ['Soil investigation', 'Septic design and permitting (State DEP)', 'Stormwater general permit application', 'Presentation to local land use commissions'],
    approvals: 'State DEP; local land use commissions' },
  { id: 'harlan-permeable', type: 'com', town: 'Harlan', title: "Hollis Corner Store",
    fact: "Harlan's first permeable parking lot",
    text: 'A new retail building on a one-acre parcel. Instead of a stormwater basin taking up developable land, the parking lot was built with a permeable surface that cleans the runoff in the gravel below: the first of its kind in Harlan.',
    services: ['Site design and permitting', 'Low-impact development stormwater design'],
    approvals: 'State and municipal stormwater requirements' },
  { id: 'star-hill', type: 'com', town: 'Tilden', title: 'North Field Athletic Center',
    fact: '105,000 sq ft dome · 30,000 sq ft building',
    text: 'Site design for a 105,000 sq ft air-supported dome over turf fields and a 30,000 sq ft fitness and aquatic center, coordinating architects, soil scientists and traffic engineers.',
    services: ['Site layout and detailed site plan', 'Traffic and parking design', 'Storm drainage design', 'Construction layout and drainage inspections', 'Improvement location survey'],
    approvals: 'Tilden Design Review Board; Inland Wetlands; Planning & Zoning; State Traffic Commission' },
  { id: 'marlow-community', type: 'com', town: 'Marlow', title: 'Community athletic center',
    fact: 'Wetlands on site preserved',
    text: 'A new community athletic center designed around the people who use it, the community atmosphere and the inland wetlands on the property, from early planning through construction.',
    services: ['Stormwater design', 'Soil investigation for groundwater recharge', 'Presentations to commissions'],
    approvals: 'Inland Wetlands; Planning & Zoning' },
  { id: 'rockville-bank', type: 'com', town: 'Colby', title: 'Harbor Bank branch',
    fact: 'Drive-thru branch inside an existing plaza',
    text: 'One of numerous Harbor Bank branch buildings: a full-service branch with drive-thru and ATM fitted into an existing shopping plaza.',
    services: ['Stormwater design', 'Presentation to local land use commissions'],
    approvals: 'Local and state approvals' },
  { id: 'stop-shop', type: 'com', town: 'Harlan', title: 'Millrace Plaza',
    fact: '226,000 sq ft · since 1998',
    text: 'Over 226,000 sq ft of retail space, on the books since 1998 together with the adjoining plaza to the east.',
    services: ['Stormwater management design', 'Construction stakeout', 'As-built survey'],
    approvals: 'Local land use commissions; State Traffic Commission' },
  { id: 'bright-wash', type: 'com', town: 'West Linden', title: 'Bright Car Wash',
    fact: '8 towns · traffic flow and stacking',
    text: 'Full-service car washes designed for traffic flow and stacking under local and state rules, in East Linden, Linden, Porter, South Wells, Tilden, Harlan, West Linden and Weatherby.',
    services: ['Site and traffic design', 'Stormwater management design', 'Construction administration'],
    approvals: 'Local and state approvals' },
  { id: 'route-83', type: 'mun', town: 'Harlan', title: 'Mill Road (Route 7)',
    fact: 'Realigned for a four-way signal',
    text: 'Realignment and widening of Route 7 to create a four-way signalized intersection serving a major retail plaza to the north and new retail to the south, with better sight distances.',
    services: ['Road realignment and widening', 'Intersection design'],
    approvals: 'Municipal agencies; State Traffic Commission; State DOT' },
  { id: 'corby-schools', type: 'mun', town: 'Corby', title: 'Corby high and middle schools',
    fact: 'Site work for additions and renovations',
    text: 'Site improvements for the additions and renovations at both schools.',
    services: ['Exit sight lines', 'Stormwater management design', 'Track and field apparatus design', 'Construction administration and stakeout'],
    approvals: '' },
  { id: 'willow-glen', type: 'mun', town: 'Corby', title: 'Larch Glen',
    fact: '11 of 20 leaching systems had failed',
    text: 'Repair designs for an affordable-housing subdivision where 11 of 20 houses built in the mid-1990s had failed leaching systems within four years.',
    services: ['Soil investigation', 'Septic repair design'],
    approvals: '' },
];

const GUIDE = [
  { id: 'fence', q: 'Putting up a fence', name: 'Property Survey', service: 'Property survey',
    plain: 'Finds and marks where your boundary really is, and shows anything already over the line, before the posts go in.',
    def: 'A survey which depicts or notes the position of boundaries with respect to … lines of occupation, including as a minimum: fences, walls, hedges and yards … all apparent boundary encroachments.' },
  { id: 'addition', q: 'Building an addition', name: 'Zoning Location Survey', service: 'Zoning location survey',
    plain: 'Shows where the addition will sit against your town\'s setback rules, so the zoning office can confirm it complies.',
    def: 'A survey which depicts or notes the position of existing or proposed improvements with respect to applicable municipal setback requirements.' },
  { id: 'built', q: 'Just finished building', name: 'Improvement Location Survey', service: 'Improvement location survey',
    plain: 'Most towns need this once a new house, building or addition is finished, to confirm it meets the zoning rules.',
    def: 'A survey which depicts or notes the position, horizontally and, where required, vertically, between particular existing or proposed improvements with respect to the applicable municipal or statutory requirements.' },
  { id: 'flood', q: 'Flood insurance', name: 'Flood Certification Survey', service: 'Flood certification survey',
    plain: 'Measures your building\'s elevation. It can support an amendment to the Flood Insurance Rate Map for your property.',
    def: 'Ridgeline Survey also conducts surveys to provide amendments of Flood Insurance Rate Maps for individual properties.' },
  { id: 'utility', q: 'New utility line', name: 'Easement Map', service: 'Easement map',
    plain: 'Utility companies need an easement plan and a recorded deed before running new service lines over private or public land.',
    def: 'A map of a type of survey which depicts and notes the position of an existing or proposed easement with respect to boundary monumentation found or set …' },
  { id: 'septic', q: 'New septic system', name: 'Soil testing and septic design', service: 'Septic design',
    plain: 'Engineering rather than a survey: deep test pits and percolation tests first, then a design to the State Public Health Code.',
    def: 'Soil testing consisting of deep test pits, percolation tests and permeability tube samples as needed for septic system feasibility and design.' },
];

if (typeof module !== 'undefined') module.exports = { TYPES, TOWNS, PROJECTS, GUIDE };

if (typeof document !== 'undefined') {
  document.documentElement.classList.add('js');
  const addFonts = () => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = document.documentElement.dataset.fonts; document.head.append(l); };
  if (document.readyState === 'complete') addFonts(); else addEventListener('load', addFonts);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const btn = document.querySelector('.menu-btn'), drawer = document.getElementById('drawer');
  if (btn && drawer) {
    const set = open => { btn.setAttribute('aria-expanded', open); drawer.classList.toggle('open', open); drawer.inert = !open; };
    set(false);
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    drawer.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); } });
  }

  const parcel = document.querySelector('[data-parcel]');
  if (parcel) {
    const buttons = [...parcel.querySelectorAll('.steps button')];
    const notes = [...parcel.querySelectorAll('.pstep')];
    const plat = parcel.querySelector('.plat svg');
    const wide = matchMedia('(min-width: 1000px)');
    let current = 0;
    const show = n => {
      if (n === current) return;
      current = n;
      plat.dataset.step = n;
      buttons.forEach((b, i) => b.setAttribute('aria-current', i + 1 === n ? 'step' : 'false'));
      notes.forEach((a, i) => a.classList.toggle('on', i + 1 === n));
      if (!wide.matches) { const strip = parcel.querySelector('.steps'), b = buttons[n - 1].parentNode; strip.scrollTo({ left: b.offsetLeft - 24, behavior: reduce ? 'auto' : 'smooth' }); }
      parcel.querySelector('.count').textContent = `Step ${String(n).padStart(2, '0')} of 06`;
    };
    show(1);
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { plat.classList.add('drawn'); o.disconnect(); } }, { threshold: 0.35 }).observe(plat);
    const io = new IntersectionObserver(entries => {
      if (!wide.matches) return;
      entries.forEach(e => { if (e.isIntersecting) show(+e.target.dataset.step); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    notes.forEach(a => io.observe(a));
    buttons.forEach((b, i) => b.addEventListener('click', () => {
      if (wide.matches) notes[i].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      show(i + 1);
    }));
    parcel.querySelector('.steps').addEventListener('keydown', e => {
      const i = buttons.indexOf(document.activeElement); if (i < 0) return;
      const j = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? Math.min(i + 1, 5) : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? Math.max(i - 1, 0) : -1;
      if (j >= 0) { e.preventDefault(); buttons[j].focus(); buttons[j].click(); }
    });
  }

  document.querySelectorAll('[data-guide]').forEach(box => {
    const chips = [...box.querySelectorAll('[data-q]')], out = box.querySelector('.answer');
    const pick = id => {
      const g = GUIDE.find(x => x.id === id);
      chips.forEach(c => c.setAttribute('aria-pressed', c.dataset.q === id));
      out.innerHTML = `<p class="cond kicker">You probably need</p><h3>${g.name}</h3><p>${g.plain}</p>
        <blockquote><p>${g.def}</p><footer class="cond">${g.id === 'septic' || g.id === 'flood' ? 'From the Ridgeline Survey services list' : 'State Standards for Surveys and Maps'}</footer></blockquote>
        <p class="confirm">We'll confirm the right survey on a short call. <a href="#request" data-service="${g.service}">Ask about a ${g.service.toLowerCase()}</a></p>`;
    };
    chips.forEach(c => c.addEventListener('click', () => pick(c.dataset.q)));
    pick(box.dataset.guide || 'addition');
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-service]'); if (!a) return;
    const sel = document.getElementById('f-service'); if (!sel) return;
    [...sel.options].forEach(o => { if (o.value === a.dataset.service) o.selected = true; });
  });

  const work = document.querySelector('[data-work]');
  if (work) {
    const cards = [...work.querySelectorAll('.pcard')], towns = [...work.querySelectorAll('button.pin')];
    const types = [...work.querySelectorAll('[data-type]')], status = work.querySelector('.status');
    let type = 'all', town = null;
    const apply = () => {
      let n = 0;
      cards.forEach(c => { const on = (type === 'all' || c.dataset.t === type) && (!town || c.dataset.town === town); c.hidden = !on; if (on) n++; });
      types.forEach(b => b.setAttribute('aria-pressed', b.dataset.type === type));
      towns.forEach(b => {
        const count = cards.filter(c => c.dataset.town === b.dataset.town && (type === 'all' || c.dataset.t === type)).length;
        b.classList.toggle('empty', !count); b.setAttribute('aria-pressed', b.dataset.town === town);
        const k = b.querySelector('.k'); if (k) k.textContent = count;
      });
      work.querySelector('.clear').hidden = type === 'all' && !town;
      status.textContent = `${n} project${n === 1 ? '' : 's'}${type !== 'all' ? ' · ' + TYPES[type] : ''}${town ? ' · ' + town : ''}`;
    };
    types.forEach(b => b.addEventListener('click', () => { type = b.dataset.type; apply(); }));
    towns.forEach(b => b.addEventListener('click', () => { town = town === b.dataset.town ? null : b.dataset.town; apply(); }));
    work.querySelector('.clear').addEventListener('click', () => { type = 'all'; town = null; apply(); });
    const h = location.hash.slice(1); const hit = cards.find(c => c.id === h);
    apply();
    if (hit) hit.scrollIntoView();
  }

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const I = {
      flag: '<path d="M6 21V4M6 4h11l-3 4 3 4H6"/>',
      level: '<path d="M4 20l5-14 5 14M6.5 13h5M16 20V8h4"/>',
      contour: '<path d="M3 16c3-4 6 1 9-3s6 0 9-4M3 20c3-3 6 1 9-2s6 0 9-3"/>',
      pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
      plan: '<path d="M4 5l6-2 4 2 6-2v16l-6 2-4-2-6 2z"/><path d="M10 3v16M14 5v16"/>',
      stamp: '<circle cx="12" cy="10" r="6"/><path d="M8 20h8M9 16l-1 4M15 16l1 4"/>',
      phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
      mail: '<path d="M3 6h18v12H3z"/><path d="m3 7 9 6 9-6"/>',
      ask: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17.5v.01"/>'
    };
    const CYCLE = [['Since 1964', 'flag'], ['Tilden', 'pin'], ['Surveyors & engineers', 'level'], ['Boundary · topo · septic', 'contour'], ['Through the boards', 'stamp']];
    const set = (els, tag, icon) => els.forEach(el => { el.dataset.tag = typeof tag === 'function' ? tag(el) : tag; el.dataset.tagIcon = icon; });
    set($$('a[href^="tel"]'), 'Call the office', 'phone');
    set($$('a[href^="mailto"]'), 'Email the office', 'mail');
    set($$('.bm'), '1 Survey Road', 'pin');
    set($$('.steps button'), b => 'Step ' + b.querySelector('span').textContent, 'flag');
    set($$('.plat'), 'Illustrative plan · 54.5 acres', 'plan');
    set($$('.bench > div'), 'Benchmark', 'level');
    set($$('.chain li'), li => li.querySelector('b').textContent, 'stamp');
    set($$('[data-q]'), 'Which survey?', 'ask');
    set($$('.pcard'), c => c.dataset.town + ', State', 'pin');
    set($$('button.pin'), b => b.dataset.town === 'Tilden' ? 'The office' : 'Projects in ' + b.dataset.town, 'pin');
    set($$('[data-type]'), b => 'Show ' + b.firstChild.textContent.trim().toLowerCase(), 'contour');
    const tag = document.createElement('div'); tag.className = 'ctag'; tag.setAttribute('aria-hidden', 'true');
    tag.innerHTML = '<span class="ctag-pill"><span class="ctag-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></svg></span><span class="ctag-txt"></span><i class="ctag-ping"></i></span>';
    document.body.append(tag);
    const pill = tag.firstChild, ico = $('svg', pill), txt = $('.ctag-txt', pill);
    let shown = '', k = 0, ctx = null, mx = 0, my = 0, x = 0, y = 0, seen = false, raf = 0;
    const show = (t, icon) => {
      if (t === shown) return;
      shown = t; txt.textContent = t; ico.innerHTML = I[icon] || I.flag;
      if (!reduce) { pill.classList.remove('pop'); void pill.offsetWidth; pill.classList.add('pop'); }
    };
    show(...CYCLE[0]);
    setInterval(() => { if (!ctx && tag.classList.contains('on') && !reduce) { k = (k + 1) % CYCLE.length; show(...CYCLE[k]); } }, 2400);
    const tick = () => {
      raf = 0;
      const px = x; x += (mx - x) * 0.22; y += (my - y) * 0.22;
      if (reduce || Math.abs(mx - x) + Math.abs(my - y) < 0.3) { x = mx; y = my; }
      const tilt = reduce ? 0 : Math.max(-8, Math.min(8, (x - px) * .8));
      tag.style.transform = `translate3d(${x + 16}px,${y + 24}px,0) rotate(${tilt}deg)`;
      if (x !== mx || y !== my) raf = requestAnimationFrame(tick);
    };
    const pick = t => { const el = t && t.closest ? t.closest('[data-tag]') : null; if (el !== ctx) { ctx = el; if (el) show(el.dataset.tag, el.dataset.tagIcon); else show(...CYCLE[k]); } };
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

  document.querySelectorAll('[data-demo-form]').forEach(box => {
    const form = box.querySelector('form');
    form.addEventListener('submit', e => {
      e.preventDefault();
      let first = null;
      form.querySelectorAll('[required]').forEach(input => {
        const bad = !input.value.trim() || (input.type === 'email' && !/^\S+@\S+\.\S+$/.test(input.value));
        input.closest('.field').classList.toggle('bad', bad); input.setAttribute('aria-invalid', bad);
        if (bad && !first) first = input;
      });
      if (first) { first.focus(); return; }
      box.classList.add('sent'); box.querySelector('.done').focus();
    });
  });
}
