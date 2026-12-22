const PLANS = {
  w1: {
    park: 'northpark', name: 'North Park, standard plan 1', tab: 'North Park', sf: 1160, offices: 3, foot: [[0, 0, 23.7, 46.9]],
    rooms: [['rec', 'Reception', '10 × 11 ft', 0, 36, 10, 10.9], ['front', 'Front office', '13.5 × 11 ft', 10.2, 36, 13.5, 10.9], ['open', 'Open office', '14.5 × 18 ft', 0, 10, 14.6, 18],
      ['o1', 'Back office', '11 × 10 ft', 0, 0, 11, 10], ['o2', 'Corner office', '12 × 10 ft', 11.2, 0, 12.5, 10], ['file', 'File room', '5.5 × 7.5 ft', 0, 28.1, 5.8, 7.9], ['wc', 'Restrooms', '', 17.1, 10, 6.6, 14.5]],
    walls: [['h', 0, 0, 23.7, 't', [], [[6.3, 9.7], [12.7, 16]]], ['v', 23.7, 0, 46.9, 't', [], []], ['v', 0, 0, 46.9, 'l', [[41.9, 44.9]], []], ['h', 46.9, 0, 23.7, 'l', [], [[2.3, 5.6], [19, 22.3]]],
      ['h', 10, 0, 23.7, 'm', [[7.6, 10.6], [11.6, 14.5]], []], ['v', 11.1, 0, 10, 'm', [], []], ['v', 17, 10, 30.7, 'm', [[10.5, 13.5], [21, 24], [25, 28]], []], ['h', 17.2, 17, 23.7, 'm', [], []], ['h', 24.5, 17, 23.7, 'm', [], []], ['h', 30.7, 17, 23.7, 'm', [], []],
      ['h', 28.1, 0, 5.8, 'm', [], []], ['v', 5.8, 31.6, 36, 'm', [], []], ['h', 36, 0, 5.8, 'm', [], []], ['h', 35.9, 13.5, 23.7, 'm', [], []], ['v', 10.1, 35.8, 46.9, 'm', [], []]],
    coffee: [14.7, 14.5, 2.1, 5.5], hvac: [18.6, 27.6, 2.8, 2.4], sign: [10.1, 36.6, 46.4], entry: ['v', 0, 41.9, 44.9],
    seats: [[14.5, 40], [3, 39], [3, 4.6], [15, 4.6], [1.4, 14.6], [8, 14.6], [1.4, 22], [8, 22]],
  },
  b1225: {
    park: 'northpark', name: '1225 North Park, Suite B', tab: '1225 B', sf: 1160, offices: 3, foot: [[0, 0, 24.4, 47.7]],
    rooms: [['rec', 'Reception', '11 × 10 ft', 0, 37.4, 11, 10.3], ['front', 'Front office', '12.5 × 11 ft', 11.2, 36.6, 13.2, 11.1], ['mid', 'Middle office', '12.5 × 11 ft', 11.2, 25.1, 13.2, 11.5], ['open', 'Open office', '', 0, 0, 13.6, 16.2],
      ['o1', 'Back office', '11 × 10 ft', 13.7, 0, 10.7, 10.1], ['file', 'Storage', '', 0, 16.4, 6.8, 7.1], ['wc', 'Restroom', '', 0, 23.7, 6.8, 7.3]],
    walls: [['h', 0, 0, 24.4, 't', [], [[1.5, 4.9], [19.5, 22.8]]], ['v', 24.4, 0, 47.7, 't', [], []], ['v', 0, 0, 47.7, 'l', [], []], ['h', 47.7, 0, 24.4, 'l', [[7.6, 10.6]], [[3.8, 7.4], [16.9, 20.4]]],
      ['v', 13.6, 0, 10.1, 'm', [], []], ['h', 10.1, 13.6, 24.4, 'm', [[20.5, 23.6]], []], ['h', 16.2, 0, 6.8, 'm', [], []], ['v', 6.8, 13.6, 37.4, 'm', [[16.7, 19.7], [27.5, 30.6], [31.5, 34.6]], []], ['h', 23.6, 0, 6.8, 'm', [], []], ['h', 31, 0, 6.8, 'm', [], []], ['h', 37.4, 0, 6.8, 'm', [], []],
      ['h', 25.1, 14.8, 24.4, 'm', [], []], ['v', 11.1, 28.7, 36.9, 'm', [], []], ['h', 36.6, 11.1, 24.4, 'm', [], []], ['v', 11.1, 40.1, 47.7, 'm', [], []]],
    coffee: [7, 20.8, 2, 5.6], hvac: [2.2, 34.4, 3, 2.4], sign: [11.1, 40.3, 47.5], entry: ['h', 47.7, 7.6, 10.6],
    seats: [[15.2, 40.8], [2.4, 40.8], [16.5, 29.6], [16.4, 4.6], [1.3, 4.6], [7.6, 4.6], [10.4, 14.2], [17.8, 14.2]],
  },
  p1: {
    park: 'southpark', name: 'South Park, standard plan 1', tab: 'South Park', sf: 1152, offices: 3, foot: [[0, 0, 22.8, 44.8]],
    rooms: [['rec', 'Reception', '15 × 9 ft', 0, 29.7, 9.1, 15.1], ['front', 'Front office', '11 × 14 ft', 9.2, 33.8, 13.6, 11], ['open', 'Open office', '13 × 23.5 ft', 9.8, 9.9, 13, 23.8], ['o1', 'Back office', '10 × 13 ft', 0, 0, 13, 9.8], ['o2', 'Corner office', '10 × 10 ft', 13.1, 0, 9.7, 9.8],
      ['file', 'File niche', '', 0, 23.9, 10.1, 5.7], ['wc', 'Restrooms', '', 0, 9.9, 4.3, 13.8]],
    walls: [['h', 0, 0, 22.8, 't', [], [[8.3, 12.3], [13.7, 17.7]]], ['v', 22.8, 0, 44.8, 't', [], []], ['v', 0, 0, 44.8, 'l', [[41.5, 44.4]], []], ['h', 44.8, 0, 22.8, 'l', [], [[2.4, 6.3], [13.7, 17.7]]],
      ['h', 9.8, 0, 22.8, 'm', [[9.6, 12.6], [13.6, 16.5]], []], ['v', 13, 0, 9.8, 'm', [], []], ['v', 4.3, 9.9, 23.7, 'm', [[10.3, 13.3], [20.4, 23.3]], []], ['h', 17, 0, 4.3, 'm', [], []], ['h', 13.6, 4.4, 9.6, 'm', [], []], ['v', 9.6, 13.6, 20.1, 'm', [[15.3, 18.4]], []], ['h', 20.1, 4.4, 9.6, 'm', [], []],
      ['h', 23.8, 0, 8.6, 'm', [], []], ['h', 29.6, 0, 10.2, 'm', [], []], ['v', 10.1, 27.8, 29.6, 'm', [], []], ['h', 33.7, 12.5, 22.8, 'm', [], []], ['v', 9.1, 33.7, 44.8, 'm', [], []]],
    hvac: [5, 17.2, 2.6, 2.4], sign: [9.1, 34, 44.4], entry: ['v', 0, 41.5, 44.4],
    seats: [[13.4, 38], [2, 34], [4, 4.6], [15.4, 4.6], [17, 14.4], [17, 21.4], [10.6, 22.4], [17, 28.4]],
  },
  a1: {
    park: 'southpark', name: '4160 South Park Drive, Suite A1', tab: '4160 A1', sf: 1720, offices: 5, foot: [[0, 0, 23.1, 45], [23.1, 25.9, 23.2, 24.8]], next: [[23.1, 5.7, 23.2, 20.2]], // next: the suite next door
    rooms: [['rec', 'Reception', '15 × 9 ft', 13.9, 29.6, 9, 15.4], ['rec2', 'Second reception', '15 × 9 ft', 23.3, 35.7, 9.2, 15], ['front', 'Front office', '11 × 14 ft', 0, 33.8, 13.7, 11.2], ['o5', 'Corner office', '11 × 14 ft', 32.7, 39.7, 13.6, 11], ['open', 'Open office', '13 × 13 ft', 33.5, 26, 12.8, 13.6], ['area', 'Open area', '10 × 14.5 ft', 0, 0, 9.8, 14.4],
      ['o1', 'Back office', '10 × 13 ft', 9.9, 0, 13, 9.9], ['o2', 'Office', '9 × 9 ft', 0, 14.5, 9.1, 9], ['o3', 'Office', '10 × 9 ft', 0, 23.6, 9.1, 10], ['kit', 'Kitchen', '', 23.3, 29.6, 10.2, 6], ['file', 'File niche', '', 12.8, 10, 10.2, 5.7]],
    walls: [['h', 0, 0, 23.1, 't', [], [[5.2, 9.1], [10.6, 14.7]]], ['v', 23.1, 0, 25.9, 't', [], []], ['h', 25.9, 23.1, 46.3, 't', [], []], ['v', 46.3, 25.9, 50.7, 't', [], []], ['v', 0, 0, 45, 'l', [], [[17.5, 22.5], [24.2, 29.2]]], ['h', 45, 0, 23.1, 'l', [[14.4, 17.3]], [[5.2, 9.1]]], ['h', 50.7, 23.1, 46.3, 'l', [], [[25.9, 29.8], [37, 41]]],
      ['v', 9.8, 0, 9.9, 'm', [], []], ['h', 9.9, 13.4, 23.1, 'm', [], []], ['h', 15.7, 12.7, 23.1, 'm', [], []], ['v', 12.7, 13.8, 15.7, 'm', [], []], ['h', 14.4, 0, 9.1, 'm', [], []], ['h', 23.5, 0, 9.1, 'm', [], []], ['v', 9.1, 14.4, 33.7, 'm', [[20, 22.9], [24, 26.8]], []], ['h', 33.7, 0, 10.4, 'm', [], []], ['v', 13.8, 33.7, 45, 'm', [], []],
      ['v', 13.3, 19.4, 26, 'm', [[21.2, 24.7]], []], ['h', 19.4, 13.3, 18.5, 'm', [], []], ['h', 26, 13.3, 18.5, 'm', [], []], ['v', 18.5, 15.7, 26, 'm', [[16.2, 19.2]], []], ['h', 22.9, 18.5, 23.1, 'm', [], []], ['h', 29.5, 14.3, 32.2, 'm', [], []], ['v', 28, 25.9, 29.5, 'm', [], []],
      ['v', 23.1, 29.5, 50.7, 'm', [[47.3, 50.3]], []], ['h', 35.6, 23.1, 32.2, 'm', [], []], ['v', 33.5, 32.7, 35.4, 'm', [], []], ['v', 32.6, 39.6, 50.7, 'm', [], []], ['h', 39.6, 36, 46.3, 'm', [], []]],
    coffee: [23.5, 30.2, 2, 4.6], hvac: [15.2, 22.8, 2.6, 2.4], sign: [23.1, 32, 44.6], entry: ['h', 45, 14.4, 17.3],
    seats: [[1.4, 38], [15.6, 34], [36.6, 44], [12.4, 4.6], [2, 27.8], [2, 18.4], [2, 3.6], [2, 9.6], [35, 30], [25.4, 40], [40.4, 34.6], [7.6, 38]],
  },
  ij: {
    park: 'southpark', name: '4160 South Park Drive, Suite IJ', tab: '4160 IJ', sf: 2304, offices: 9, foot: [[0, 5.7, 22.8, 44.4], [22.8, 0, 22.9, 44.3]],
    rooms: [['rec', 'Reception', '9 × 20.5 ft', 13.7, 29.5, 9, 20.6], ['front', 'Front office', '11 × 14 ft', 0, 39.2, 13.5, 10.9], ['o9', 'Front office', '11 × 14 ft', 32.3, 33.5, 13.4, 10.8], ['o8', 'Office', '15 × 9 ft', 23, 33.5, 9.1, 10.8], ['o1', 'Back office', '10 × 10 ft', 0, 5.7, 9.7, 9.7], ['o2', 'Back office', '10 × 13 ft', 9.8, 5.7, 12.9, 9.7],
      ['o3', 'Back office', '10 × 13 ft', 23, 0, 13, 9.6], ['o4', 'Corner office', '13 × 10 ft', 36.1, 0, 9.6, 13.4], ['o5', 'Side office', '10 × 9 ft', 36.1, 13.6, 9.6, 9.5], ['o6', 'Side office', '10 × 9 ft', 36.1, 23.3, 9.6, 10], ['proc', 'File and processing', '10 × 17 ft', 0, 21.1, 8.7, 18], ['kit', 'Kitchen area', '', 18.4, 22.7, 9, 6.6]],
    walls: [['h', 5.7, 0, 22.8, 't', [], [[5, 9], [10.4, 14.3]]], ['h', 0, 22.8, 45.7, 't', [], [[31.3, 35.3], [36.7, 40.7]]], ['v', 45.7, 0, 44.3, 't', [], [[17, 22], [24.4, 29.3]]], ['v', 0, 5.7, 50.1, 'l', [], []], ['h', 50.1, 0, 22.8, 'l', [], [[5, 9], [16.3, 20.2]]], ['h', 44.3, 22.8, 45.7, 'l', [[28.7, 31.6]], [[36.7, 40.7]]],
      ['h', 15.4, 0, 22.8, 'm', [[6.3, 9.3], [10.2, 13.1]], []], ['v', 9.7, 5.7, 15.4, 'm', [], []], ['h', 21, 0, 8.7, 'm', [], []], ['v', 8.7, 21, 39.1, 'm', [[35.8, 38.7]], []], ['h', 39.1, 0, 13.8, 'm', [[10.2, 13.1]], []], ['v', 13.6, 39.1, 50.1, 'm', [], []],
      ['v', 13.1, 19.3, 25.7, 'm', [[20.9, 24.2]], []], ['h', 19.3, 13.1, 18.3, 'm', [], []], ['h', 25.7, 13.1, 18.3, 'm', [], []], ['v', 18.4, 15.6, 25.7, 'm', [[15.9, 18.9]], []], ['h', 22.6, 18.4, 27.4, 'm', [], []], ['v', 22.8, 0, 22.6, 'm', [], []], ['v', 27.4, 15.6, 25.7, 'm', [[15.9, 18.9]], []], ['h', 19.3, 27.6, 32.6, 'm', [], []], ['h', 25.7, 27.6, 32.6, 'm', [], []], ['v', 32.6, 19.3, 25.7, 'm', [[20.9, 24.2]], []],
      ['h', 29.3, 14.1, 31.6, 'm', [], []], ['v', 22.8, 33.2, 50.1, 'm', [[47, 49.9]], []], ['v', 36, 0, 33.2, 'm', [[10.1, 13], [19.8, 22.7], [23.8, 26.7]], []], ['h', 9.6, 22.8, 36, 'm', [[32.6, 35.5]], []], ['h', 13.5, 36, 45.7, 'm', [], []], ['h', 23.2, 36, 45.7, 'm', [], []], ['h', 15.5, 22.8, 33.1, 'm', [], []], ['v', 33.1, 13.6, 15.6, 'm', [], []],
      ['h', 33.4, 22.8, 45.7, 'm', [[23.5, 26.4], [32.6, 35.5]], []], ['v', 32.2, 33.4, 44.3, 'm', [], []]],
    coffee: [23.4, 22.9, 3.9, 1.8], hvac: [15.2, 22.6, 2.6, 2.4], sign: [22.8, 34, 46.6], entry: ['v', 22.8, 47, 49.9],
    seats: [[1.4, 43.6], [16, 37], [33.6, 38], [25, 38], [2.2, 10], [11, 10], [24.2, 4.6], [38.4, 5.4], [38.4, 17.6], [38.4, 27.4], [1.8, 26], [1.8, 32.6], [7.6, 43.6], [39.8, 38], [17, 10], [30.2, 4.6]],
  },
};

