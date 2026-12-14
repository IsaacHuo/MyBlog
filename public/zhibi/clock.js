// Each digit is six small dials. Each pair gives the two hand angles in degrees.
const rest = 225
const idle = [rest, rest]
const digits = [
  [[90,180],[270,180],[0,180],[0,180],[0,90],[0,270]],
  [idle,[180,180],idle,[0,180],idle,[0,0]],
  [[90,90],[270,180],[90,180],[0,270],[0,90],[270,270]],
  [[90,90],[270,180],[90,90],[0,180],[90,90],[0,270]],
  [[180,180],[180,180],[0,90],[0,180],idle,[0,0]],
  [[90,180],[270,270],[0,90],[270,180],[90,90],[0,270]],
  [[90,180],[270,270],[0,180],[270,180],[0,90],[0,270]],
  [[90,90],[270,180],idle,[0,180],idle,[0,0]],
  [[90,180],[270,180],[0,90],[0,270],[0,90],[0,270]],
  [[90,180],[270,180],[0,90],[0,180],[90,90],[0,270]],
]

function timeString(date) {
  return [date.getHours(), date.getMinutes(), date.getSeconds()]
    .map(number => String(number).padStart(2, '0')).join(':')
}
function ease(t) {
  return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
}

export async function startClock(container) {
  const response = await fetch(new URL('./clock-face.svg', import.meta.url))
  const svg = new DOMParser().parseFromString(await response.text(), 'image/svg+xml').documentElement
  container.append(svg)
  const dials = [...svg.querySelectorAll('.clock-dial')]
  const hands = dials.flatMap(dial => [...dial.querySelectorAll('.clock-hand')])
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let angles = hands.map(() => rest)
  let first = true, visible = false, timer = 0, frame = 0

  function tick(enter = false, animate = true) {
    const spin = enter && !motion.matches ? 1800 : 0
    const duration = animate && !motion.matches ? spin + 650 : 0
    const time = timeString(new Date(Date.now() + (spin ? duration : 0)))
    const numbers = time.replaceAll(':', '')
    const starts = angles.slice()
    const targets = dials.flatMap((dial, i) => {
      const row = Math.floor(i / 12), column = i % 12
      const pair = digits[Number(numbers[Math.floor(column / 2)])][row * 2 + column % 2]
      const resting = pair.map((angle, j) => angle === rest && (!duration || (!enter && starts[i * 2 + j] === rest)))
      dial.toggleAttribute('data-idle', resting.every(Boolean))
      resting.forEach((active, j) => hands[i * 2 + j].toggleAttribute('data-rest', active))
      return pair
    })
    svg.setAttribute('aria-label', `手繪時鐘，現在是 ${timeString(new Date())}`)
    const start = performance.now()
    function draw(now) {
      const elapsed = Math.max(0, now - start)
      angles = targets.map((target, i) => {
        if (elapsed >= duration) return target
        if (elapsed < spin) return starts[i] + 360 * ease(elapsed / spin)
        const delta = ((target - starts[i] + 540) % 360 + 360) % 360 - 180
        return starts[i] + (spin ? 360 : 0) + delta * ease((elapsed - spin) / 650)
      })
      angles.forEach((angle, i) => hands[i].setAttribute('transform', `rotate(${angle.toFixed(1)})`))
      if (elapsed < duration) { frame = requestAnimationFrame(draw); return }
      targets.forEach((angle, i) => hands[i].toggleAttribute('data-rest', angle === rest))
      dials.forEach((dial, i) => dial.toggleAttribute('data-idle', targets[2*i] === rest && targets[2*i+1] === rest))
      timer = setTimeout(() => tick(), 1000 - Date.now() % 1000)
    }
    draw(start)
  }

  function sync() {
    clearTimeout(timer)
    cancelAnimationFrame(frame)
    if (!visible || document.hidden) return
    tick(first, first)
    first = false
  }
  new IntersectionObserver(([entry]) => {
    const next = entry.intersectionRatio >= .55 || (visible && entry.intersectionRatio >= .05)
    if (visible !== next) { visible = next; sync() }
  }, { threshold: [0, .05, .55] }).observe(svg)
  motion.addEventListener('change', sync)
  document.addEventListener('visibilitychange', sync)
}
