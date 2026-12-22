
const FEES = {
  hourly: { tab: 'Hourly', h: 'Hourly, with a retainer', p: 'Family cases are typically billed at an hourly rate, with a retainer paid up front.' },
  fixed: { tab: 'Fixed fee', h: 'A fixed fee', p: 'Representing buyers and sellers in a real estate transaction is for a fixed fee.' },
  contingency: { tab: 'Contingency', h: 'Contingency', p: 'Typically paid on a contingency basis: the firm only gets paid for its services when the client receives a settlement or award.' },
  consult: { tab: 'At your first consult', h: 'Explained at your first consult', p: 'Fees and costs are explained in detail at the initial consult.' },
};

const PEOPLE = {
  claire: { name: 'Claire Hale', short: 'Claire Hale', email: 'claire@halemoreau.example' },
};

const STAFF = [
  { name: 'Rosa Lind', role: 'Paralegal', area: 'Real estate', email: 'rosa@halemoreau.example' },
  { name: 'Tess Arden', role: 'Office', area: 'Family law', email: 'tess@halemoreau.example' },
  { name: 'Edith Crane', role: 'Accounts', area: 'Accounts payable and receivable', email: 'edith@halemoreau.example' },
];

const MATTERS = [
  { id: 'divorce', tab: 'Divorce & custody', title: 'Divorce, custody and support', say: "We're splitting up, and the kids' hearing is on Friday.", attorney: 'claire',
    why: 'She represents clients in all areas of domestic relations law, in the two local judicial districts.', helper: 'Tess Arden', fee: 'hourly',
    words: ["divorc\w*", "splitting up", "split up", "separat\w+", "custody", "child support", "alimony", "visitation", "(?:my|our|the) (?:kids?|children|son|daughter)", "my (?:ex|husband|wife|spouse)(?:'s)?", "marriage", "leaving (?:me|him|her)"] },
  { id: 'mediation', tab: 'Divorce mediation', title: 'Divorce mediation', say: "We both want out. We'd rather not fight about it.", attorney: 'claire',
    why: 'A Certified Divorce Mediator who especially enjoys working with people to mediate their differences.', helper: 'Tess Arden', fee: 'hourly',
    words: ["mediat\w+", "we both want(?: out)?", "both agree", "(?:rather )?not fight", "without (?:a )?fight(?:ing)?", "amicabl\w+", "stay(?:ing)? out of court", "work it out"] },
  { id: 'prenup', tab: 'Prenups', title: 'Prenuptial and cohabitation agreements', say: "We're getting married, and I already own the house.", attorney: 'claire',
    why: 'She helps clients with pre-nuptial agreements and cohabitation agreements.', helper: 'Tess Arden', fee: 'hourly',
    words: ["pre-?nup\w*", "getting married", "get married", "engaged", "wedding", "cohabit\w*", "moving in together", "living together"] },
  { id: 'real-estate', tab: 'Real estate', title: 'Buying or selling property', say: 'We found a house. What happens at the closing?', attorney: 'claire',
    why: 'Real estate is one of the areas the firm has long experience in.', helper: 'Rosa Lind', fee: 'fixed',
    words: ["(?:buy\w*|sell\w*|sold|found|bought)(?: (?:a|the|my|our))? (?:house|home|condo|property|building|land|place)", "house", "home", "condo", "closing", "mortgage", "realtor", "real estate", "property", "deed", "commercial (?:space|building)"] },
  { id: 'wills', tab: 'Wills', title: 'Wills', say: "We just had a baby, and we don't have a will.", attorney: 'claire',
    why: 'Wills are one of the areas the firm has long experience in.', fee: 'consult',
    words: ["(?:a|the|my|her|his|their|no|write a|make a) will(?= |[.,!?]|$)(?! (?:not|be|have|go|do|get|take|never|come|make))", "wills", "estates?(?! agent)", "inherit\w*", "had a baby"] },
  { id: 'injury', tab: 'Personal injury', title: 'Personal injury', say: 'Somebody ran the light and hit my car.', attorney: 'claire',
    why: 'Personal injury is one of the areas the firm has long experience in.', fee: 'contingency',
    words: ["accidents?", "ran (?:the|a) (?:red )?light", "(?:hit|rear.?ended) (?:my|our) (?:car|truck|van|bike)", "(?:car|truck|driver|bus) (?:that )?(?:hit|ran into) (?:me|us)", "rear.?ended", "crash\w*", "injur\w+", "got hurt", "slipped(?: and fell)?", "fell", "whiplash", "insurance company"] },
];