const MODEL = { w: 1000, h: 790 };
function drawModel(plan) {
  const C = .82, S = .56, Z = .86, r = n => Math.round(n * 10) / 10;
  const W = Math.max(...plan.foot.map(f => f[0] + f[2])), D = Math.max(...plan.foot.map(f => f[1] + f[3]));
  const bx0 = -10.5, bx1 = W + 2, by0 = -2, by1 = D + 3, T = 3.4;
  const bw = (bx1 + by1 - bx0 - by0) * C, bh = (by1 - bx0 - by0 + bx1) * S + (7 + T) * Z;
  const k = Math.min(MODEL.w / bw, MODEL.h / bh);
  const ox = (MODEL.w - bw * k) / 2 - (bx0 + by0) * C * k, oy = (MODEL.h - bh * k) / 2 + (bx1 - by0) * S * k + 7 * Z * k;
  const P = (x, y, z = 0) => [r((x + y) * C * k + ox), r((y - x) * S * k - z * Z * k + oy)];
  const poly = (pts, c, extra = '') => `<path class="${c}" d="M${pts.map(p => p.join(' ')).join('L')}Z"${extra}/>`;
  const floor = (x, y, w, d, c, extra) => poly([P(x, y), P(x + w, y), P(x + w, y + d), P(x, y + d)], c, extra);
  const box = (x, y, w, d, h, c, z = 0) => poly([P(x, y, z), P(x, y + d, z), P(x, y + d, z + h), P(x, y, z + h)], c + ' sx') +
    poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], c + ' sy') +
    poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], c + ' st');
  const onWall = (x, y, z, size, c, text, attr = '') => { const p = P(x, y, z); return `<text class="${c}" transform="matrix(${C} ${S} 0 1 ${p[0]} ${p[1]})" font-size="${r(size * k)}"${attr}>${text}</text>`; };

  const items = [], put = (x, y, w, d, svg, nudge = 0) => items.push([(y + d / 2) - (x + w / 2) + nudge, svg]);
  const H = { t: 7, m: 2.7, l: .9 }, t = .5;
  plan.walls.forEach(([dir, at, a, b, hk, gaps, wins]) => {
    const h = H[hk], cuts = [...gaps].sort((p, q) => p[0] - q[0]), runs = [];
    let from = a;
    cuts.forEach(([g0, g1]) => { if (g0 > from) runs.push([from, g0]); from = g1; });
    if (from < b) runs.push([from, b]);
    runs.forEach(([p, q]) => {
      const n = Math.max(1, Math.ceil((q - p) / 3)), len = (q - p) / n;
      for (let i = 0; i < n; i++) {
        const s = p + i * len;
        if (dir === 'h') put(s, at - t / 2, len, t, box(s, at - t / 2, len, t, h, 'wl'));
        else put(at - t / 2, s, t, len, box(at - t / 2, s, t, len, h, 'wl'));
      }
    });
    wins.forEach(([p, q]) => {
      const z0 = hk === 't' ? 2.6 : h, z1 = hk === 't' ? 6 : h + .9;
      if (dir === 'h') put(p, at + t, q - p, 0, poly([P(p, at + t / 2, z0), P(q, at + t / 2, z0), P(q, at + t / 2, z1), P(p, at + t / 2, z1)], 'gl'), 1.6);
      else put(at - t, p, 0, q - p, poly([P(at - t / 2, p, z0), P(at - t / 2, q, z0), P(at - t / 2, q, z1), P(at - t / 2, p, z1)], 'gl'), 1.6);
    });
  });
  const [ed, ea, e0, e1] = plan.entry;
  if (ed === 'v') put(ea - 2.8, e0, 2.8, .3, box(ea - 2.9, e0 - .2, 2.9, .3, 5.4, 'dr'), 1); else put(e0, ea, .3, 2.8, box(e0 - .2, ea, .3, 2.9, 5.4, 'dr'), 1);
  if (plan.coffee) {
    const [x, y, w, d] = plan.coffee, c = P(x + w / 2, y + d / 2, 4.4);
    put(x, y, w, d, `<g class="hot h-coffee">${box(x, y, w, d, 2.5, 'cf')}${box(x + w * .3, y + d * .3, .9, .9, .8, 'cup', 2.5)}<path class="steam" d="M${c[0] - 6} ${c[1]}q-7-9 0-18t0-18M${c[0] + 7} ${c[1]}q-7-9 0-18t0-18"/></g>`, 1.2);
  }
  { const [x, y, w, d] = plan.hvac, c = P(x + w / 2, y + d / 2, 4.6); put(x, y, w, d, `<g class="hot h-air">${box(x, y, w, d, 3.4, 'ac')}<g class="puff"><path d="M${c[0] - 20} ${c[1]}q10-10 20 0t20 0"/><path d="M${c[0] - 20} ${c[1] - 13}q10-10 20 0t20 0"/><path d="M${c[0] - 20} ${c[1] - 26}q10-10 20 0t20 0"/></g></g>`, 1.2); }
  const lines = [], net = P(plan.hvac[0] + 1, plan.hvac[1] + 1);
  plan.seats.forEach(([x, y], i) => {
    const s = P(x + 2.5, y - 1.5), u = k, shirt = i % 5;
    const person = `<g class="pn p${shirt}"><ellipse cx="${s[0]}" cy="${r(s[1] - 1.9 * u)}" rx="${r(.95 * u)}" ry="${r(1.5 * u)}"/><circle cx="${s[0]}" cy="${r(s[1] - 4 * u)}" r="${r(.78 * u)}"/></g>`;
    put(x, y - 2, 5, 4.4, `<g class="seat" data-seat="${i}" style="--i:${i}">${box(x + 1.5, y - 2.6, 2, 1.8, 1.4, 'ch')}${person}${box(x, y, 5, 2.4, 2.2, 'dk')}${box(x + 1.6, y + .9, 1.9, .3, 1.4, 'mo', 2.3)}</g>`, .8);
    const p = P(x + 2.5, y + 1.2), m = P(plan.hvac[0] + 1, y + 1.2);
    lines.push(`<path class="wire" data-seat="${i}" d="M${net.join(' ')}L${m.join(' ')}L${p.join(' ')}"/>`);
  });
  const cars = [[D - 15, 0], [D - 31, 1], [D - 47 < 2 ? 2 : D - 47, 2]].filter((c, i, a) => i === 0 || a[i - 1][0] - c[0] > 13);
  cars.forEach(([y, i]) => put(-8.6, y, 5, 12, `<g class="car" data-car="${i}" style="--i:${i}">${box(-8.6, y, 5, 12, 2.1, 'cr c' + i, .7)}${box(-8, y + 3, 3.8, 5.6, 1.5, 'cg', 2.8)}</g>`, 2));
  [D - 17, D - 33].forEach(y => { const a = P(-2.4, y), b = P(-2.4, y, 8.5); put(-2.4, y, .2, .2, `<g class="lampost"><path d="M${a.join(' ')}L${b.join(' ')}"/><circle class="glow" cx="${b[0]}" cy="${b[1]}" r="${r(2.6 * k)}"/><circle class="bulb" cx="${b[0]}" cy="${b[1]}" r="${r(.6 * k)}"/></g>`, 1); });
  for (let x = 1; x < W; x += 5.4) { if (ed === 'h' && x > e0 - 3 && x < e1 + 1) continue; const yb = plan.foot.filter(f => x >= f[0] && x <= f[0] + f[2]).map(f => f[1] + f[3])[0] || D, p = P(x, yb + 1.6, .8); put(x, yb + 1.2, 1, 1, `<ellipse class="shb" cx="${p[0]}" cy="${p[1]}" rx="${r(1.4 * k)}" ry="${r(1.05 * k)}"/>`, 3); }
  const [sx, s0, s1] = plan.sign, sl = s1 - s0, sxf = sx - .3;
  items.push([s1 - sx + .6, `<g class="wsign">${poly([P(sxf, s0, .5), P(sxf, s1, .5), P(sxf, s1, 2.5), P(sxf, s0, 2.5)], 'brs')}${onWall(sxf, (s0 + s1) / 2, 1.05, 1.25, 'wname', '', ` data-fit="${r(sl * k * .9)}" data-max="${r(1.25 * k)}"`)}</g>`]);
  items.sort((a, b) => a[0] - b[0]);

  const base = floor(bx0, by0, bx1 - bx0, by1 - by0, 'lawn2') +
    poly([P(bx0, by0), P(bx0, by1), P(bx0, by1, -T), P(bx0, by0, -T)], 'bsx') + poly([P(bx0, by1), P(bx1, by1), P(bx1, by1, -T), P(bx0, by1, -T)], 'bsy') +
    floor(bx0, by0, 8, by1 - by0, 'lot') + floor(-2.3, by0, 2.1, by1 - by0, 'walk');
  const bays = []; for (let y = D - 1.5; y > 0; y -= 15.8) bays.push(`<path class="bay" d="M${P(bx0 + .6, y).join(' ')}L${P(-3, y).join(' ')}"/>`);
  const py0 = by0 + (by1 - by0) * .2, py1 = by1 - (by1 - by0) * .2, pl = (py1 - py0) * k * .94;
  const plate = poly([P(bx0, py0, -.5), P(bx0, py1, -.5), P(bx0, py1, -T + .4), P(bx0, py0, -T + .4)], 'brs') +
    onWall(bx0, (py0 + py1) / 2, -T + 1.0, 1.9, 'bname', '', ` data-fit="${r(pl)}" data-max="${r(1.95 * k)}"`);
  const next = (plan.next || []).map(f => floor(...f, 'nx')).join('');
  const floors = next + plan.foot.map(f => floor(...f, 'fl')).join('');
  const rooms = plan.rooms.map(([rid, , , x, y, w, d]) => floor(x + .2, y + .2, w - .4, d - .4, 'rm' + (rid === 'wc' || rid === 'kit' ? ' tile' : ''), ` data-room="${rid}"`)).join('');

  const roof = plan.foot.map((f, i) => [f, i]).sort((a, b) => (a[0][1] + a[0][3] / 2 - a[0][0]) - (b[0][1] + b[0][3] / 2 - b[0][0])).map(([[x, y, w, d]]) => {
    const h = 8, q = 4.6, o = 1.1, m = x + w / 2; let s = '';
    s += poly([P(x, y), P(x, y + d), P(x, y + d, h), P(x, y, h)], 'ow ox') + poly([P(x, y + d), P(x + w, y + d), P(x + w, y + d, h), P(x, y + d, h)], 'ow oy');
    for (let v = y + 4; v < y + d - 5; v += 8) s += poly([P(x, v, 2.6), P(x, v + 3.6, 2.6), P(x, v + 3.6, 6.2), P(x, v, 6.2)], 'ogl');
    for (let v = x + 3; v < x + w - 4; v += 8) s += poly([P(v, y + d, 2.6), P(v + 3.6, y + d, 2.6), P(v + 3.6, y + d, 6.2), P(v, y + d, 6.2)], 'ogl');
    return s + poly([P(x - o, y - o, h), P(x + w + o, y - o, h), P(m, y + 5, h + q)], 'rf r3') + poly([P(x + w + o, y - o, h), P(x + w + o, y + d + o, h), P(m, y + d - 5, h + q), P(m, y + 5, h + q)], 'rf r2') + poly([P(x - o, y - o, h), P(x - o, y + d + o, h), P(m, y + d - 5, h + q), P(m, y + 5, h + q)], 'rf r1') +
      poly([P(x - o, y + d + o, h), P(x + w + o, y + d + o, h), P(m, y + d - 5, h + q)], 'rf r3');
  }).join('');

  const at = {};
  plan.rooms.forEach(([rid, , , x, y, w, d]) => { const p = P(x + w / 2, y + d / 2, 3); at[rid] = [p[0] / MODEL.w * 100, p[1] / MODEL.h * 100]; });
  const spot = (x, y, z) => { const p = P(x, y, z); return [p[0] / MODEL.w * 100, p[1] / MODEL.h * 100]; };
  at['f-air'] = spot(plan.hvac[0] + 1.4, plan.hvac[1] + 1.2, 8); if (plan.coffee) at['f-coffee'] = spot(plan.coffee[0] + 1, plan.coffee[1] + 2, 7.5);
  at['f-park'] = spot(-6, D - 9, 6); at['f-net'] = spot(W / 2, D * .45, 4); at['f-carpet'] = spot(W / 2, D * .45, 2);
  const svg = `<svg viewBox="0 0 ${MODEL.w} ${MODEL.h}" aria-hidden="true" focusable="false"><g class="base">${base}${bays.join('')}${plate}</g><g class="fls">${floors}${rooms}</g><g class="wires">${lines.join('')}</g><g class="things">${items.map(i => i[1]).join('')}</g><g class="lid">${roof}</g></svg>`;
  return { svg, at };
}


