const PROJECTS = [
  { id:'larch', sheet:'A1.01', type:'new', title:'Orchard Ln, Larch Valley', place:'Larch Valley', year:'2007', scope:'New residence with a recreation building and garage.', parts:[['Main house',3796,'house'],['Recreation building',1000,'rec'],['Garage',1260,'garage']] },
  { id:'mariner-main', sheet:'A1.02', type:'new', title:'Mariner Ave, Norvale (main house)', place:'Norvale', year:'2007', scope:'New two-story residence on a 2.2 acre site, with a garage. The adjacent cottage was also substantially remodeled.', parts:[['Residence',3529,'house2'],['Garage',909,'garage']] },
  { id:'mariner-guest', sheet:'A1.03', type:'new', title:'Mariner Ave, Norvale (guest house)', place:'Norvale', year:'2009', scope:'New guest house: two bedrooms on the lower level, a full master suite above, and a three-car garage.', parts:[['Lower level',1304,'lower2'],['Upper level',556,'suite'],['Garage',731,'garage']] },
  { id:'heron', sheet:'A1.04', type:'new', title:'Breakwater Ave, Heron Beach', place:'Heron Beach', year:'2005', scope:'New residence with an open lower floor and two living rooms; the master suite opens onto a roof deck over the ocean.', parts:[['Residence',1324,'beach']] },
  { id:'acorn', sheet:'A1.05', type:'remodel', title:'Acorn St, St Orrin', place:'St Orrin', year:'2008', scope:'Remodeled throughout, with a new addition: kitchen, family room and rear porch below, three bedrooms and two baths with a master suite above.', parts:[['Residence',2732,'remodel']] },
  { id:'cedar', sheet:'A1.06', type:'remodel', title:'Cedar Rd, Santa Vela', place:'Santa Vela', year:'2010', scope:'Additions on three levels: an upper master suite, a dining room on the main floor and a lower-level family room.', parts:[['Master suite',356,'suiteAdd'],['Dining room',251,'dining'],['Family room',222,'family']] },
  { id:'station', sheet:'A1.07', type:'remodel', title:'Station St, St Orrin', place:'St Orrin', year:'2004', scope:'New kitchen, rear deck, and a new porch and facade to match the original craftsman design.', parts:[], sketch:'kitchenDeck' },
  { id:'fairlawn', sheet:'A1.08', type:'remodel', title:'Fairlawn Dr, Norvale', place:'Norvale', year:'2005', scope:'New kitchen, rear deck, and a new porch and facade to match the original craftsman design.', parts:[], sketch:'kitchenDeck' },
  { id:'bank', sheet:'A1.09', type:'commercial', title:'Harbor Bank Building, Greenhithe', place:'Harbor Boulevard, Greenhithe', year:'', scope:'New two-story retail and office shell, with site improvements.', parts:[['Retail / office shell',8500,'shell']] },
  { id:'opendoor', sheet:'A1.10', type:'commercial', title:'Open Door Center, Norvale', place:'Mill Way, Norvale', year:'', scope:'Expansion of the Harbor Light shelter: admin offices, the Lantern Room event space and Second Helping Culinary School, 32 low-income units, solar power and solar hot water.', parts:[['Admin offices',2800,'offices'],['Lantern Room and culinary school',6500,'culinary']], extra:'+ 32 units' },
  { id:'ridge', sheet:'A1.11', type:'commercial', title:'Alder Ridge Club, Lindale', place:'Lindale', year:'', scope:'New clubhouse and tennis pro building, accessible paths to every facility, and a picnic area with shade trellises.', parts:[['Clubhouse',2400,'club'],['Tennis pro building',320,'pro']] },
  { id:'fire', sheet:'A1.12', type:'commercial', title:'Valley Fire Station, Santa Vela', place:'Santa Vela', year:'2009', scope:'Renovation after flood damage: additions on two floors, flood-proofing around the whole building and an accessible entrance.', parts:[['Main floor addition',1306,'bays'],['Upper floor addition',1187,'dorm']] },
];
const TYPES = { new:'New build', remodel:'Remodel', commercial:'Commercial' };
const fmt = n => n.toLocaleString('en-US');
const total = p => p.parts.reduce((a, x) => a + x[1], 0);
const areaText = p => total(p) ? fmt(total(p)) + ' sf' + (p.extra ? ' ' + p.extra : '') : 'area not published';

