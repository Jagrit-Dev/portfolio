// Everything you will edit lives here.

export const profile = {
  name: 'Jagrit Mondal',
  role: 'Product builder and developer',
  email: 'hello@jagritmondal.in',
  // Booking is off. Put a link here (for example 'https://cal.com/you') and every
  // "Book a call" button comes back in place of its stand-in.
  booking: null,
  // The pixel assistant who offers visitors a tour. false removes her completely.
  assistant: true,
  // Only links that are filled in are shown. Add a full URL to switch one on.
  socials: {
    linkedin: 'https://www.linkedin.com/in/jagrit-mondal-281710411',
    github: 'https://github.com/Jagrit-Dev',
    x: null,
    instagram: null,
    youtube: null,
  },
}

// Each project has a station with the same id in stations.js, in the same order.
// The first one sits on the home station.
// Set `url` + `embed: true` to show the real site in the window; otherwise `mock.shot` is used.
// mock.wide = a shot for the window, when the device's screen has another shape (phone, tablet).
// note = a short line under the chips (status, credit).
export const projects = [
  {
    id: 'clientgate',
    name: 'ClientGate',
    type: 'SaaS product',
    blurb: 'Client intake and qualification for agencies. Every inquiry is scored against your ideal client profile, by form or by Eli, the voice agent, so only good fits reach your inbox.',
    stack: ['Next.js', 'TypeScript', 'Postgres', 'OpenAI', 'Vapi'],
    url: 'https://clientgate.io',
    embed: false, // clientgate.io sends X-Frame-Options: SAMEORIGIN
    mock: { business: 'ClientGate', shot: '/shots/clientgate.webp' },
  },
  {
    id: 'fullstroke',
    name: 'Fullstroke',
    type: 'AI agent tooling',
    blurb: 'A plugin that takes one line and runs the whole job inside a coding agent: research, plan, build, test, security and deploy. A zero-token router picks the tools, and I approve the steps that matter.',
    stack: ['Claude Code', 'Node.js', 'Agents', 'Cloudflare'],
    url: null,
    embed: false,
    note: 'Experimental, in active development.',
    mock: { business: 'Fullstroke', shot: '/shots/fullstroke.webp' },
  },
  {
    id: 'mwf',
    name: 'Moving Wall of Fire',
    type: 'AI security',
    blurb: 'A firewall for AI agents that spend money. It checks every step an agent takes and stops hidden instructions before they turn into a payment. None of the 66 attacks in our test set got through.',
    stack: ['TypeScript', 'Node.js', 'Chromium', 'Red teaming'],
    url: 'https://github.com/RajdeepSurRoy/MWF-movingwalloffire-',
    embed: false, // GitHub refuses to be framed
    note: 'PayPal AI Hackathon 2026, with Rajdeep Sur Roy. My part: product, design, demo and pitch.',
    mock: { business: 'MWF', shot: '/shots/mwf.webp' },
  },
  {
    id: 'bookmydeals',
    name: 'BookMyDeals',
    type: 'Automation',
    blurb: 'The system that runs my web studio. An AI assistant takes the brief in chat, quotes from my price sheet and hands closed deals to Claude Code to build. No build starts until I approve it.',
    stack: ['React', 'Hono', 'Cloudflare Workers', 'MCP'],
    url: null,
    embed: false,
    note: 'A private tool. The chat shown uses sample data.',
    mock: { business: 'BookMyDeals', shot: '/shots/bookmydeals.webp', wide: '/shots/bookmydeals-wide.webp' },
  },
]

// The website design slide: concept sites first, then redesign studies.
// The first one is what visitors see when they arrive.
const CONCEPT_NOTE = 'A concept site, not client work.'
const sites = [
  {
    id: 'velluto',
    name: 'Velluto',
    chip: 'Coffee atelier',
    trick: 'Scroll, and the coffee pours.',
    blurb: 'A specialty coffee atelier, told as a short film: a 3D-rendered pour plays as you scroll, with an original soundtrack.',
    stack: ['Remotion', 'Three.js', 'React', 'Cloudflare'],
    url: 'https://velluto-cafe-demo.jagritmondal-csbs.workers.dev',
    shot: '/shots/velluto.webp',
  },
  {
    id: 'forma',
    name: 'FORMA',
    chip: 'Performance lab',
    trick: 'Scroll, and the scan breaks into dust.',
    blurb: 'A human performance lab where members are scanned, measured and programmed. A 42,000-point body scan anchors the page.',
    stack: ['Three.js', 'React', 'GSAP', 'Cloudflare'],
    url: 'https://forma-fitness-demo.jagritmondal-csbs.workers.dev',
    shot: '/shots/forma.webp',
  },
].map((c) => ({
  ...c,
  type: 'Concept website',
  clip: `/clips/${c.id}.mp4`,
  embed: true,
  note: CONCEPT_NOTE,
  mock: { business: c.name, shot: `/shots/tablet/${c.id}.webp`, wide: c.shot },
}))