const PARKS = {
  northpark: {
    name: 'North Park', short: 'North Park', town: 'Linden', street: 'North Park',
    facts: [['15', 'acre site'], ['18', 'buildings'], ['100+', 'office suites'], ['1,160–4,608', 'sq ft per suite']],
    roads: 'Minutes from the ring road, and under a quarter mile from the Garden Parkway interchange.',
    perk: 'A handsome stucco-stone façade, and built-in coffee bars.',
    max: 4608,
  },
  southpark: {
    name: 'South Park', short: 'South Park', town: 'Harlan', street: 'South Park Drive',
    facts: [['10', 'buildings'], ['50+', 'office suites'], ['1,152–5,760', 'sq ft per suite'], ['Ground', 'floor, every suite']],
    roads: 'Minutes from the ring road, with the outerbelt close by and the city a short drive away.',
    perk: 'Every suite on the ground floor, with parking a few steps from its own entrance.',
    max: 5760,
  },
};

const SUITES = [
  ['1225', 'B', 'northpark', 1160], ['1235', 'F', 'northpark', 1160], ['1245', 'A', 'northpark', 1160],
  ['1265', 'B', 'northpark', 1160], ['1270', 'D', 'northpark', 1160], ['1270', 'F', 'northpark', 1160],
  ['1280', 'F', 'northpark', 1160], ['1285', 'B', 'northpark', 1160], ['1285', 'C', 'northpark', 1160],
  ['4156', 'B', 'southpark', 1152], ['4160', 'A', 'southpark', 1152], ['4160', 'A1', 'southpark', 1720],
  ['4160', 'IJ', 'southpark', 2304], ['4162', 'E', 'southpark', 1152], ['4162', 'F', 'southpark', 1152],
  ['4162', 'G', 'southpark', 1720], ['4172', 'C', 'southpark', 1152], ['4174', 'FG', 'southpark', 2304],
  ['4174', 'I', 'southpark', 1152],
];