const DATES = "(?:by |on |next |this )?(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|tonight)|(?:by|on) the \\d{1,2}(?:st|nd|rd|th)?|court date|deadline|hearing|\\d+ days?|next (?:week|month)|this week|end of the month";

const read = text => {
  const t = text.toLowerCase().replace(/[’‘]/g, "'"), hits = [];
  MATTERS.forEach(m => m.words.forEach(w => { for (const x of t.matchAll(new RegExp(`(?<![\\w'])(?:${w})(?![\\w])`, 'g'))) hits.push({ id: m.id, a: x.index, b: x.index + x[0].length }); }));
  hits.sort((x, y) => (y.b - y.a) - (x.b - x.a));
  const kept = [];
  hits.forEach(h => { if (!kept.some(k => h.a < k.b && k.a < h.b)) kept.push(h); });
  const score = {};
  kept.forEach(h => { score[h.id] = (score[h.id] || 0) + 1 + (h.b - h.a) / 40; });
  const order = Object.keys(score).sort((x, y) => score[y] - score[x]);
  if (order[0] === 'real-estate' && order[1] && !/closing|buy|sell|sold|mortgage|realtor/.test(t)) order.push(order.shift());
  if (order.includes('mediation') && order.includes('divorce')) { order.splice(order.indexOf('mediation'), 1); order.unshift('mediation'); }
  const dates = [...t.matchAll(new RegExp(`(?<!\\w)(?:${DATES})(?!\\w)`, 'g'))].map(x => ({ date: true, a: x.index, b: x.index + x[0].length }));
  const marks = [...dates, ...kept.filter(k => !dates.some(d => k.a < d.b && d.a < k.b))].sort((x, y) => x.a - y.a);
  return { id: order[0] || null, also: order[1] || null, marks, dated: dates.length > 0,
    danger: /\b(?:hits|beats?|hitting|beating|hurting|threaten\w*) me\b|\b(?:he|she|husband|wife|ex|partner|boyfriend|girlfriend) (?:has |just )?(?:hit|beat|hurt|choked) me\b|\babus(?:e|es|ed|ive)\b|afraid of (?:him|her|them)|scared of (?:him|her|them)/.test(t) };
};

const ROUTES = {
  linden: { label: 'From Linden', steps: [
    ['hwy-west', 'Take Highway 9 East to Exit 12: Alder Falls, Miller Road.'],
    ['ramp-e', 'Veer left on the exit ramp.'],
    ['office', 'At the stop sign on Station Road, go straight across into our parking lot.'],
  ] },
  fairmont: { label: 'From Fairmont', steps: [
    ['hwy-west', 'Take Highway 4 South to Highway 14, then Highway 9 East to Exit 12: Alder Falls, Miller Road.'],
    ['ramp-e', 'Veer left on the exit ramp.'],
    ['office', 'At the stop sign on Station Road, go straight across into our parking lot.'],
  ] },
  kingsport: { label: 'From Kingsport', steps: [
    ['hwy-east', 'Take the Coast Highway West to Highway 9, then Highway 9 West to Exit 12: Alder Falls, Miller Road.'],
    ['ramp-w', 'At the end of the ramp, turn right.'],
    ['miller', 'At the first stop sign, turn right onto Miller Road.'],
    ['front', 'At the next stop sign, turn right onto Station Road.'],
    ['office', 'We are about a quarter mile down, on the left.'],
  ] },
  marlow: { label: 'From Marlow', steps: [
    ['west', 'Take Marlow Road south. Between the bakery and the pharmacy, stay straight onto Orchard Street for 2 miles.'],
    ['rt30', 'After the Alder Falls police station, turn right onto Linden Turnpike (Rt. 30).'],
    ['miller-n miller', 'Take the first left onto Miller Road, for 0.4 miles.'],
    ['front', 'Take the second right onto Station Road.'],
    ['office', 'We are about a quarter mile down, on the left.'],
  ] },
};

