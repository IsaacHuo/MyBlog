import { drawHero, drawCat } from './sprites.js'
import { atmosphere } from './environment.js'
import { distance, pathTo, walkable } from './room.js'

const point = ([x,y]) => ({x,y})
const actor = (at,dir) => ({...point(at),dir,state:'idle',elapsed:0,route:[],speed:0})
function pose(a,state) {
  a.state = state
  a.elapsed = 0
}
function travel(a,route,speed) {
  a.route = route
  a.speed = speed
  pose(a,route.length ? 'walk' : 'idle')
}
function advance(a,dt,cat=false) {
  a.elapsed += dt
  let step = dt*a.speed
  while (a.route.length) {
    const next = a.route[0], d = distance(a,next)
    const dx = next.x-a.x, dy = next.y-a.y
    a.dir = cat || Math.abs(dx)>Math.abs(dy) ? (dx>0?'right':'left') : (dy>0?'down':'up')
    const k = d ? Math.min(1,step/d) : 1
    a.x += dx*k; a.y += dy*k
    if (step < d) return
    step -= d
    a.route.shift()
    if (!a.route.length) pose(a,'idle')
  }
}

// The scene owns only world coordinates and time. The Vue layer owns history and focus.
export function createScene(canvas, room, prefs, events, previous) {
  const ctx = canvas.getContext('2d')
  const hero = actor(room.spawn,'down'), cat = actor(room.beds[0],'left')
  if (previous && walkable(room,previous.x,previous.y)) Object.assign(hero,previous)
  const front = new Image()
  const sheet = new Image()
  sheet.src = prefs.hero
  front.src = room.front
  let frame, last, target, time = 0, paused = false, sleep = 3400, bed = 0
  canvas.width = room.width/2; canvas.height = room.height/2
  ctx.scale(.5,.5)
  ctx.imageSmoothingEnabled = false

  function updateCat(dt) {
    advance(cat,dt,true)
    if (cat.route.length) return
    sleep -= dt
    if (sleep <= 0) {
      if (cat.state === 'sleep' || cat.state === 'love') {
        pose(cat,'stretch'); sleep = 1250
      } else if (cat.state === 'stretch') {
        bed = (bed + 1 + Math.floor(Math.random()*2))%room.beds.length
        if (distance(hero,point(room.beds[bed])) < 130) bed = (bed+1)%room.beds.length
        travel(cat,pathTo(room,cat,point(room.beds[bed])),.13)
        sleep = 4300
      } else {
        pose(cat,'sleep'); sleep = 6800+Math.random()*6000
      }
    }
  }
  function paint() {
    ctx.clearRect(0,0,room.width,room.height)
    // Keep sprites square when the room fills a slightly different aspect ratio.
    const sx = canvas.clientWidth / room.width || 1
    const sy = canvas.clientHeight / room.height || 1
    const density = Math.sqrt(sy*sx) * devicePixelRatio
    if (hero.route.length) {
      const goal = hero.route.at(-1)
      ctx.strokeStyle = '#fff6b8'; ctx.lineWidth = 4; ctx.beginPath()
      ctx.ellipse(goal.x,goal.y,23,9,0,0,Math.PI*2); ctx.stroke()
    }
    for (const a of hero.y<cat.y ? [hero,cat] : [cat,hero]) {
      ctx.save()
      ctx.translate(Math.round(a.x/2)*2, Math.round(a.y/2)*2)
      const step = a === hero ? room.heroUnit : room.unit
      const unit = Math.max(1,Math.round(step*density)) / devicePixelRatio
      ctx.scale(unit/sx,unit/sy)
      const ms = prefs.reduced ? 0 : a.elapsed
      if (a === hero) drawHero(ctx,sheet,a.dir,a.state,ms)
      else drawCat(ctx,0,0,a.dir,a.state,ms)
      ctx.restore()
    }
    if (front.naturalWidth && front.complete && hero.y < room.frontEdge && hero.y >= room.frontY) {
      ctx.save()
      ctx.beginPath(); ctx.rect(hero.x-86,hero.y-300,172,324); ctx.clip()
      ctx.drawImage(front,0,room.frontY,room.width,room.height-room.frontY)
      ctx.restore()
    }
    atmosphere(ctx,room,prefs.env,prefs.reduced ? 0 : time,prefs.low || prefs.reduced)
    events.pet(cat.x,cat.y)
  }
  function tick(now) {
    frame = 0
    if (paused || document.hidden) return
    if (!prefs.reduced) frame = requestAnimationFrame(tick)
    const delta = last == null ? 0 : now-last
    if (!prefs.reduced && last != null && delta < (prefs.low ? 79 : 31)) return
    last = now
    const dt = Math.min(delta,120)
    time += dt
    advance(hero,dt)
    if (!prefs.reduced) updateCat(dt)
    if (target && !hero.route.length) {
      if (hero.state !== 'use') {
        hero.dir = target.dir; pose(hero,'use'); events.zoom(target)
      } else if (hero.elapsed >= 225) {
        const id = target.id; target = null; pose(hero,'idle'); events.arrive(id)
      }
    } else if (hero.state === 'idle' && hero.elapsed > 18000) pose(hero,'rest')
    paint()
  }
  function refresh() {
    if (frame) cancelAnimationFrame(frame)
    last = null
    if (prefs.reduced) {
      const goal = hero.route.at(-1)
      if (goal) { hero.x=goal.x; hero.y=goal.y; travel(hero,[],0) }
      if (target) finish()
    }
    if (!paused && !document.hidden) frame = requestAnimationFrame(tick)
  }
  function cancel() {
    target = null; travel(hero,[],0); events.zoom(null)
  }
  function finish() {
    if (!target) return
    const {id,x,y,dir} = target
    cancel(); Object.assign(hero,{x,y,dir}); paint(); events.arrive(id)
  }
  function go(to) {
    const route = pathTo(room,hero,to)
    if (!route.length) return false
    cancel()
    if (to.id) target = to
    const length = route.reduce((sum,p,i) => sum+distance(route[i-1] || hero,p),0)
    travel(hero,route,Math.max(.69,length/1160))
    refresh()
    return true
  }
  front.onload = refresh
  sheet.onload = refresh
  document.addEventListener('visibilitychange',refresh)
  refresh()
  return {
    go, refresh, finish, cancel,
    position: () => ({x:hero.x,y:hero.y,dir:hero.dir}),
    pause(value) { paused = value; refresh() },
    stroke() { travel(cat,[],0); pose(cat,'love'); sleep = 1650; refresh() },
    dispose() {
      paused = true; cancelAnimationFrame(frame); front.onload = sheet.onload = null
      document.removeEventListener('visibilitychange',refresh)
    }
  }
}