// Redesign studies. They were first made for real firms that did not commission them, so the
// copies in public/sites and their pictures use invented names, places and numbers. Those
// copies are generated: do not edit them by hand, and never put a real firm's name in here.
const STUDY_NOTE = 'Self-started, not client work. Names are invented.'
const studies = [
  {
    id: 'front-porch',
    name: 'The front porch',
    chip: 'Family insurer',
    trick: 'Slide through a whole family life.',
    blurb: 'A family insurance agency told on one drawn porch. Scroll, and the years, the seasons and the family move on.',
    site: 'porch',
  },
  {
    id: 'odometer',
    name: 'The honest estimate',
    chip: 'Local garage',
    trick: 'Roll it to your mileage.',
    blurb: 'A neighbourhood garage as an estimate slip. Roll the odometer to your mileage and see what is due and what it costs.',
    site: 'odometer',
  },
  {
    id: 'yellow-pad',
    name: 'The yellow pad',
    chip: 'Law firm',
    trick: 'It writes down who to call.',
    blurb: 'A law firm as one legal pad. Write your problem in plain words; it marks what matters and fills in who to call.',
    site: 'pad',
  },
  {
    id: 'jar-test',
    name: 'The jar test',
    chip: 'Water treatment',
    trick: 'Make it murky, then treat it.',
    blurb: 'A water-treatment supplier as a lab bench. Add grit, oil or metals to the beaker, then watch it treated clear.',
    site: 'jar',
  },
  {
    id: 'the-door',
    name: 'Your name on the door',
    chip: 'Office park',
    trick: 'Type a name, get a brass plate.',
    blurb: 'An office park that starts with your company. Type its name and it is engraved on the brass plate of the suite door.',
    site: 'door',
  },
  {
    id: 'ground-truth',
    name: 'Ground truth',
    chip: 'Land surveyor',
    trick: 'Follow one plot of land, start to finish.',
    blurb: 'A survey firm drawn as a marked-up topographic sheet, with contour lines generated in code.',
    site: 'ground',
  },
  {
    id: 'clear-glass',
    name: 'Clear the glass',
    chip: 'Real estate',
    trick: 'Say what you need and the fog lifts.',
    blurb: 'A real estate office behind a misted window. Say what you are doing, and the fog lifts from that part of the street.',
    site: 'window',
  },
  {
    id: 'wallet',
    name: 'Every card in your wallet',
    chip: 'Benefits agency',
    trick: 'Fill it with the right cards.',
    blurb: 'A benefits agency as a leather wallet. Say who the cover is for, and it fills with the right cards.',
    site: 'wallet',
  },
  {
    id: 'press',
    name: 'Run it through the press',
    chip: 'Label printer',
    trick: 'Swap the inks, watch the label.',
    blurb: 'A label printer you can run yourself. Add ink colours one station at a time and watch the label build up.',
    site: 'press',
  },
  {
    id: 'drawing-set',
    name: 'The drawing set',
    chip: 'Architects',
    trick: 'Every project, drawn to one scale.',
    blurb: 'An architecture practice laid out as a set of construction drawings, with every project drawn to one scale.',
    site: 'drawing',
  },
].map((c) => ({
  ...c,
  type: 'Redesign study',
  clip: `/clips/${c.site}.mp4`,
  stack: ['HTML', 'CSS', 'JavaScript'],
  url: `/sites/${c.site}/index.html`,
  embed: true,
  shot: `/shots/${c.site}.webp`,
  note: STUDY_NOTE,
  mock: { business: c.name, shot: `/shots/tablet/${c.site}.webp`, wide: `/shots/${c.site}.webp` },
}))

// All of them are cards on /designs; the first few are also on the slide.
export const concepts = [...sites, ...studies]
export const featured = concepts.slice(0, 4)

// anything that can open in a project window
export const findWork = (id) => [...projects, ...concepts].find((p) => p.id === id)