if (typeof module !== 'undefined') module.exports = { FEES, PEOPLE, STAFF, MATTERS, ROUTES, read };

if (typeof document !== 'undefined') {
  document.documentElement.classList.add('js');
  const addFonts = () => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = document.documentElement.dataset.fonts; document.head.append(l); };
  if (document.readyState === 'complete') addFonts(); else addEventListener('load', addFonts);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = t => t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const matter = id => MATTERS.find(m => m.id === id);
  const go = el => el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });

  const btn = $('.menu-btn'), drawer = $('#drawer');
  if (btn && drawer) {
    const set = open => { btn.setAttribute('aria-expanded', open); drawer.classList.toggle('open', open); document.body.classList.toggle('locked', open); };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    $$('a', drawer).forEach(a => a.addEventListener('click', () => set(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); } });
  }

  const sel = $('#f-matter'), note = $('#f-note');
  const pickMatter = id => { if (sel && id) sel.value = id; };
  document.addEventListener('click', e => { const a = e.target.closest('[data-ask]'); if (a) pickMatter(a.dataset.ask); });

  const pad = $('[data-pad]');
  if (pad) {
    const area = $('textarea', pad), mir = $('.mirror', pad), slip = $('.slip', pad), margin = $('.pad-note', pad), tear = $('.tear-off', pad), live = $('.pad-live', pad);
    const pen = $('.pen', pad);
    let ghost = '', real = '', timer = 0, sayTimer = 0, shown;
    const draw = text => {
      const r = read(text);
      let out = '', at = 0;
      r.marks.forEach(m => { out += esc(text.slice(at, m.a)) + `<mark class="${m.date ? 'd' : m.id === r.id ? 'm' : 'o'}">${esc(text.slice(m.a, m.b))}</mark>`; at = m.b; });
      mir.innerHTML = out + esc(text.slice(at)) + '<i class="nib"></i>\u200b';
      const nib = mir.lastElementChild;
      pen.style.transform = `translate(${nib.offsetLeft}px,${nib.offsetTop - pen.clientHeight + 4}px) rotate(${text.length % 3 * 2 - 2}deg)`;
      return r;
    };
    const fill = r => {
      const m = r.id && matter(r.id), key = (r.id || '') + '|' + (r.also || '');
      if (key !== shown) {
        shown = key;
        const row = { re: m ? m.title : '', att: m ? (m.attorney ? PEOPLE[m.attorney].short : "The firm's attorneys") : '', who: m ? (m.helper || 'The office') : '', fee: m ? FEES[m.fee].tab : '' };
        Object.entries(row).forEach(([k, v]) => { const c = $(`[data-f=${k}]`, slip); c.textContent = v; c.classList.remove('ink'); void c.offsetWidth; if (v) c.classList.add('ink'); });
        slip.classList.toggle('filled', !!m);
        const al = $('.slip-also', slip);
        al.innerHTML = r.also ? `Could also be <button type="button" data-also="${r.also}">${esc(matter(r.also).tab)}</button>` : '';
        if (m && !ghost) { clearTimeout(sayTimer); sayTimer = setTimeout(() => { live.textContent = `${m.title}. Your attorney is ${row.att}. In the office: ${row.who}. Billing: ${row.fee}.`; }, 900); }
      }
      const t = r.danger ? "If you're in danger right now, call 911 first. Then call us." : r.dated ? "There's a date in there. Say that first when you call." : r.id ? (r.also ? 'Two things going on? Put both down.' : 'Got it. Anything else?') : area.value.trim().length > 24 ? "Not sure yet, and that's fine. Call and just tell us." : 'Start anywhere. Spelling doesn\'t count.';
      if (margin.textContent !== t) { margin.textContent = t; margin.classList.toggle('hot', r.danger); margin.classList.remove('ink'); void margin.offsetWidth; margin.classList.add('ink'); }
    };
    const update = () => { pad.classList.remove('ghost'); fill(draw(area.value)); };
    const stop = () => { clearTimeout(timer); if (ghost) { ghost = ''; shown = null; pad.classList.remove('ghost', 'writing'); area.placeholder = area.dataset.ph; update(); } };
    const write = (text, keep) => {
      real = keep ? text : '';
      clearTimeout(timer);
      if (keep) { ghost = ''; area.value = ''; area.placeholder = area.dataset.ph; }
      const end = () => { pad.classList.remove('writing'); if (keep) { area.value = text; update(); } else fill(draw(text)); };
      if (!keep) { ghost = text; area.placeholder = ''; pad.classList.add('ghost'); }
      if (reduce) { end(); return; }
      pad.classList.add('writing', 'ghost');
      let n = 0;
      const step = () => {
        n++; const r = draw(text.slice(0, n));
        if (n >= text.length) { end(); return; }
        if (/\W/.test(text[n]) && r.id) fill(r);
        timer = setTimeout(step, /[.,]/.test(text[n - 1]) ? 260 : 34 + Math.random() * 46);
      };
      step();
    };
    area.addEventListener('focus', () => { if (ghost) stop(); else if (pad.classList.contains('writing')) { clearTimeout(timer); pad.classList.remove('writing'); area.value = real; update(); } });
    area.addEventListener('input', () => { clearTimeout(timer); pad.classList.remove('writing'); update(); });
    $$('[data-say]', pad).forEach(b => b.addEventListener('click', () => { $$('[data-say]', pad).forEach(x => x.setAttribute('aria-pressed', x === b)); write(matter(b.dataset.say).say, true); }));
    slip.addEventListener('click', e => { const b = e.target.closest('[data-also]'); if (b) { const r = read(area.value || ghost); fill({ ...r, id: b.dataset.also, also: r.id }); } });

    tear.addEventListener('click', () => {
      const text = area.value.trim();
      if (!text) { stop(); area.focus(); margin.textContent = 'Write your line first, then tear it off.'; return; }
      clearTimeout(timer); pad.classList.remove('writing');
      pickMatter((shown || '').split('|')[0] || 'other');
      note.value = text;
      const land = () => { go($('#contact')); const s = $('.callback'); s.classList.remove('land'); void s.offsetWidth; s.classList.add('land'); setTimeout(() => $('#f-name').focus({ preventScroll: true }), reduce ? 0 : 700); };
      if (reduce) { land(); return; }
      const src = $('.pad-sheet', pad), c = document.createElement('div');
      c.className = 'torn'; c.setAttribute('aria-hidden', 'true'); c.append(mir.cloneNode(true));
      src.append(c); area.value = ''; update();
      c.addEventListener('animationend', () => c.remove());
      setTimeout(land, 620);
    });

    const q = new URLSearchParams(location.search).get('matter');
    if (q && matter(q)) { write(matter(q).say, true); }
    else if (reduce) write(MATTERS[0].say); else { draw(''); addEventListener('load', () => { timer = setTimeout(() => { if (!area.value && document.activeElement !== area) write(MATTERS[0].say); }, 900); }); }
    if (area.value && !q) update();
  }

  $$('[data-write]').forEach(a => a.addEventListener('click', e => {
    const b = pad && $(`[data-say="${a.dataset.write}"]`, pad);
    if (pad) { e.preventDefault(); go($('#pad')); if (b) b.click(); }
  }));

  $$('[data-stack]').forEach(box => {
    const tabs = $$('[role=tab]', box), sheets = $$('[role=tabpanel]', box);
    const show = (i, focus) => {
      tabs.forEach((t, j) => { const on = i === j; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; sheets[j].classList.toggle('top', on); sheets[j].inert = !on; });
      if (focus) tabs[i].focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(i));
      t.addEventListener('keydown', e => {
        const n = tabs.length, j = { ArrowDown: (i + 1) % n, ArrowRight: (i + 1) % n, ArrowUp: (i - 1 + n) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
        if (j !== undefined) { e.preventDefault(); show(j, true); }
      });
    });
    show(0);
  });

  $$('[data-route]').forEach(box => {
    const map = $('svg', box), list = $('ol', box), opts = $$('[data-from]', box);
    let timers = [];
    const draw = key => {
      timers.forEach(clearTimeout); timers = [];
      const r = ROUTES[key];
      opts.forEach(o => o.setAttribute('aria-pressed', o.dataset.from === key));
      $$('.lit', map).forEach(x => x.classList.remove('lit'));
      const X = { 'hwy-west': 90, 'hwy-east': 540, 'ramp-e': 200, 'ramp-w': 380, miller: 500, front: 400, west: 560, rt30: 540, office: 290, back: 290 }, wrap = map.parentNode;
      const follow = pt => { if (wrap.scrollWidth > wrap.clientWidth + 4) wrap.scrollTo({ left: X[pt.split(' ').pop()] * map.clientWidth / 640 - wrap.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' }); };
      const light = pt => pt.split(' ').forEach(k => $$(`[data-seg="${k}"]`, map).forEach(x => x.classList.add('lit')));
      list.innerHTML = r.steps.map(([pt, s], i) => `<li data-pt="${pt}"><span class="n">${i + 1}</span><span>${s}</span></li>`).join('')
        + '<li class="passed" data-pt="back"><span class="n">!</span><span>Come round to the rear of the building. We are on the lower level.</span></li>';
      const items = $$('li', list);
      items.forEach((li, i) => {
        const step = () => { items.forEach(x => x.classList.toggle('now', x === li)); li.classList.add('done'); light(li.dataset.pt); follow(li.dataset.pt); };
        if (reduce) { li.classList.add('done'); light(li.dataset.pt); } else timers.push(setTimeout(step, 850 * i + 150));
      });
    };
    opts.forEach(o => o.addEventListener('click', () => draw(o.dataset.from)));
    new IntersectionObserver((es, ob) => { if (es[0].isIntersecting) { draw('linden'); ob.disconnect(); } }, { threshold: .25 }).observe(box);
  });

  if (!reduce) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('live'); io.unobserve(e.target); } }), { threshold: .35 });
    $$('.pen-draw').forEach(x => io.observe(x));
    const ri = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); ri.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.said, .fee-n, .file').forEach(x => { if (x.getBoundingClientRect().top > innerHeight) { x.classList.add('rv'); ri.observe(x); } });
  }

  const index = $('[data-index]');
  if (index) {
    const links = $$('a', index), files = links.map(a => $(a.getAttribute('href')));
    let raf = 0;
    const on = () => { raf = 0; let k = 0; files.forEach((f, i) => { if (f.getBoundingClientRect().top < innerHeight * .4) k = i; }); links.forEach((a, i) => { if (i === k) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(on); }, { passive: true }); on();
  }

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const C = { pink: '#F59DB0', green: '#9ED08A', blue: '#8EC5EA', orange: '#F7A765', white: '#FFFDF4' };
    const CYCLE = [['Start anywhere', C.pink], ['Alder Falls, since 1962', C.green], ['Plain words are fine', C.blue], ['Exit 12, then straight across', C.orange]];
    const set = (q, tag, col) => $$(q).forEach(e => { e.dataset.tag = typeof tag === 'function' ? tag(e) : tag; e.dataset.tagCol = col; });
    set('.pad-sheet', 'Write here', C.green); set('[data-say]', 'Try this one', C.blue); set('.tear-off', 'Rrrip', C.pink); set('.pad .slip', 'Who gets it', C.pink);
    set('.said summary', d => d.parentNode.open ? 'Close it' : 'What\'s that called?', C.green); set('[data-write]', 'Put it on the pad', C.blue);
    set('.flag', f => 'Pull ' + f.dataset.first + "'s sheet", C.orange);
    set('.fee-n', f => f.dataset.hint, C.green); set('.opts [data-from]', 'Draw it', C.blue); set('.map', 'X marks the office', C.orange); set('.map .sign', 'Round the back', C.pink);
    set('.index a', 'Flip to it', C.blue); set('.callback', 'Sign here', C.pink); set('.callback [type=submit]', 'Leave the message', C.green);
    set('[data-ask]', 'Start a message', C.pink); set('a[href^="tel"]', 'Call the office', C.green);
    set('a[href^="mailto"]', a => 'Email ' + a.getAttribute('href').slice(7).split('@')[0].replace('Rosa', 'Rosa').replace('Tess', 'Tess').replace('Edith', 'Edith'), C.blue);
    const tag = document.createElement('div'); tag.className = 'ctag'; tag.setAttribute('aria-hidden', 'true'); tag.innerHTML = '<span class="ctag-flag"></span>'; document.body.append(tag);
    const flag = tag.firstChild;
    let shown = '', k = 0, ctx = null, mx = 0, my = 0, x = 0, y = 0, seen = false, raf = 0;
    const show = (t, col) => {
      flag.style.setProperty('--tb', col); if (t === shown) return;
      shown = t; flag.textContent = t;
      if (!reduce) { flag.classList.remove('pop'); void flag.offsetWidth; flag.classList.add('pop'); }
    };
    show(...CYCLE[0]);
    setInterval(() => { if (!ctx && tag.classList.contains('on') && !reduce) { k = (k + 1) % CYCLE.length; show(...CYCLE[k]); } }, 2400);
    const tick = () => {
      raf = 0; const px = x; x += (mx - x) * .22; y += (my - y) * .22;
      if (reduce || Math.abs(mx - x) + Math.abs(my - y) < .3) { x = mx; y = my; }
      const tilt = reduce ? 0 : Math.max(-8, Math.min(8, (x - px) * .8)), w = flag.offsetWidth, left = x + 16 + w > innerWidth;
      flag.classList.toggle('left', left);
      tag.style.transform = `translate3d(${left ? x - w - 12 : x + 16}px,${y + 20}px,0) rotate(${tilt}deg)`;
      if (x !== mx || y !== my) raf = requestAnimationFrame(tick);
    };
    const pick = (t, force) => { const e = t && t.closest ? t.closest('[data-tag]') : null; if (e !== ctx || force) { ctx = e; if (e) show(e.dataset.tag, e.dataset.tagCol); else show(...CYCLE[k]); } };
    $$('.said').forEach(d => d.addEventListener('toggle', () => { const s = $('summary', d); s.dataset.tag = d.open ? 'Close it' : 'What\'s that called?'; if (s === ctx) pick(s, true); }));
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX; my = e.clientY; if (!seen) { seen = true; x = mx; y = my; }
      const t = e.target.closest ? e.target : null, box = t && t.closest('input:not([type=radio]),textarea,select,#drawer');
      tag.classList.toggle('on', !(box && (!box.closest('[data-pad]') || document.activeElement === box)));
      pick(t); if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    addEventListener('focusin', e => { if (e.target.matches('textarea,input')) tag.classList.remove('on'); });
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
      if (either && (!first || first.id === 'f-note')) first = ph;
      if (first) { first.focus(); return; }
      $('.r-name', box).textContent = $('#f-name', form).value.trim().split(/\s+/)[0];
      box.classList.add('sent'); $('.receipt', box).focus();
    });
  });
}