const SIZES = [
  ['small', 'A small office', 'about 1,150 sq ft', s => s[3] < 1200],
  ['mid', 'A bit more room', '1,720 sq ft', s => s[3] === 1720],
  ['team', 'Room for a team', '2,304 sq ft', s => s[3] === 2304],
  ['large', 'Larger, or custom', 'up to 5,760 sq ft', () => false],
];

const FEATURES = [
  'Individual heating and cooling', 'High-speed internet access available',
  'Wall-to-wall carpeting', 'Ample, well-lit parking', 'Professional management',
];

const EXACT = { '1225 B': 'b1225', '4160 A1': 'a1', '4160 IJ': 'ij' };
const planFor = s => EXACT[suiteId(s)] || (s[3] === 2304 ? 'ij' : s[3] === 1720 ? 'a1' : s[2] === 'northpark' ? 'w1' : 'p1');

const fmt = n => n.toLocaleString('en-US');
const suiteId = s => `${s[0]} ${s[1]}`;
const suiteAddr = s => `${s[0]} ${PARKS[s[2]].street}, Suite ${s[1]}`;

const doorFace = s => `<span class="kd" aria-hidden="true"><i class="kd-in"></i><i class="kd-leaf"><u></u></i></span><b>${suiteId(s)}</b><span class="kd-s">${fmt(s[3])} sq ft<span class="vh">, ${PARKS[s[2]].short}</span></span>`;