// Mock sites for the personalized /for/<slug> links.
// layout: split | center | stack. seed feeds the placeholder photo.
export const niches = {
  bakery: {
    label: 'Bakery',
    brand: 'Sunrise Bakery',
    layout: 'split',
    font: 'Georgia, "Times New Roman", serif',
    seed: 'bakery-bread-counter',
    palette: { bg: '#FFF3E0', ink: '#3B2314', accent: '#C2531A', soft: '#FBD9A8' },
    headline: 'Warm bread, baked before you wake.',
    sub: 'Sourdough, pastries and custom cakes from our oven to your table every morning.',
    cta: 'Pre-order today',
    links: ['Menu', 'Cakes', 'Visit'],
    services: [
      ['Daily loaves', 'Sourdough and rye, out of the oven by seven.'],
      ['Custom cakes', 'Order online, pick up fresh on the day.'],
      ['Morning boxes', 'A box of pastries for the whole office.'],
    ],
  },
  dental: {
    label: 'Dental clinic',
    brand: 'Brightside Dental',
    layout: 'center',
    font: '"Geist Variable", system-ui, sans-serif',
    seed: 'dental-clinic-smile',
    palette: { bg: '#EAF6F8', ink: '#12343B', accent: '#0B7285', soft: '#BFE5EA' },
    headline: 'A dentist visit you will not dread.',
    sub: 'Gentle check-ups, whitening and braces, with online booking in under a minute.',
    cta: 'Book a visit',
    links: ['Treatments', 'Team', 'Contact'],
    services: [
      ['Check-ups', 'Calm, thorough and never rushed.'],
      ['Whitening', 'Visible results in a single sitting.'],
      ['Braces', 'Clear aligners with a monthly plan.'],
    ],
  },
  gym: {
    label: 'Gym',
    brand: 'Pulse Fitness',
    layout: 'stack',
    font: '"Bricolage Grotesque Variable", system-ui, sans-serif',
    seed: 'gym-weights-training',
    palette: { bg: '#FFF7B8', ink: '#1F1F1F', accent: '#D6361F', soft: '#FFE45C' },
    headline: 'Train hard. Leave happy.',
    sub: 'Strength classes, open floor and coaches who learn your name. First week is free.',
    cta: 'Claim free week',
    links: ['Classes', 'Coaches', 'Join'],
    services: [
      ['Strength lab', 'Small groups, real coaching.'],
      ['Open floor', 'Racks, platforms and quiet corners.'],
      ['Recovery', 'Sauna and mobility sessions.'],
    ],
  },
  law: {
    label: 'Law firm',
    brand: 'Hale & Moreau',
    layout: 'split',
    font: 'Georgia, "Times New Roman", serif',
    seed: 'law-office-desk',
    palette: { bg: '#F1EFEA', ink: '#1C2B3A', accent: '#8A5A12', soft: '#D9D2C3' },
    headline: 'Clear advice when it matters most.',
    sub: 'Business, property and family law explained in plain language, with fixed fees.',
    cta: 'Request a consultation',
    links: ['Practice', 'People', 'Contact'],
    services: [
      ['Business law', 'Contracts, disputes and compliance.'],
      ['Property', 'Purchases, leases and title checks.'],
      ['Family', 'Careful guidance through hard changes.'],
    ],
  },
  plumber: {
    label: 'Plumber',
    brand: 'Bluepipe Plumbing',
    layout: 'stack',
    font: '"Bricolage Grotesque Variable", system-ui, sans-serif',
    seed: 'plumber-van-tools',
    palette: { bg: '#E3F0FF', ink: '#0E2A47', accent: '#1260CC', soft: '#B7D6FF' },
    headline: 'Leak at midnight? We answer.',
    sub: 'Emergency call-outs, boilers and bathrooms across the city, with upfront pricing.',
    cta: 'Call for a quote',
    links: ['Services', 'Areas', 'Reviews'],
    services: [
      ['Emergency', 'On site within the hour.'],
      ['Boilers', 'Install, service and repair.'],
      ['Bathrooms', 'Design and fit, start to finish.'],
    ],
  },
  cafe: {
    label: 'Cafe',
    brand: 'Little Orbit Coffee',
    layout: 'center',
    font: '"Bricolage Grotesque Variable", system-ui, sans-serif',
    seed: 'cafe-coffee-latte',
    palette: { bg: '#F3E8FF', ink: '#2A1B3D', accent: '#B0431F', soft: '#E4CCFF' },
    headline: 'Coffee worth a detour.',
    sub: 'Small-batch roasts, slow mornings and a pastry case that does not hold back.',
    cta: 'See the menu',
    links: ['Menu', 'Beans', 'Find us'],
    services: [
      ['House roast', 'Chocolate, orange peel, a long finish.'],
      ['Brunch', 'Served until three on weekends.'],
      ['Beans to go', 'Fresh bags, shipped or collected.'],
    ],
  },
}

// Personalized outreach links: yoursite.com/for/<slug>  (or ?for=<slug>)
// Add one line per prospect before you call them.
export const prospects = {
  'sunrise-bakery': { niche: 'bakery', business: 'Sunrise Bakery' },
  'brightside-dental': { niche: 'dental', business: 'Brightside Dental' },
  'ironworks-gym': { niche: 'gym', business: 'Ironworks Gym' },
}

export const LAYOUTS = [
  { key: 'split', label: 'Split' },
  { key: 'center', label: 'Centered' },
  { key: 'stack', label: 'Bold' },
]
// Two ways in: a saved prospect (/for/<slug>), or a link that spells the
// mock site out: /?demo=<niche>&name=<business>&layout=<key>&accent=<hex without #>
export function findProspect() {
  const params = new URLSearchParams(window.location.search)
  const fromPath = window.location.pathname.match(/^\/for\/([^/]+)/)?.[1]
  const slug = fromPath || params.get('for')
  if (slug) return prospects[slug.toLowerCase()] || null

  const demo = params.get('demo')
  if (demo && niches[demo] && !niches[demo].hidden) {
    const layout = params.get('layout')
    const accent = params.get('accent')
    return {
      niche: demo,
      business: (params.get('name') || '').slice(0, 36),
      layout: LAYOUTS.some((l) => l.key === layout) ? layout : null,
      accent: /^[0-9a-f]{6}$/i.test(accent || '') ? '#' + accent : null,
    }
  }
  return null
}