const PLAN = (() => {
  const r = n => Math.round(n * 10) / 10;
  const dashed = c => /\b(dash|exist|dot)\b/.test(c);
  const P = (d, c = '') => dashed(c) ? `<path class="dl ${c}" d="${d}"/>` : `<path class="ln${c ? ' ' + c : ''}" pathLength="1" d="${d}"/>`;
  const M = (...p) => 'M' + p.map(([a, b]) => r(a) + ' ' + r(b)).join('L');
  const line = (x1, y1, x2, y2, c) => P(M([x1, y1], [x2, y2]), c);
  const box = (x, y, w, h, c) => P(M([x, y], [x + w, y], [x + w, y + h], [x, y + h]) + 'Z', c);
  const circ = (cx, cy, q, c) => P(`M${r(cx - q)} ${r(cy)}a${r(q)} ${r(q)} 0 1 0 ${r(2 * q)} 0a${r(q)} ${r(q)} 0 1 0 ${r(-2 * q)} 0`, c);

  return (kind, x, y, w, h, z = 1) => {
    const o = { fill: [], wall: [], part: [], open: [], fix: [], lab: [] };
    const X = u => x + u * w, Y = v => y + v * h;
    const DW = Math.max(4, Math.min(8, w * .16, h * .2));

    const label = (u1, v1, u2, v2, t) => {
      const rw = (u2 - u1) * w, rh = (v2 - v1) * h;
      if (t.length * 5.3 / z < rw - 4 / z && rh > 13 / z) o.lab.push(`<text class="rm" x="${r(X((u1 + u2) / 2))}" y="${r(Y((v1 + v2) / 2) + 3)}" text-anchor="middle">${t}</text>`);
    };
    const door = (hx, hy, ax, ay, bx, by, q) => {
      const sw = ax * by - ay * bx > 0 ? 1 : 0;
      o.open.push(line(hx + bx * q, hy + by * q, hx, hy, 'leaf') + P(`M${r(hx + ax * q)} ${r(hy + ay * q)}A${r(q)} ${r(q)} 0 0 ${sw} ${r(hx + bx * q)} ${r(hy + by * q)}`, 'arc'));
    };
    const hw = (v, u1, u2, doors = [], c = '') => {
      let cur = X(u1); const yy = Y(v);
      doors.forEach(([u, s]) => { const a = X(u) - DW / 2; if (a > cur) o.part.push(line(cur, yy, a, yy, c)); door(a, yy, 1, 0, 0, s, DW); cur = a + DW; });
      if (X(u2) > cur) o.part.push(line(cur, yy, X(u2), yy, c));
    };
    const vw = (u, v1, v2, doors = [], c = '') => {
      let cur = Y(v1); const xx = X(u);
      doors.forEach(([v, s]) => { const a = Y(v) - DW / 2; if (a > cur) o.part.push(line(xx, cur, xx, a, c)); door(xx, a, 0, 1, s, 0, DW); cur = a + DW; });
      if (Y(v2) > cur) o.part.push(line(xx, cur, xx, Y(v2), c));
    };
    const ext = (side, t, len, type = 'win') => {
      const hor = side === 'n' || side === 's', at = { n: y, s: y + h, w: x, e: x + w }[side];
      len = Math.min(len, (hor ? w : h) * .8);
      const a = (hor ? X(t) : Y(t)) - len / 2;
      o.open.push(hor ? `<rect class="cut" x="${r(a)}" y="${r(at - 2.6)}" width="${r(len)}" height="5.2"/>` : `<rect class="cut" x="${r(at - 2.6)}" y="${r(a)}" width="5.2" height="${r(len)}"/>`);
      if (type === 'win') o.open.push(hor ? line(a, at - 1.3, a + len, at - 1.3, 'thin') + line(a, at + 1.3, a + len, at + 1.3, 'thin') : line(at - 1.3, a, at - 1.3, a + len, 'thin') + line(at + 1.3, a, at + 1.3, a + len, 'thin'));
      else if (type === 'door') { const [bx, by] = { n: [0, 1], s: [0, -1], w: [1, 0], e: [-1, 0] }[side]; door(hor ? a : at, hor ? at : a, hor ? 1 : 0, hor ? 0 : 1, bx, by, len); }
      else if (type === 'ohd') { const [bx, by] = { n: [0, 1], s: [0, -1], w: [1, 0], e: [-1, 0] }[side]; o.open.push(hor ? line(a, at + by * 4, a + len, at + by * 4, 'dash') : line(at + bx * 4, a, at + bx * 4, a + len, 'dash')); }
    };
    const walls = (exist, hatch) => {
      o.fill.push(`<rect class="slab" x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}"/>`);
      if (hatch) o.fill.push(`<rect class="hatch" x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}"/>`);
      if (!exist) { o.wall.push(box(x, y, w, h, 'wall')); return; }
      const c = { nw: [x, y], ne: [x + w, y], se: [x + w, y + h], sw: [x, y + h] };
      const order = { n: ['ne', 'se', 'sw', 'nw'], e: ['se', 'sw', 'nw', 'ne'], s: ['sw', 'nw', 'ne', 'se'], w: ['nw', 'ne', 'se', 'sw'] }[exist];
      o.wall.push(P(M(...order.map(k => c[k])), 'wall'));
      o.wall.push(line(...c[order[3]], ...c[order[0]], 'exist'));
    };

    const F = 2.83;
    const bed = (cx, top, bw = 5 * F, bl = 6.7 * F) => o.fix.push(box(cx - bw / 2, top, bw, bl) + line(cx - bw / 2, top + bl * .24, cx + bw / 2, top + bl * .24, 'thin') + box(cx - bw / 2 + 1.5, top + 1.5, bw / 2 - 2.2, bl * .24 - 3, 'thin') + box(cx + .7, top + 1.5, bw / 2 - 2.2, bl * .24 - 3, 'thin'));
    const sofa = (x0, y0, sw, sd = 2.8 * F, back = 'n') => { o.fix.push(box(x0, y0, sw, sd)); o.fix.push(back === 'n' ? line(x0, y0 + sd * .35, x0 + sw, y0 + sd * .35, 'thin') : line(x0, y0 + sd * .65, x0 + sw, y0 + sd * .65, 'thin')); };
    const table = (cx, cy, q, n) => { o.fix.push(circ(cx, cy, q)); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + Math.PI / n; o.fix.push(circ(cx + Math.cos(a) * (q + 3), cy + Math.sin(a) * (q + 3), 1.8, 'thin')); } };
    const rtable = (cx, cy, tw, th, n) => { o.fix.push(box(cx - tw / 2, cy - th / 2, tw, th)); for (let i = 0; i < n; i++) { const px = cx - tw / 2 + tw * (i + .5) / n; o.fix.push(box(px - 2, cy - th / 2 - 5, 4, 3.4, 'thin') + box(px - 2, cy + th / 2 + 1.6, 4, 3.4, 'thin')); } };
    const counter = (x0, y0, cw, ch, sink) => { o.fix.push(box(x0, y0, cw, ch, 'thin')); if (sink) o.fix.push(box(x0 + cw * sink - 3, y0 + ch / 2 - 2, 6, 4, 'thin')); };
    const range = (x0, y0, q = 6.5) => { o.fix.push(box(x0, y0, q, q, 'thin')); [[.3, .3], [.7, .3], [.3, .7], [.7, .7]].forEach(([a, b]) => o.fix.push(circ(x0 + q * a, y0 + q * b, q * .14, 'thin'))); };
    const wc = (cx, y0, down = true) => { const s = down ? 1 : -1; o.fix.push(box(cx - 3, y0, 6, 2.4 * s, 'thin') + P(`M${r(cx - 2.3)} ${r(y0 + 2.4 * s)}c0 ${r(6.5 * s)} ${r(4.6)} ${r(6.5 * s)} ${r(4.6)} 0`, 'thin')); };
    const tub = (x0, y0, tw = 5 * F, th = 2.6 * F) => o.fix.push(box(x0, y0, tw, th) + P(`M${r(x0 + 2.5)} ${r(y0 + 2)}h${r(tw - 6)}a${r(th / 2 - 2)} ${r(th / 2 - 2)} 0 0 1 0 ${r(th - 4)}h${r(-(tw - 6))}Z`, 'thin'));
    const vanity = (x0, y0, vw_, n = 1) => { o.fix.push(box(x0, y0, vw_, 5.5, 'thin')); for (let i = 0; i < n; i++) o.fix.push(circ(x0 + vw_ * (i + .5) / n, y0 + 2.8, 1.6, 'thin')); };
    const stair = (x0, y0, sw, sl, horiz = false, n = 9) => {
      o.fix.push(box(x0, y0, sw, sl));
      for (let i = 1; i < n; i++) o.fix.push(horiz ? line(x0 + sl * 0 + sw * i / n, y0, x0 + sw * i / n, y0 + sl, 'thin') : line(x0, y0 + sl * i / n, x0 + sw, y0 + sl * i / n, 'thin'));
      o.fix.push(horiz ? line(x0 + 2, y0 + sl / 2, x0 + sw - 3, y0 + sl / 2, 'thin') + P(`M${r(x0 + sw - 6)} ${r(y0 + sl / 2 - 2.5)}L${r(x0 + sw - 3)} ${r(y0 + sl / 2)}L${r(x0 + sw - 6)} ${r(y0 + sl / 2 + 2.5)}`, 'thin')
        : line(x0 + sw / 2, y0 + sl - 2, x0 + sw / 2, y0 + 3, 'thin') + P(`M${r(x0 + sw / 2 - 2.5)} ${r(y0 + 6)}L${r(x0 + sw / 2)} ${r(y0 + 3)}L${r(x0 + sw / 2 + 2.5)} ${r(y0 + 6)}`, 'thin'));
    };
    const car = (cx, top, cw = 6 * F, cl = 15.5 * F) => {
      cl = Math.min(cl, h - 12); const lx = cx - cw / 2, q = cw * .3;
      o.fix.push(P(`M${r(lx + q)} ${r(top)}h${r(cw - 2 * q)}q${r(q)} 0 ${r(q)} ${r(q)}v${r(cl - 2 * q)}q0 ${r(q)} ${r(-q)} ${r(q)}h${r(-(cw - 2 * q))}q${r(-q)} 0 ${r(-q)} ${r(-q)}v${r(-(cl - 2 * q))}q0 ${r(-q)} ${r(q)} ${r(-q)}Z`));
      o.fix.push(P(`M${r(lx + 2)} ${r(top + cl * .3)}q${r(cw / 2 - 2)} -4 ${r(cw - 4)} 0`, 'thin') + P(`M${r(lx + 2.4)} ${r(top + cl * .78)}q${r(cw / 2 - 2.4)} 3 ${r(cw - 4.8)} 0`, 'thin'));
    };
    const desk = (x0, y0, dw = 5 * F, dd = 2.4 * F) => o.fix.push(box(x0, y0, dw, dd, 'thin') + circ(x0 + dw / 2, y0 + dd + 3.2, 2, 'thin'));
    const closet = (x0, y0, cw) => o.fix.push(line(x0, y0, x0 + cw, y0, 'dot'));
    const posts = pts => pts.forEach(([px, py]) => o.fix.push(`<rect class="post" x="${r(px - 1.4)}" y="${r(py - 1.4)}" width="2.8" height="2.8"/>`));

    const K = {
      house(stairs) {
        walls();
        ext('n', .14, w * .12); ext('n', .56, w * .1); ext('n', .88, w * .1);
        ext('s', .58, w * .1); ext('s', .88, w * .1); ext('w', .32, h * .22); ext('e', .25, h * .2); ext('e', .75, h * .2);
        ext('s', .26, 9, 'door');
        vw(.42, 0, 1, [[.24, 1], [.74, 1]]);
        hw(.5, .42, 1);
        vw(.76, 0, .5, [[.36, -1]]); vw(.76, .5, 1, [[.64, -1]]);
        o.part.push(line(X(0), Y(.62), X(.1), Y(.62)) + line(X(.3), Y(.62), X(.42), Y(.62)));
        label(0, .24, .42, .5, 'LIVING'); label(.1, .64, .42, .76, 'KITCHEN');
        label(.42, .3, .76, .5, 'BEDROOM'); label(.42, .82, .76, 1, 'BEDROOM'); label(.76, .14, 1, .4, 'BATH'); label(.76, .64, 1, .9, 'BATH');
        sofa(X(.04), Y(.06), w * (stairs ? .2 : .26)); o.fix.push(box(X(.08), Y(.2), w * .12, h * .08, 'thin'));
        if (stairs) stair(X(.31), Y(.05), w * .1, h * .34);
        counter(X(0) + 1.5, Y(1) - 7.5, w * .4, 6, .5); counter(X(0) + 1.5, Y(.66), 6, h * .25); o.fix.push(box(X(.12), Y(.8), w * .14, h * .07, 'thin'));
        bed(X(.59), Y(0) + 2); bed(X(.59), Y(.5) + 2);
        tub(X(.76) + 2, Y(0) + 2, w * .24 - 4); wc(X(.95), Y(.5) - 2, false); vanity(X(.79), Y(.5) - 14, w * .09);
        tub(X(.76) + 2, Y(1) - 10, w * .24 - 4); wc(X(.95), Y(.5) + 2); vanity(X(.79), Y(.5) + 8, w * .09);
      },
      house2() { this.house(true); },
      rec() {
        walls();
        ext('n', .25, w * .18); ext('n', .55, w * .18); ext('w', .5, h * .3); ext('s', .55, w * .16); ext('s', .2, 8, 'door');
        vw(.76, 0, 1, [[.72, -1]]); hw(.5, .76, 1);
        label(0, .58, .76, .8, 'REC ROOM'); label(.76, .02, 1, .3, 'BATH');
        counter(X(0) + 1.5, Y(0) + 1.5, w * .34, 6, .5);
        o.fix.push(box(X(.38) - 12.5, Y(.42) - 7, 25, 14) + box(X(.38) - 10.5, Y(.42) - 5, 21, 10, 'thin'));
        sofa(X(.08), Y(.78), w * .3, 2.6 * F, 's');
        wc(X(.88), Y(0) + 2); o.fix.push(box(X(.79), Y(.52), w * .18, h * .44, 'thin'));
      },
      garage() {
        walls();
        const n = Math.max(1, Math.min(3, Math.floor((w - 8) / 22))), slot = (w - 6) / n;
        for (let i = 0; i < n; i++) { const cx = X(0) + 3 + slot * (i + .5); car(cx, Y(0) + 6); ext('s', (cx - x) / w, slot - 6, 'ohd'); }
        ext('e', .3, 8, 'door'); ext('n', .5, w * .2);
      },
      lower2() {
        walls();
        ext('n', .18, w * .14); ext('n', .82, w * .14); ext('w', .5, h * .3); ext('e', .5, h * .3); ext('s', .5, 9, 'door');
        vw(.36, 0, 1, [[.8, -1]]); vw(.64, 0, 1, [[.8, 1]]); hw(.46, .36, .64, [[.5, -1]]);
        label(0, .66, .36, .86, 'BEDROOM'); label(.64, .66, 1, .86, 'BEDROOM'); label(.36, .08, .64, .3, 'BATH');
        bed(X(.18), Y(0) + 2); bed(X(.82), Y(0) + 2);
        tub(X(.36) + 2, Y(0) + 2, w * .28 - 4); wc(X(.6), Y(.46) - 2, false);
        stair(X(.52), Y(.52), w * .1, h * .44);
      },
      suite(exist, hatch) {
        walls(exist, hatch);
        ext('n', .28, w * .2); if (exist !== 'w') ext('w', .55, h * .3); ext('s', .3, w * .2);
        vw(.6, 0, 1, [[.82, 1]]); hw(.55, .6, 1, [[.8, -1]]);
        label(0, .7, .6, .95, 'SUITE'); label(.6, .25, 1, .5, 'BATH'); label(.6, .62, 1, .78, 'CLOSET');
        bed(X(.3), Y(0) + 2);
        tub(X(.6) + 2, Y(0) + 2, w * .4 - 4); wc(X(.93), Y(.55) - 2, false);
        closet(X(.62), Y(.9), w * .36); closet(X(.62), Y(.93), w * .36);
      },
      suiteAdd() { this.suite('w', true); },
      dining() {
        walls('n', true);
        ext('s', .5, w * .4); ext('e', .55, h * .4); ext('w', .55, h * .4);
        rtable(X(.5), Y(.55), w * .44, h * .26, 3); label(0, .02, 1, .2, 'DINING');
      },
      family() {
        walls('n', true);
        ext('s', .5, w * .45); ext('w', .5, h * .4);
        sofa(X(.18), Y(1) - 10, w * .64, 2.6 * F, 's'); o.fix.push(box(X(.32), Y(.42), w * .36, h * .16, 'thin'));
        o.fix.push(box(X(.86), Y(.2), 4, h * .5, 'thin'));
        label(0, .02, 1, .26, 'FAMILY');
      },
      beach() {
        walls();
        ext('n', .14, w * .16); ext('n', .38, w * .16); ext('n', .62, w * .16); ext('w', .3, h * .26); ext('w', .72, h * .26); ext('e', .25, h * .2); ext('s', .86, 8, 'door');
        vw(.72, 0, .46, [[.38, -1]]); hw(.46, .72, 1);
        label(.04, .44, .36, .56, 'LIVING'); label(.38, .44, .7, .56, 'LIVING 2'); label(.28, .77, .66, .89, 'KITCHEN'); label(.72, .02, 1, .2, 'BATH');
        sofa(X(.05), Y(.08), w * .28); o.fix.push(box(X(.11), Y(.22), w * .16, h * .08, 'thin'));
        sofa(X(.4), Y(.08), w * .28); o.fix.push(circ(X(.54), Y(.27), 4.2, 'thin'));
        counter(X(.3), Y(1) - 7.5, w * .4, 6, .4); o.fix.push(box(X(.36), Y(.64), w * .26, h * .08, 'thin'));
        table(X(.14), Y(.76), 5.2, 4);
        tub(X(.72) + 2, Y(.3), w * .28 - 4); wc(X(.8), Y(0) + 2);
        stair(X(.78), Y(.54), w * .14, h * .42);
      },
      remodel() {
        walls();
        o.fill.push(`<rect class="hatch" x="${r(X(.6))}" y="${r(y)}" width="${r(w * .4)}" height="${r(h)}"/>`);
        ext('n', .15, w * .12); ext('n', .42, w * .1); ext('n', .8, w * .16); ext('w', .5, h * .3); ext('e', .3, h * .2); ext('s', .3, 9, 'door');
        vw(.6, 0, 1, [], 'exist'); o.part.push(line(X(.6), Y(.1), X(.6), Y(.3)) );
        vw(.32, 0, .62, [[.4, -1]]); hw(.62, 0, .6, [[.45, -1]]);
        hw(.5, .6, 1); hw(.82, .6, 1, [], 'dash');
        label(0, .3, .32, .5, 'LIVING'); label(.32, .06, .6, .24, 'DINING'); label(0, .82, .32, 1, 'BATH'); label(.6, .24, 1, .44, 'NEW KITCHEN'); label(.6, .56, 1, .74, 'FAMILY ROOM'); label(.6, .84, 1, 1, 'PORCH');
        stair(X(.36), Y(.66), w * .2, h * .3, true);
        rtable(X(.46), Y(.36), w * .14, h * .1, 2);
        sofa(X(.04), Y(.06), w * .24);
        counter(X(.6) + 1.5, Y(0) + 1.5, w * .4 - 3, 6, .4); range(X(.92), Y(0) + 8); o.fix.push(box(X(.68), Y(.27), w * .16, h * .08, 'thin'));
        sofa(X(.64), Y(.58), w * .2);
        posts([[X(.6) + 2, Y(1) - 2], [X(.8), Y(1) - 2], [X(1) - 2, Y(1) - 2]]);
        wc(X(.1), Y(1) - 2, false); vanity(X(.16), Y(1) - 7, w * .08);
      },
      kitchenDeck() {
        o.fill.push(`<rect class="hatch" x="${r(X(.5))}" y="${r(y)}" width="${r(w * .3)}" height="${r(h * .72)}"/>`);
        o.wall.push(P(M([X(.5), Y(0)], [X(0), Y(0)], [X(0), Y(.8)], [X(.5), Y(.8)]), 'exist'));
        o.wall.push(P(M([X(.5), Y(0)], [X(.8), Y(0)], [X(.8), Y(.72)], [X(.5), Y(.72)], [X(.5), Y(0)]), 'wall'));
        label(0, .3, .5, .5, 'EXISTING HOUSE'); label(.5, .52, .8, .66, 'NEW KITCHEN');
        counter(X(.5) + 1.5, Y(0) + 1.5, w * .3 - 3, 6, .5); counter(X(.8) - 7.5, Y(0) + 8, 6, h * .4); range(X(.56), Y(0) + 1.5);
        o.fix.push(box(X(.58), Y(.3), w * .14, h * .1, 'thin'));
        ext('e', .55, h * .18, 'door');
        o.part.push(box(X(.8), Y(.1), w * .2, h * .74, 'dash'));
        for (let i = 1; i < 9; i++) o.fix.push(line(X(.8) + 2, Y(.1) + h * .74 * i / 9, X(1) - 2, Y(.1) + h * .74 * i / 9, 'thin'));
        label(.8, .86, 1, 1, 'DECK');
        o.part.push(box(X(.06), Y(.8), w * .38, h * .16, 'dash'));
        posts([[X(.08), Y(.94)], [X(.25), Y(.94)], [X(.42), Y(.94)]]);
        o.fix.push(line(X(.2), Y(.96), X(.2), Y(1)) + line(X(.3), Y(.96), X(.3), Y(1)));
        o.wall.push(line(X(0), Y(.8), X(.5), Y(.8), 'wall'));
        label(.06, .62, .44, .78, 'NEW PORCH');
      },
      shell() {
        walls();
        [.2, .4, .6, .8].forEach(u => [.33, .66].forEach(v => o.fix.push(`<rect class="post" x="${r(X(u) - 2)}" y="${r(Y(v) - 2)}" width="4" height="4"/>`)));
        [.33, .66].forEach(v => o.part.push(line(X(0), Y(v), X(1), Y(v), 'dot')));
        [.2, .4, .6, .8].forEach(u => o.part.push(line(X(u), Y(0), X(u), Y(1), 'dot')));
        for (let i = 0; i < 6; i++) ext('s', .1 + i * .16, w * .12);
        ext('s', .3, 10, 'door'); ext('s', .7, 10, 'door'); ext('n', .2, w * .12); ext('n', .8, w * .12); ext('e', .5, h * .2); ext('w', .5, h * .2);
        o.part.push(box(X(.44), Y(0), w * .18, h * .3));
        vw(.53, 0, .3); stair(X(.45), Y(0) + 2, w * .07, h * .27);
        o.fix.push(box(X(.545), Y(0) + 2, w * .065, h * .12) + line(X(.545), Y(0) + 2, X(.61), Y(0) + 2 + h * .12, 'thin') + line(X(.61), Y(0) + 2, X(.545), Y(0) + 2 + h * .12, 'thin'));
        wc(X(.57), Y(.3) - 2, false);
        stair(X(.92), Y(.04), w * .07, h * .26);
        label(0, .4, .44, .6, 'SHELL SPACE'); label(.62, .4, 1, .6, 'SHELL SPACE'); label(.4, .3, .66, .42, 'CORE');
      },
      offices() {
        walls();
        ext('e', .5, 10, 'door'); [.1, .3, .5, .7].forEach(u => { ext('n', u, w * .1); ext('s', u, w * .1); }); ext('s', .92, w * .1);
        hw(.42, 0, .84); hw(.58, 0, .84);
        [.2, .4, .6].forEach(u => vw(u, 0, .42)); [.3, .6].forEach(u => vw(u, .58, 1));
        vw(.84, 0, 1, [[.3, 1], [.7, 1]]);
        [[.1, .42, -1], [.3, .42, -1], [.5, .42, -1], [.72, .42, -1], [.15, .58, 1], [.45, .58, 1], [.72, .58, 1]].forEach(([u, v, s]) => { o.open.push(`<rect class="cut" x="${r(X(u) - DW / 2)}" y="${r(Y(v) - 1.5)}" width="${r(DW)}" height="3"/>`); door(X(u) - DW / 2, Y(v), 1, 0, 0, s, DW); });
        [.02, .22, .42, .62].forEach(u => desk(X(u) + 2, Y(0) + 4, Math.min(5 * 2.83, w * .14)));
        [.04, .34].forEach(u => desk(X(u) + 2, Y(1) - 14, Math.min(5 * 2.83, w * .14)));
        rtable(X(.72), Y(.8), w * .14, h * .1, 3);
        counter(X(.88), Y(.2), w * .1, h * .6);
        label(0, .44, .84, .56, 'CORRIDOR'); label(.84, .02, 1, .16, 'LOBBY');
      },
      culinary() {
        walls();
        ext('e', .3, 12, 'door'); ext('e', .7, 12, 'door'); ext('w', .2, h * .14, 'door'); [.12, .3, .62, .78, .92].forEach(u => ext('n', u, w * .1)); [.6, .74].forEach(u => ext('s', u, w * .1));
        vw(.46, 0, 1, [[.3, 1], [.82, 1]]);
        hw(.76, .82, 1, [[.9, -1]]); vw(.82, .76, 1);
        label(0, .02, .46, .14, 'TEACHING KITCHEN'); label(.46, .02, .82, .14, 'KEY ROOM');
        for (let row = 0; row < 3; row++) { const yy = Y(.24 + row * .25); o.fix.push(box(X(.06), yy, w * .3, 7, 'thin')); for (let i = 0; i < 4; i++) range(X(.06) + w * .3 * (i + .5) / 4 - 3.2, yy + .4, 6.2); }
        counter(X(0) + 1.5, Y(.9), w * .44, 6, .3); o.fix.push(box(X(.36), Y(.16), w * .08, h * .07, 'thin'));
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) table(X(.54 + i * .12), Y(.22 + j * .22), 5, 6);
        wc(X(.88), Y(1) - 2, false); wc(X(.95), Y(1) - 2, false);
        label(.82, .8, 1, .96, 'WC');
      },
      club() {
        walls();
        ext('s', .3, 12, 'door'); [.15, .35, .55].forEach(u => ext('n', u, w * .14)); ext('w', .5, h * .3); ext('s', .55, w * .14); ext('e', .25, h * .2);
        vw(.66, 0, 1, [[.6, -1]]); hw(.46, .66, 1, [[.76, -1]]); vw(.83, .46, 1, [[.78, 1]]);
        label(0, .02, .66, .14, 'CLUBHOUSE'); label(.66, .3, 1, .46, 'KITCHEN'); label(.66, .84, .83, 1, 'WC'); label(.83, .84, 1, 1, 'WC');
        [[.16, .36], [.42, .36], [.16, .72], [.42, .72]].forEach(([u, v]) => table(X(u), Y(v), 6, 4));
        counter(X(.66) + 1.5, Y(0) + 1.5, w * .34 - 3, 6, .3); range(X(.9), Y(0) + 8);
        wc(X(.75), Y(1) - 2, false); wc(X(.92), Y(1) - 2, false);
      },
      pro() {
        walls();
        ext('s', .3, 8, 'door'); ext('n', .4, w * .3); ext('e', .5, h * .3);
        counter(X(.08), Y(.58), w * .5, 5);
        o.fix.push(line(X(0) + 2, Y(.14), X(0) + 2, Y(.5), 'thin') + line(X(0) + 4.5, Y(.14), X(0) + 4.5, Y(.5), 'thin'));
        vw(.72, 0, .46, [[.32, -1]]); hw(.46, .72, 1); wc(X(.86), Y(0) + 2);
        label(0, .12, .72, .34, 'PRO SHOP');
      },
      bays() {
        o.part.push(P(M([x - 5, y - 5], [x + w + 5, y - 5], [x + w + 5, y + h + 5], [x - 5, y + h + 5]) + 'Z', 'dot red'));
        walls();
        ext('e', .4, h * .6, 'ohd'); ext('s', .8, 9, 'door'); ext('n', .3, w * .14); ext('n', .6, w * .14);
        hw(.68, 0, .38, [[.24, -1]]); vw(.38, .68, 1);
        const tx = X(.1), ty = Y(.14), tl = Math.min(90, w * .78), tw = Math.min(24, h * .34);
        o.fix.push(box(tx, ty, tl, tw) + line(tx + tl * .8, ty, tx + tl * .8, ty + tw, 'thin') + line(tx + 3, ty + tw * .35, tx + tl * .74, ty + tw * .35, 'thin') + line(tx + 3, ty + tw * .65, tx + tl * .74, ty + tw * .65, 'thin'));
        for (let i = 1; i < 10; i++) o.fix.push(line(tx + 3 + (tl * .74 - 3) * i / 10, ty + tw * .35, tx + 3 + (tl * .74 - 3) * i / 10, ty + tw * .65, 'thin'));
        o.fix.push(box(X(.8) - 20, Y(1) + 7, 26, 7, 'thin') + line(X(.8) - 18, Y(1) + 10.5, X(.8) + 3, Y(1) + 10.5, 'thin'));
        label(.38, .7, 1, .96, 'APPARATUS BAY'); label(0, .72, .38, .98, 'GEAR');
      },
      dorm() {
        walls();
        [.16, .5, .84].forEach(u => ext('n', u, w * .14)); ext('s', .3, w * .2); ext('w', .78, h * .2);
        hw(.5, 0, 1); vw(.33, 0, .5); vw(.66, 0, .5);
        [.16, .5, .84].forEach(u => { o.open.push(`<rect class="cut" x="${r(X(u) - DW / 2)}" y="${r(Y(.5) - 1.5)}" width="${r(DW)}" height="3"/>`); door(X(u) - DW / 2, Y(.5), 1, 0, 0, -1, DW); });
        [.16, .5, .84].forEach(u => bed(X(u) - 3.5, Y(0) + 2, 3.4 * F, 6.7 * F));
        sofa(X(.06), Y(1) - 10, w * .36, 2.6 * F, 's');
        stair(X(.7), Y(.56), w * .26, h * .38, true);
        label(0, .54, .6, .7, 'DAY ROOM');
      },
    };
    (K[kind] || K.house).call(K);
    return o;
  };
})();