if (typeof module !== 'undefined') module.exports = { PARKS, SUITES, SIZES, FEATURES, fmt, suiteId, suiteAddr, doorFace };

if (typeof document !== 'undefined') {
  document.documentElement.classList.add('js');
  const addFonts = () => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = document.documentElement.dataset.fonts; document.head.append(l); };
  if (document.readyState === 'complete') addFonts(); else addEventListener('load', addFonts);
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const btn = $('.menu-btn'), drawer = $('#drawer');
  if (btn && drawer) {
    const set = open => { btn.setAttribute('aria-expanded', open); drawer.classList.toggle('open', open); document.body.classList.toggle('locked', open); };
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    $$('a', drawer).forEach(a => a.addEventListener('click', () => set(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); } });
  }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, DEFAULT_CO = 'Your Company';
  const fitName = t => {
    const max = +t.dataset.max, room = +t.dataset.fit;
    t.textContent = company || DEFAULT_CO; t.setAttribute('font-size', max);
    const w = t.getComputedTextLength();
    if (w > room) t.setAttribute('font-size', (max * room / w).toFixed(1));
  };
  if (document.fonts) document.fonts.addEventListener('loadingdone', () => $$('[data-fit]').forEach(fitName));
  let company = '';
  try { company = sessionStorage.getItem('kg-co') || ''; } catch (e) {}
  const paint = () => {
    $$('[data-plate-name]').forEach(el => { el.textContent = company || DEFAULT_CO; });
    $$('[data-co]').forEach(input => { if (input.value !== company) input.value = company; });
    $$('[data-fit]').forEach(fitName);
  };
  $$('[data-co]').forEach(input => input.addEventListener('input', () => {
    company = input.value.slice(0, 40);
    try { sessionStorage.setItem('kg-co', company); } catch (e) {}
    paint();
  }));
  paint();

  const askSuite = s => {
    const sel = $('#f-suite');
    if (sel) sel.value = suiteId(s);
    $$('[data-plate-suite]').forEach(el => { el.textContent = suiteAddr(s); });
  };


  const scene = $('[data-enter]'), inside = $('#inside');
  const goTo = el => el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  let liftLid = () => {};
  if (scene && inside) {
    let busy = false;
    const enter = () => {
      if (busy) return;
      const arrive = () => { goTo(inside); $('#in-title').focus({ preventScroll: true }); };
      if (reduce) { scene.classList.add('open'); liftLid(); arrive(); return; }
      busy = true;
      const was = scene.classList.contains('open');
      scene.classList.add('open');
      setTimeout(() => scene.classList.add('walk'), was ? 0 : 1050);
      setTimeout(arrive, was ? 450 : 1600);
      setTimeout(() => { scene.classList.remove('walk'); busy = false; }, was ? 1700 : 2900);
    };
    const bring = () => {
      const r = scene.getBoundingClientRect();
      if (r.bottom > innerHeight || r.top < 60) { scene.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); setTimeout(enter, reduce ? 0 : 450); } else enter();
    };
    scene.addEventListener('click', enter);
    $$('[data-open-door]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); bring(); }));
    $('#co-hero').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); bring(); } });
  }

  if (inside) {
    const stage = $('.model', inside), slot = $('.m-svg', stage), tip = $('.m-tip', stage), range = $('#team'), line = $('.fit-line', inside);
    const tabs = $$('[data-plan-tab]', inside), chips = $('.rooms', inside), feats = $('.comes', inside), say = $('.m-say', inside);
    const cap = id => PLANS[id].seats.length, STEPS = { w1: ['w1', 'a1', 'ij'], b1225: ['b1225', 'a1', 'ij'], p1: ['p1', 'a1', 'ij'], a1: ['a1', 'ij'], ij: ['ij'] };
    const FEATS = [
      ['f-air', 'Heating and cooling', 'Individual heating and cooling in every suite.'], ['f-coffee', 'Coffee bar', ''],
      ['f-net', 'Internet', 'High-speed internet access is available.'], ['f-carpet', 'Carpet', 'Wall-to-wall carpeting.'], ['f-park', 'Parking', ''],
      ['f-care', 'On-site management', 'Professionally managed. The management office is at 1285 North Park, Suite E.'],
    ];
    let base = 'w1', cur = '', at = {}, team = +range.value, suite = null, active = '', lidDone = false, told = 'small';

    const point = (key, label, text) => {
      active = key; stage.dataset.on = key;
      $$('[data-room]', slot).forEach(p => p.classList.toggle('on', p.dataset.room === key));
      [...$$('button', chips), ...$$('button', feats)].forEach(b => b.setAttribute('aria-pressed', b.dataset.key === key));
      const p = at[key];
      tip.hidden = !p || !label;
      if (p) { tip.textContent = label; tip.style.left = Math.max(16, Math.min(84, p[0])) + '%'; tip.style.top = p[1] + '%'; }
      say.textContent = text || 'Tap a room, or see what comes with the suite.';
    };
    const chip = (key, label, small, text, quiet) => {
      const li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.dataset.key = key; b.setAttribute('aria-pressed', 'false'); b.textContent = label;
      if (small) { const s = document.createElement('small'); s.textContent = small; b.append(' ', s); }
      b.addEventListener('click', () => {
        toggle(key, quiet ? '' : label, text);
        const r = stage.getBoundingClientRect();
        if (active && !quiet && r.bottom < innerHeight * .45) stage.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      });
      li.append(b); return li;
    };
    const toggle = (key, label, text) => active === key ? point('', '', '') : point(key, label, text);
    const roomText = r => `${r[1]}${r[2] ? ', ' + r[2] : ''}.`;

    const seat = () => {
      const p = PLANS[cur], over = team > cap(cur), left = cap(cur) - team, id = suite ? suiteId(suite) : '', word = team === 1 ? 'person' : 'people';
      $$('[data-seat]', slot).forEach(g => g.classList.toggle('in', +g.dataset.seat < team));
      $('.team-n', inside).textContent = team; $('.team-w', inside).textContent = word;
      range.setAttribute('aria-valuetext', `${team} ${word}`);
      range.style.setProperty('--f', (team - 1) / (range.max - 1) * 100 + '%');
      line.innerHTML = over ? '<b>You’d fill this one.</b> Suites go up to 4,608 sq ft at North Park and 5,760 sq ft at South Park, or ask about a custom plan.'
        : left === 0 ? `<b>A full house.</b> Every desk we drew in ${fmt(p.sf)} sq ft is taken.`
        : left <= 2 ? `<b>A snug fit.</b> ${left} desk${left > 1 ? 's' : ''} to spare in ${fmt(p.sf)} sq ft.`
        : `<b>Room to grow.</b> ${left} desks to spare in ${fmt(p.sf)} sq ft.`;
      $('.sp-sf', inside).textContent = fmt(p.sf) + ' sq ft'; $('.sp-of', inside).textContent = p.offices; $('.sp-n', inside).textContent = 'about ' + cap(cur);
      $('.m-name', inside).textContent = suite ? suiteAddr(suite) : p.name;
      $('.m-src', inside).textContent = !suite || EXACT[id] === cur ? 'Drawn from Parkside’s own floor plan.'
        : `Shown on ${cur === 'w1' || cur === 'p1' ? 'the park’s standard plan' : 'the plan for ' + p.tab}. The layout of ${id} may differ.`;
      $('.in-ask', inside).textContent = over ? 'Ask Ben about a larger suite' : `Ask Ben about ${suite ? id : fmt(p.sf) + ' sq ft'}`;
      const s = over ? 'large' : p.sf === 2304 ? 'team' : p.sf === 1720 ? 'mid' : 'small';
      if (s !== told) { told = s; document.dispatchEvent(new CustomEvent('kg-size', { detail: s })); }
    };
    const draw = id => {
      if (id === cur) return;
      cur = id; const p = PLANS[id], m = drawModel(p); at = m.at;
      slot.innerHTML = m.svg;
      stage.classList.remove('fresh'); void stage.offsetWidth; stage.classList.add('fresh');
      $$('[data-fit]', slot).forEach(fitName);
      tabs.forEach(b => b.setAttribute('aria-pressed', b.dataset.planTab === id || (id === 'b1225' && b.dataset.planTab === 'w1')));
      chips.replaceChildren(...p.rooms.filter(r => r[0] !== 'wc').map(r => chip(r[0], r[1], r[2], roomText(r))));
      feats.replaceChildren(...FEATS.filter(f => f[0] !== 'f-coffee' || p.coffee).map(([k, l, t]) => {
        const wil = p.park === 'northpark';
        if (k === 'f-coffee') { l = wil ? 'Coffee bar' : 'Kitchen'; t = wil ? 'Built-in coffee bars are part of the suites at North Park.' : 'This suite’s plan has its own kitchen area.'; }
        if (k === 'f-park') t = wil ? 'Ample, well-lit parking.' : 'Ample, well-lit parking, a few steps from the entrance.';
        return chip(k, l, '', t, k === 'f-care');
      }));
      $$('[data-room]', slot).forEach(el => {
        const r = p.rooms.find(x => x[0] === el.dataset.room);
        el.dataset.tag = r[2] ? `${r[1]}, ${r[2]}` : r[1];
        el.addEventListener('click', () => toggle(r[0], r[1], roomText(r)));
      });
      point('', '', 'Tap a room, or see what comes with the suite.');
    };
    const setTeam = n => {
      team = n;
      const to = STEPS[base].find(id => cap(id) >= n) || 'ij';
      if (to !== cur) { if (suite && planFor(suite) !== to) suite = null; draw(to); void slot.offsetWidth; }
      seat();
    };
    range.addEventListener('input', () => setTeam(+range.value));
    $$('[data-step]', inside).forEach(b => b.addEventListener('click', () => { range.value = team + +b.dataset.step; setTeam(+range.value); }));
    const choosePlan = id => { base = id; if (team > cap(id)) { team = cap(id); range.value = team; } draw(id); void slot.offsetWidth; seat(); };
    tabs.forEach(b => b.addEventListener('click', () => { suite = null; choosePlan(b.dataset.planTab); }));

    const lid = $('.lid-btn', inside);
    const setLid = off => { stage.classList.toggle('off', off); lid.textContent = off ? 'Put the roof back' : 'Lift the roof'; };
    liftLid = () => { if (!lidDone) { lidDone = true; setLid(true); } };
    lid.addEventListener('click', () => { lidDone = true; setLid(!stage.classList.contains('off')); });
    const showSuite = (s, jump) => {
      suite = s; choosePlan(planFor(s));
      if (jump) { lidDone = true; setLid(false); goTo(inside); $('#in-title').focus({ preventScroll: true }); setTimeout(() => setLid(true), reduce ? 0 : 1000); }
    };
    document.addEventListener('kg-inside', e => showSuite(e.detail, true));
    $('.in-ask', inside).addEventListener('click', () => {
      const sel = $('#f-suite'), note = $('#f-note'), p = PLANS[cur], over = team > cap(cur), who = team === 1 ? 'It’s just me' : `We’re a team of ${team}`;
      if (sel) sel.value = over ? '' : suite ? suiteId(suite) : EXACT[p.tab] ? p.tab : '';
      if (note && (!note.value || /^(We’re a team of|It’s just me)/.test(note.value))) note.value = over ? `${who}, looking for something larger than ${fmt(p.sf)} sq ft.` : `${who}, looking at about ${fmt(p.sf)} sq ft at ${PARKS[p.park].short}.`;
    });

    setTeam(team);
    if (reduce) liftLid();
    else new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { o.disconnect(); setTimeout(liftLid, 350); } }), { threshold: .5 }).observe(stage);
    const q = new URLSearchParams(location.search).get('suite'), found = q && SUITES.find(s => suiteId(s) === q.replace('-', ' '));
    if (found) { showSuite(found, false); askSuite(found); }
  }

  const live = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('live', e.isIntersecting)), { threshold: .1 });
  $$('.plan,.model,.door-scene').forEach(el => live.observe(el));
  if (!reduce) {
    const seen = new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } }), { threshold: .2, rootMargin: '0px 0px -6% 0px' });
    $$('.plates li,.ladder li,.park,.land-art,.feats li').forEach(el => {
      if (el.getBoundingClientRect().top < innerHeight) return;
      el.classList.add('rv'); el.style.setProperty('--d', [...el.parentNode.children].indexOf(el) * 90 + 'ms'); seen.observe(el);
    });
  }

  $$('[data-finder]').forEach(box => {
    const parkBtns = $$('[data-park]', box), sizeBtns = $$('[data-size]', box), card = $('.scard', box);
    const list = $('.slist', box), count = $('.scount', box), more = $('.s-more', box);
    let park = 'both', size = 'small', pick = null;

    const matches = () => {
      const test = SIZES.find(z => z[0] === size)[3];
      return SUITES.filter(s => (park === 'both' || s[2] === park) && test(s));
    };
    const fillCard = s => {
      const p = PARKS[s[2]];
      $('.sc-id', card).textContent = suiteId(s);
      $('.sc-park', card).textContent = `${p.name}, ${p.town}`;
      $('.sc-addr', card).textContent = suiteAddr(s);
      $('.sc-size', card).textContent = `${fmt(s[3])} sq ft`;
      $('.sc-perk', card).textContent = p.perk;
      $('.sc-ask', card).textContent = `Ask Ben about ${suiteId(s)}`;
      $('.sc-look', card).href = `?suite=${suiteId(s).replace(' ', '-')}#inside`;
      card.hidden = false; more.hidden = true;
    };
    const render = keep => {
      const ms = matches();
      parkBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.park === park));
      sizeBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.size === size));
      const lit = new Set(ms.map(s => s[0]));
      $$('[data-b]', box).forEach(g => g.classList.toggle('lit', lit.has(g.dataset.b)));
      $$('.plan', box).forEach(pl => pl.classList.toggle('dim', park !== 'both' && pl.dataset.plan !== park));
      list.innerHTML = '';
      ms.forEach(s => {
        const li = document.createElement('li'), b = document.createElement('button');
        b.type = 'button'; b.dataset.suite = suiteId(s);
        b.innerHTML = doorFace(s); b.className = 'kdoor'; b.dataset.tag = 'Knock knock';
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => { choose(s, b); knock(b); });
        li.append(b); list.append(li);
      });
      if (!ms.length) {
        const pool = SUITES.filter(s => park === 'both' || s[2] === park), top = Math.max(...pool.map(s => s[3]));
        const max = park === 'both' ? 5760 : PARKS[park].max, where = park === 'both' ? '' : ` at ${PARKS[park].short}`;
        count.textContent = `The suites listed${where} stop at ${fmt(top)} sq ft, but sizes there go up to ${fmt(max)} sq ft. Ask Ben what’s possible.`;
        card.hidden = true; more.hidden = false; pick = null;
        $$('[data-b]', box).forEach(g => g.classList.remove('pick'));
        return;
      }
      count.textContent = `${ms.length} listed suite${ms.length > 1 ? 's' : ''} at ${SIZES.find(z => z[0] === size)[2]}. Knock on one.`;
      const again = keep && pick && ms.includes(pick) ? pick : ms[0];
      choose(again, $(`[data-suite="${suiteId(again)}"]`, list));
    };
    const knock = b => { if (reduce) return; b.classList.remove('knock'); void b.offsetWidth; b.classList.add('knock'); };
    const choose = (s, b) => {
      pick = s;
      $$('.plan', box).forEach(pl => {
        const flag = $('.b-sign', pl), g = $(`[data-b="${s[0]}"]`, pl);
        flag.classList.toggle('up', !!g); if (!g) return;
        const x = Math.max(82, Math.min(438, +g.dataset.cx));
        flag.setAttribute('transform', `translate(${x} ${g.dataset.top})`); $('.b-stem', flag).setAttribute('transform', `translate(${g.dataset.cx - x} 0)`);
      });
      $$('button', list).forEach(x => x.setAttribute('aria-pressed', x === b));
      $$('[data-b]', box).forEach(g => g.classList.toggle('pick', g.dataset.b === s[0] && (park === 'both' || s[2] === park)));
      fillCard(s);
      $$('[data-plate-suite]').forEach(el => { if (!el.closest('.receipt')) el.textContent = suiteAddr(s); });
    };
    parkBtns.forEach(b => b.addEventListener('click', () => { park = b.dataset.park; render(true); }));
    sizeBtns.forEach(b => b.addEventListener('click', () => { size = b.dataset.size; render(false); }));
    $$('[data-b]', box).forEach(g => g.addEventListener('click', () => {
      let s = matches().find(m => m[0] === g.dataset.b);
      if (!s) { s = SUITES.find(m => m[0] === g.dataset.b); size = SIZES.find(z => z[3](s))[0]; park = 'both'; render(false); }
      const b = $(`[data-suite="${suiteId(s)}"]`, list); choose(s, b); knock(b);
    }));
    $('.sc-look', card).addEventListener('click', e => { if (pick) { e.preventDefault(); document.dispatchEvent(new CustomEvent('kg-inside', { detail: pick })); } });
    document.addEventListener('kg-size', e => { if (e.detail !== size) { size = e.detail; render(false); } });
    $$('[role="group"]', box).forEach(g => g.addEventListener('keydown', e => {
      if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key)) return;
      const bs = $$('button', g), i = bs.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      const n = bs[(i + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : bs.length - 1)) % bs.length];
      n.focus(); n.click();
    }));
    $('.sc-ask', card).addEventListener('click', () => { if (pick) askSuite(pick); });
    render(false);
  });

  $$('[data-table]').forEach(box => {
    const rows = $$('tbody tr', box), tbody = $('tbody', box), note = $('.tcount', box);
    let park = 'both', size = 'all';
    const apply = () => {
      let n = 0;
      rows.forEach(r => {
        const ok = (park === 'both' || r.dataset.park === park) && (size === 'all' || r.dataset.sf === size);
        r.hidden = !ok; if (ok) n++;
      });
      note.textContent = `${n} suite${n === 1 ? '' : 's'} shown`;
      $$('[data-tpark]', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.tpark === park));
      $$('[data-tsize]', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.tsize === size));
    };
    $$('[data-tpark]', box).forEach(b => b.addEventListener('click', () => { park = b.dataset.tpark; apply(); }));
    $$('[data-tsize]', box).forEach(b => b.addEventListener('click', () => { size = b.dataset.tsize; apply(); }));
    $$('th button[data-sort]', box).forEach(b => b.addEventListener('click', () => {
      const key = b.dataset.sort, th = b.closest('th'), dir = th.getAttribute('aria-sort') === 'ascending' ? -1 : 1;
      $$('th', box).forEach(t => t.removeAttribute('aria-sort'));
      th.setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending');
      rows.sort((a, c) => {
        const x = a.dataset[key], y = c.dataset[key];
        return (key === 'sf' ? x - y : x.localeCompare(y, 'en', { numeric: true })) * dir;
      }).forEach(r => tbody.append(r));
    }));
    $$('[data-ask-suite]', box).forEach(b => b.addEventListener('click', () => {
      const s = SUITES.find(x => suiteId(x) === b.dataset.askSuite);
      if (s) askSuite(s);
    }));
    apply();
  });


  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const CYCLE = ['Looking for an office?', 'Two parks, one key', 'Since 1979', 'Ask for Ben'];
    const set = (q, t) => $$(q).forEach(e => { e.dataset.tag = typeof t === 'function' ? t(e) : t; });
    set('[data-enter]', 'Knock knock'); set('[data-open-door]', 'After you'); set('.model', 'Look around'); set('.team', 'Your desk?'); set('.lid-btn', 'Mind your head');
    set('[data-plan-tab]', 'Show me this one'); set('.in-ask,.sc-ask,.t-ask,.cta,.s-more', 'Ask Ben'); set('.sc-look,.t-look', 'Come in');
    set('a[href^="tel"]', 'Give them a ring'); set('a[href^="mailto"]', 'Write to Ben');
    set('.plan', 'Wander about'); set('[data-b]', g => 'Building ' + g.dataset.b); set('.plates li', 'Say hello');
    set('.park', e => $('h3', e).textContent.includes('North') ? 'In Linden' : 'In Harlan'); set('.jp', 'ようこそ');
    set('.land,.land-full', 'Room to build'); set('[data-demo-form] [type=submit]', 'Slide it under the door'); set('.ladder li', 'Room to grow');
    const tag = document.createElement('div'); tag.className = 'ctag'; tag.setAttribute('aria-hidden', 'true'); tag.innerHTML = '<span class="ctag-key"><i></i><b></b></span>'; document.body.append(tag);
    const key = tag.firstChild, word = $('b', key);
    let shown = '', k = 0, ctx = null, mx = 0, my = 0, x = 0, y = 0, seenM = false, raf = 0, sr = 0;
    const show = t => { if (t === shown) return; shown = t; word.textContent = t; if (!reduce) { key.classList.remove('pop'); void key.offsetWidth; key.classList.add('pop'); } };
    show(CYCLE[0]);
    setInterval(() => { if (!ctx && tag.classList.contains('on') && !reduce) { k = (k + 1) % CYCLE.length; show(CYCLE[k]); } }, 2400);
    const tick = () => {
      raf = 0; const px = x; x += (mx - x) * .22; y += (my - y) * .22;
      if (reduce || Math.abs(mx - x) + Math.abs(my - y) < .3) { x = mx; y = my; }
      const tilt = reduce ? 0 : Math.max(-8, Math.min(8, (x - px) * .8)), w = key.offsetWidth, left = x + 18 + w > innerWidth;
      key.classList.toggle('left', left);
      tag.style.transform = `translate3d(${left ? x - w - 12 : x + 18}px,${y + 20}px,0) rotate(${tilt}deg)`;
      if (x !== mx || y !== my) raf = requestAnimationFrame(tick);
    };
    const pickTag = t => {
      const e = ctx = t && t.closest ? t.closest('[data-tag]') : null;
      show(!e ? CYCLE[k] : e.matches('.kdoor[aria-pressed="true"]') ? 'It’s ajar' : e.matches('.open') ? 'Go on in' : e.dataset.tag);
    };
    addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX; my = e.clientY; if (!seenM) { seenM = true; x = mx; y = my; }
      const t = e.target.closest ? e.target : null;
      tag.classList.toggle('on', !(t && t.closest('input:not([type=range]),textarea,select,#drawer')));
      pickTag(t); if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    document.addEventListener('click', () => { if (seenM) setTimeout(() => pickTag(document.elementFromPoint(mx, my)), 60); });
    document.documentElement.addEventListener('pointerleave', () => tag.classList.remove('on'));
    addEventListener('scroll', () => { if (!seenM || sr) return; sr = requestAnimationFrame(() => { sr = 0; pickTag(document.elementFromPoint(mx, my)); }); }, { passive: true });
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
      const s = SUITES.find(x => suiteId(x) === $('#f-suite', form).value);
      $$('[data-plate-suite]', box).forEach(el => { el.textContent = s ? suiteAddr(s) : 'North Park or South Park'; });
      box.classList.add('sent'); $('.receipt', box).focus();
    });
  });
}
