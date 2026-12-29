import { animate, createTimeline, onScroll, set, splitText, stagger } from 'animejs'

// The headline is set word by word, the engraving surfaces, and rows
// follow one after another as they scroll in.

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function playIntro() {
  if (reduced()) return
  const h1 = document.querySelector('.intro h1')
  const { words } = splitText(h1, { words: { wrap: 'clip' } })

  set(words, { y: '110%' })
  set('.intro .lede', { opacity: 0, y: 12 })
  set('.intro-art', { opacity: 0 })
  set('.facts', { clipPath: 'inset(0 100% 0 0)' })

  createTimeline({ defaults: { ease: 'outExpo' } })
    .add(words, { y: '0%', duration: 1100, delay: stagger(45) })
    .add('.intro .lede', { opacity: 1, y: 0, duration: 900 }, '-=800')
    .add('.intro-art', { opacity: 1, duration: 1400, ease: 'outQuad' }, '-=900')
    .add('.facts', {
      clipPath: 'inset(0 0% 0 0)',
      duration: 1000,
      onComplete: (a) => set(a.targets, { clipPath: 'none' }),
    }, '-=750')
}

function enterRows(container, rows) {
  if (!container) return
  set(rows, { opacity: 0, y: 16 })
  set(container, { clipPath: 'inset(0 100% 0 0)' })
  let done = false
  const run = () => {
    if (done) return
    done = true
    animate(container, {
      clipPath: 'inset(0 0% 0 0)',
      duration: 900,
      ease: 'outExpo',
      onComplete: () => set(container, { clipPath: 'none' }),
    })
    animate(rows, { opacity: 1, y: 0, duration: 800, delay: stagger(70, { start: 150 }), ease: 'outExpo' })
  }
  onScroll({ target: container, enter: 'bottom-=10% top', repeat: false, onEnter: run })
}

export function playScrollEntries() {
  if (reduced()) return
  enterRows(document.querySelector('.exp'), '.exp li')
  enterRows(document.querySelector('.ledger'), '.ledger .entry')
}