if (typeof document !== 'undefined') (() => {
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

  const root = document.querySelector('[data-projects]');
  if (root) {
    const S = 8; // svg units² per square foot, shared by every project
    let W = 760, H = 340; // drawing area; narrower on phones so labels stay readable
    root.innerHTML = `
      <div class="filters" role="group" aria-label="Filter projects">
        <button type="button" aria-pressed="true" data-f="all">All</button>
        ${Object.entries(TYPES).map(([k, v]) => `<button type="button" aria-pressed="false" data-f="${k}">${v}</button>`).join('')}
      </div>
      <div class="proj">
        <ul class="index" aria-label="Sheet index"></ul>
        <div class="draw">
          <div class="canvas">
            <svg role="img" preserveAspectRatio="xMidYMax meet"></svg>
            <div class="scale" aria-hidden="true"><i></i><span>10 ft</span></div>
          </div>
          <div class="tb2" aria-live="polite">
            <div class="title"><span>Project</span><b data-t="title"></b></div>
            <div><span>Scope</span><b data-t="scope"></b></div>
            <div><span>Completed</span><b data-t="year"></b></div>
            <div><span>Area</span><b data-t="area"></b></div>
          </div>
        </div>
      </div>
      <p class="note">Illustrative plan sketches, not the firm's drawings. Each footprint is sized from the published floor area at one shared scale; the rooms follow the published scope.</p>`;
    const idx = root.querySelector('.index'), svg = root.querySelector('svg'), canvas = root.querySelector('.canvas');
    const t = k => root.querySelector(`[data-t=${k}]`);
    let current = PROJECTS[0].id, filter = 'all', zoom = 1;

    const list = () => {
      idx.innerHTML = '';
      PROJECTS.filter(p => filter === 'all' || p.type === filter).forEach(p => {
        const li = document.createElement('li'), b = document.createElement('button');
        b.type = 'button'; b.dataset.id = p.id; b.setAttribute('aria-current', p.id === current);
        b.innerHTML = `<span>${p.sheet}</span>${p.title}<small>${areaText(p)}</small>`;
        b.addEventListener('click', () => show(p.id, true));
        li.appendChild(b); idx.appendChild(li);
      });
    };
    const show = (id, animate) => {
      current = id; const p = PROJECTS.find(x => x.id === id);
      idx.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', b.dataset.id === id));
      t('title').textContent = p.title; t('scope').textContent = p.scope;
      t('year').textContent = p.year || 'not published'; t('area').textContent = total(p) ? areaText(p) : 'not published';
      const narrow = root.clientWidth < 600; W = narrow ? 460 : 760; H = narrow ? 300 : 340;
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      canvas.querySelector('.none')?.remove();
      const sketch = !p.parts.length && p.sketch;
      const blocks = p.parts.map(([name, sf, kind]) => { const w = Math.sqrt(sf * S * 1.35); return { name, sf, kind, w, h: sf * S / w }; });
      if (sketch) blocks.push({ kind: p.sketch, w: Math.min(W - 40, 300), h: 170 });
      const keys = sketch ? ['New kitchen', 'Rear deck', 'New porch and facade'] : blocks.map(b => b.name);
      const gap = 14, TW = blocks.reduce((a, b) => a + b.w, 0) + gap * (blocks.length - 1), MH = Math.max(...blocks.map(b => b.h));
      const top = 22 + keys.length * 24, z = Math.min((W - 24) / TW, (H - 36 - top) / MH, 2.6);
      const ox = (W - TW * z) / 2, oy = H - 34 - MH * z;
      let x = 0, g = '';
      blocks.forEach((b, i) => {
        const y = MH - b.h, pl = PLAN(b.kind, x, y, b.w, b.h, z), sx = ox + x * z, sy = oy + MH * z;
        g += `<g class="plan" style="--d:${(i * .3).toFixed(2)}s;--z:${z.toFixed(3)}"><g transform="translate(${ox.toFixed(1)} ${oy.toFixed(1)}) scale(${z.toFixed(3)})">` + ['fill', 'wall', 'part', 'open', 'fix', 'lab'].map(k => `<g class="L-${k}">${pl[k].join('')}</g>`).join('') + '</g>'
          + (sketch ? `<text class="a ft" x="${sx.toFixed(1)}" y="${(sy + 20).toFixed(1)}">NOT TO SCALE: AREA NOT PUBLISHED</text>`
            : `<g class="ft"><circle class="tag" cx="${(sx + 8).toFixed(1)}" cy="${(sy + 17).toFixed(1)}" r="8"/><text class="n" x="${(sx + 8).toFixed(1)}" y="${(sy + 21).toFixed(1)}" text-anchor="middle">${i + 1}</text><text class="a" x="${(sx + 21).toFixed(1)}" y="${(sy + 21.5).toFixed(1)}">${fmt(b.sf)} sf</text></g>`)
          + '</g>';
        x += b.w + gap;
      });
      zoom = z;
      const legend = keys.map((k, i) => `<g class="key" style="--d:${(i * .3).toFixed(2)}s"><circle class="tag" cx="14" cy="${20 + i * 24}" r="9"/><text class="n" x="14" y="${24 + i * 24}" text-anchor="middle">${i + 1}</text><text x="30" y="${25 + i * 24}">${k}</text></g>`).join('');
      const defs = '<defs><pattern id="ph" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v5" stroke="#C8432B" stroke-opacity=".4" stroke-width="1"/></pattern></defs>';
      svg.innerHTML = `<title>${p.title}: ${sketch ? 'illustrative sketch of the new kitchen, rear deck and porch, not to scale' : 'illustrative plan sketch; ' + blocks.map(b => `${b.name}, ${fmt(b.sf)} square feet`).join('; ')}</title>${defs}${g}${legend}`;
      root.querySelector('.scale').hidden = !!sketch; requestAnimationFrame(bar);
      if (!blocks.length) canvas.insertAdjacentHTML('beforeend', '<div class="none"><span>Floor area not published for this project. In a full build, its drawings and photographs go here.</span></div>');
      canvas.classList.remove('drawn');
      if (animate && !reduce) { void canvas.offsetWidth; canvas.classList.add('drawn'); }
    };
    const bar = () => {
      const r = svg.getBoundingClientRect(), k = Math.min(r.width / W, r.height / H), ft = Math.sqrt(S) * zoom * k;
      const n = [5, 10, 20, 50].find(f => f * ft >= 36) || 50;
      root.querySelector('.scale i').style.width = n * ft + 'px'; root.querySelector('.scale span').textContent = n + ' ft';
    };

    root.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => {
      filter = b.dataset.f;
      root.querySelectorAll('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
      const vis = PROJECTS.filter(p => filter === 'all' || p.type === filter);
      if (!vis.some(p => p.id === current)) current = vis[0].id;
      list(); show(current, true);
    }));
    const fromHash = animate => {
      const id = location.hash.slice(1);
      if (!PROJECTS.some(p => p.id === id)) return false;
      filter = 'all'; root.querySelectorAll('.filters button').forEach(x => x.setAttribute('aria-pressed', x.dataset.f === 'all'));
      current = id; list(); show(id, animate); bar(); root.scrollIntoView({ block: 'start' });
      return true;
    };
    list(); if (!fromHash(false)) show(current, false);
    bar();
    let wasNarrow = root.clientWidth < 600;
    addEventListener('resize', () => { const n = root.clientWidth < 600; if (n !== wasNarrow) { wasNarrow = n; show(current, false); } bar(); });
    addEventListener('hashchange', () => fromHash(true));
  }

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const I = {
      cross: '<circle cx="12" cy="12" r="5"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/>',
      pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
      home: '<path d="M4 11l8-6 8 6v9H4z"/><path d="M10 20v-5h4v5"/>',
      plan: '<path d="M4 4h16v16H4z"/><path d="M4 12h8V4M12 12v8"/>',
      seal: '<circle cx="12" cy="10" r="6"/><path d="M9 15l-2 6 5-2 5 2-2-6"/>',
      phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
      mail: '<path d="M3 6h18v12H3z"/><path d="m3 7 9 6 9-6"/>',
      people: '<circle cx="9" cy="9" r="3"/><circle cx="17" cy="10" r="2.5"/><path d="M3 19c0-3 3-5 6-5s6 2 6 5M15 15c3 0 6 1.5 6 4"/>'
    };
    const CYCLE = [['Since 1984 · Port Alder', 'cross'], ['New homes', 'home'], ['Remodels & additions', 'plan'], ['Commercial & civic', 'plan'], ['Planning approvals', 'seal']];
    const label = () => {
      document.querySelectorAll('a[href^="tel"]').forEach(a => { a.dataset.tag = 'Call the studio'; a.dataset.tagIcon = 'phone'; });
      document.querySelectorAll('a[href^="mailto"]').forEach(a => { a.dataset.tag = 'Email Rolf'; a.dataset.tagIcon = 'mail'; });
      document.querySelectorAll('.index button').forEach(b => { b.dataset.tag = 'Draw ' + b.querySelector('span').textContent; b.dataset.tagIcon = 'pen'; });
      document.querySelectorAll('.filters button').forEach(b => { b.dataset.tag = 'Show ' + b.textContent.toLowerCase(); b.dataset.tagIcon = 'plan'; });
      document.querySelectorAll('.canvas').forEach(c => { c.dataset.tag = 'Plan sketch'; c.dataset.tagIcon = 'cross'; });
      document.querySelectorAll('.rev').forEach(t => { t.dataset.tag = 'From the other side of the table'; t.dataset.tagIcon = 'seal'; });
      document.querySelectorAll('.principals').forEach(t => { t.dataset.tag = 'Three principals'; t.dataset.tagIcon = 'people'; });
    };
    label();
    document.querySelector('.index')?.addEventListener('click', label);
    document.querySelector('.filters')?.addEventListener('click', () => setTimeout(label));
    const tag = document.createElement('div'); tag.className = 'ctag'; tag.setAttribute('aria-hidden', 'true');
    tag.innerHTML = '<span class="ctag-box"><span class="ctag-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></svg></span><span class="ctag-txt"></span><i class="ctag-ping"></i></span>';
    document.body.append(tag);
    const box = tag.firstChild, ico = box.querySelector('svg'), txt = box.querySelector('.ctag-txt');
    let shown = '', k = 0, ctx = null, mx = 0, my = 0, x = 0, y = 0, seen = false, raf = 0;
    const show = (t, icon) => {
      if (t === shown) return;
      shown = t; txt.textContent = t; ico.innerHTML = I[icon] || I.cross;
      if (!reduce) { box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop'); }
    };
    show(...CYCLE[0]);
    setInterval(() => { if (!ctx && tag.classList.contains('on') && !reduce) { k = (k + 1) % CYCLE.length; show(...CYCLE[k]); } }, 2400);
    const tick = () => {
      raf = 0;
      const px = x; x += (mx - x) * 0.22; y += (my - y) * 0.22;
      if (reduce || Math.abs(mx - x) + Math.abs(my - y) < 0.3) { x = mx; y = my; }
      const tilt = reduce ? 0 : Math.max(-6, Math.min(6, (x - px) * 0.7));
      tag.style.transform = `translate3d(${x + 16}px,${y + 20}px,0) rotate(${tilt}deg)`;
      if (x !== mx || y !== my) raf = requestAnimationFrame(tick);
    };
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX; my = e.clientY;
      if (!seen) { seen = true; x = mx; y = my; }
      const t = e.target.closest ? e.target : null;
      tag.classList.toggle('on', !(t && t.closest('input,textarea,select,.drawer')));
      const el = t && t.closest('[data-tag]');
      if (el !== ctx || (el && el.dataset.tag !== shown)) { ctx = el; if (el) show(el.dataset.tag, el.dataset.tagIcon); else show(...CYCLE[k]); }
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => tag.classList.remove('on'));
  }

  document.querySelectorAll('[data-demo-form]').forEach(box => {
    const form = box.querySelector('form');
    form.addEventListener('submit', e => {
      e.preventDefault();
      let first = null;
      form.querySelectorAll('[required]').forEach(input => {
        const bad = !input.value.trim();
        input.closest('.field').classList.toggle('bad', bad); input.setAttribute('aria-invalid', bad);
        if (bad && !first) first = input;
      });
      if (first) { first.focus(); return; }
      box.classList.add('sent'); box.querySelector('.done').focus();
    });
  });
})();

if (typeof module !== 'undefined') module.exports = { PROJECTS, TYPES, areaText };
