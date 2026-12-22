// Finds her a free spot on slide i, measured from the real page, so she never stands on the copy.
// offset* values ignore the slide-in transform, so this is right even while the camera is moving.
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))

// would she cover any line or button of the copy?
function covers(inner, x, floor, tall) {
  return [...inner.children].some((el) => {
    const own = el.offsetParent === inner
    const left = el.offsetLeft + (own ? inner.offsetLeft : 0)
    const top = el.offsetTop + (own ? inner.offsetTop : 0)
    return x + tall * 0.4 > left - 6 && x - tall * 0.4 < left + el.offsetWidth + 6 && floor - tall * 1.03 < top + el.offsetHeight + 4
  })
}

// her corner on the page with all the designs
export function galleryLayout() {
  const W = window.innerWidth
  const H = window.innerHeight
  const phone = W < 768
  const tall = phone ? 92 : clamp(H * 0.22, 124, 170)
  const half = tall * 0.33
  const x = W - (phone ? 10 : 26) - tall * 0.42
  const width = Math.min(250, x - half - 24)
  return {
    phone: false, W, H, tall, x, floor: H - 12, face: false,
    box: { left: x - half - 10 - width, width, bottom: 22, side: 'right' },
    button: { right: phone ? 16 : 24, bottom: 22 },
  }
}

export function layoutFor(i) {
  const inner = document.querySelectorAll('.overlays .st__inner')[i]
  if (!inner) throw new Error(`Assistant: slide ${i} is not on the page`)
  const W = inner.parentElement.offsetWidth
  const H = inner.parentElement.offsetHeight
  const L = inner.offsetLeft
  const top = inner.offsetTop

  if (window.innerWidth < 768) {
    // she stands on the top edge of the text card
    const tall = clamp((top - 116) * 0.34, 84, 112)
    const x = 18 + tall * 0.34
    const left = x + tall * 0.34 + 8
    return {
      phone: true, W, H, tall, x, floor: top + 3, face: false,
      box: { left, width: W - left - 12, bottom: H - top + 10, side: 'left' },
      button: { right: 16, bottom: H - top + 10 },
    }
  }

  const biggest = clamp(H * 0.25, 124, 190)
  const width = Math.min(350, inner.offsetWidth)
  const room = H - (top + inner.offsetHeight) > 128 // enough space under the copy for the speech box?
  const copyLeft = i % 2 === 0
  // as big as the free space allows
  const spot = (tall) => ({ ...place(tall), phone: false, W, H, tall, floor: H - 14, button: { right: 24, bottom: 22 }, face: !copyLeft })
  let tall = biggest
  while (tall > 110 && covers(inner, spot(tall).x, H - 14, tall)) tall -= 6
  return spot(tall)

  function place(t) {
    const half = t * 0.33
    if (copyLeft) {
      if (room) return { x: L + width + half + 12, box: { left: L, width, bottom: 24, side: 'right' } }
      const x = L + inner.offsetWidth + half + 12
      return { x, box: { left: x + half + 10, width: Math.min(320, W - x - half - 80), bottom: 24, side: 'left' } }
    }
    const x = L - t * 0.4 - 8
    if (room) return { x, box: { left: L, width, bottom: 24, side: 'left' } }
    const w = Math.min(300, x - half - 34)
    return { x, box: { left: x - half - 10 - w, width: w, bottom: 24, side: 'right' } }
  }
}
