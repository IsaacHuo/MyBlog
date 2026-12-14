import { startClock } from './clock.js'
import { mountBook } from './book/controls.js'

startClock(document.querySelector('.header-clock'))
mountBook(document.querySelector('#specimen-book'))

const display = document.querySelector('.hanging-display')
const cards = [...display.querySelectorAll('.hanging-item')]
function positionStrings() {
  if (!display.clientWidth) return
  for (const card of cards) {
    const x = (card.offsetLeft + card.offsetWidth / 2) / display.clientWidth
    card.style.setProperty('--rope-y', `${(5 + 166 * x * (1 - x)) * 44 / 50}px`)
  }
}
new ResizeObserver(positionStrings).observe(display)
positionStrings()

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
for (const card of cards) {
  const paper = card.querySelector('.hanging-paper')
  paper.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reducedMotion.matches) return
    const rect = paper.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    card.style.transform = `rotate(${x * 8}deg)`
    paper.style.transform = `perspective(900px) rotateX(${-y * 18}deg) rotateY(${x * 18}deg)`
  })
  paper.addEventListener('pointerleave', () => {
    card.style.transform = ''
    paper.style.transform = ''
  })
}

const sample = document.querySelector('#sample')
const count = document.querySelector('.write-bottom span:last-child')
const updateCount = () => { count.textContent = `${sample.value.length} / ${sample.maxLength}` }
sample.addEventListener('input', updateCount)
updateCount()
