const seasons = ['冬','春','夏','秋']
export const weatherNames = ['晴','雨','雪']

export function calendar(date = new Date()) {
  const month = date.getMonth()+1, day = date.getDate(), h = date.getHours()
  const season = seasons[Math.floor(month/3)%4]
  const period = h < 5 || h >= 19 ? '夜晚' : h < 8 ? '清晨' : h < 17 ? '白天' : '黄昏'
  const time = date.toTimeString().slice(0,5)
  let festival = month === 12 && day >= 20 && day <= 26 ? '圣诞' : ''
  try {
    const lunar = new Intl.DateTimeFormat('en-u-ca-chinese',{month:'numeric',day:'numeric'}).formatToParts(date)
    if (lunar.find(p => p.type === 'month')?.value === '1' && Number(lunar.find(p => p.type === 'day')?.value) <= 7) festival = '春节'
  } catch { /* Older WebViews may not have a lunar calendar. */ }
  const weather = (day + month + Math.floor(h/4))%4 ? 0 : season === '冬' ? 2 : 1
  return {month, day, period, season, time, festival, weather}
}

const tint = { 夜晚:'#181c3629', 清晨:'#fbd39812', 白天:'#ffefd11e', 黄昏:'#d56c2e13' }
const sky = { 夜晚:'#13274647', 清晨:'#ffa36727', 白天:'#9ce3f756', 黄昏:'#f37b5336' }
const bud = { 春:'#f8b8b2', 夏:'#acbf74', 秋:'#eea340', 冬:'#fff5da' }

function glow(c,x,y,r,color) {
  const light = c.createRadialGradient(x,y,1,x,y,r)
  light.addColorStop(0,color)
  light.addColorStop(1,'#ffb64800')
  c.fillStyle = light
  c.fillRect(x-r,y-r,r*2,r*2)
}

function landscape(c, room, env, t) {
  const [x,y,w,h] = room.window
  const [mx,my,r] = room.moon
  const night = env.period === '夜晚'
  c.save()
  c.beginPath(); c.ellipse(x,y,w,h,0,0,Math.PI*2); c.clip()
  c.fillStyle = sky[env.period]; c.fillRect(x-w,y-h,w*2,h*2)
  glow(c,mx,my,r*3.6,night ? '#fffbea45' : '#fff3bbbc')
  // Keep rain inside the central opening, behind the lattice and the writing desk.
  c.beginPath(); c.rect(x-w*.63,y-h,w*1.26,h*1.64); c.clip()
  if (env.weather) {
    const rain = env.weather === 1
    c.fillStyle = rain ? '#30455a2b' : '#cdd9e211'
    c.fillRect(x-w,y-h,w*2,h*2)
    for (let i=0;i<42;i++) {
      const px = x-w*.61 + i*83%(w*1.22) + Math.sin(t+i)*(rain ? 1 : 7)
      const py = y-h + (i*117 + t*(rain ? 270 : 22+i%7))%(h*1.65)
      c.fillStyle = rain ? '#d2e7ff62' : '#fffeeeb8'
      c.fillRect(Math.round(px),Math.round(py),rain ? 2 : 4,rain ? 11 : 4)
    }
  } else if (night) {
    for (let i=0;i<14;i++) {
      c.fillStyle = Math.sin(i+t)>0 ? '#fffccd99' : '#ffefac53'
      c.fillRect(x-w*.45+(i*49)%w,y-h+16+(i*47)%(h*.42),2,2)
    }
  }
  const [wx,wy,length] = room.water
  for (let i=0;i<13;i++) {
    c.fillStyle = `rgba(246,219,156,${.22+.16*Math.sin(t*1.5+i)})`
    c.fillRect(wx+(39*i)%length+Math.round(Math.sin(t+i)*4),wy+(i*7)%41,4+i%9,2)
  }
  c.restore()
}

function fireside(c,room,env,t) {
  const [x,y,w,h] = room.glass
  c.save()
  c.beginPath(); c.roundRect(x,y,w,h,[w*.4,w*.4,0,0]); c.clip()
  c.fillStyle = env.period === '夜晚' ? '#111a49bf' : sky[env.period]
  c.fillRect(x,y,w,h)
  if (env.weather) {
    const rain = env.weather === 1
    c.fillStyle = rain ? '#cde5ff80' : '#fffeedcc'
    for (let i=0;i<40;i++) c.fillRect(x+(i*79)%w+Math.sin(t+i)*4,y+(i*117+t*(rain?260:32))%h,3,rain?13:4)
  } else if (env.period === '夜晚') {
    c.fillStyle = '#fff8d7'
    for (let i=1;i<18;i++) c.fillRect(x+(i*71)%w,y+(i*47)%(h*.39),3,3)
  }
  c.restore()
  const [fx,fy] = room.fire
  c.save()
  c.globalCompositeOperation = 'screen'
  glow(c,fx,fy,198+12*Math.sin(t*6),'#ff94188c')
  for (let i=0;i<9;i++) {
    const height = 19+12*Math.sin(t*7+i*3)+19*Math.sin(i/3)
    c.fillStyle = i%2 ? '#ffbd2155' : '#fff98c80'
    c.fillRect(fx+i*8-34,fy-height,8,height)
    c.fillStyle = '#ffdc65'
    c.fillRect(fx-46+(i*23)%95,fy-(i*19+t*(50+i*3))%101,3,5)
  }
  c.restore()
  const [cx,cy] = room.clock, [hour,minute] = env.time.split(':').map(Number)
  c.fillStyle='#fbd594'; c.beginPath(); c.arc(cx,cy,15,0,2*Math.PI); c.fill()
  for (const [a,len] of [[minute/60,13],[(hour+minute/60)/12,9]]) {
    c.strokeStyle='#452031'; c.lineWidth=3; c.beginPath(); c.moveTo(cx,cy)
    c.lineTo(cx+len*Math.sin(a*Math.PI*2),cy-len*Math.cos(a*Math.PI*2)); c.stroke()
  }
}

function teaSteam(c,[x,y],t) {
  for (let i=0;i<32;i++) {
    const drift = (i*2+t*18)%64
    const edge = Math.sin(drift/12 + t*1.2) * (drift*.14+1)
    c.fillStyle = `rgba(255,244,215,${.53*(1-drift/64)})`
    c.fillRect(x+Math.round(edge), y-drift,4,3)
    c.fillRect(x-10+Math.round(edge*.6), y-drift*.67,2,2)
  }
}

export function atmosphere(c,room,env,ms,still) {
  const t = ms/1000
  c.fillStyle = tint[env.period]; c.fillRect(0,0,room.width,room.height)
  if (room.fire) fireside(c,room,env,t)
  else landscape(c,room,env,t)
  c.save()
  c.globalCompositeOperation = 'screen'
  const late = env.period === '夜晚' || env.period === '黄昏'
  for (const [x,y,r] of room.lights) {
    const pulse = Math.round(r*.055*Math.sin(t*1.35+x))
    glow(c,x,y,r+pulse,late ? '#ffae3f61' : '#ffc56332')
  }
  const [x,y,w,h] = room.screen
  glow(c,x+w/2,y+h/2,w,'#83decd39')
  const [tx,ty] = room.cup
  glow(c,tx,ty+47,151,'#ffc77b20')
  teaSteam(c,room.cup,t)
  if (!still) for (let i=0;i<22;i++) {
    c.fillStyle = `rgba(255,228,162,${.22+.19*Math.sin(t+i)})`
    c.fillRect((i*283+12*Math.sin(i+t/3))%room.width,room.height-(i*107+t*(4+i%4))%room.height,3,3)
  }
  c.restore()
  if (room.bamboo) for (let i=0;i<6;i++) {
    const [bx,by] = room.bamboo
    const a = i*1.8 + .1*Math.sin(t*1.3+i)
    c.fillStyle = i%2 ? '#76833cd1' : '#a9a648cc'
    for (let j=0;j<10;j++) c.fillRect(bx+Math.round(Math.cos(a)*j*4),by+Math.round(Math.sin(a)*j*4+j*j*.27),4,3+Math.round(Math.sin(j/3)*4))
  }
  const [fx,fy] = room.flower
  c.fillStyle = bud[env.season]
  for (let i=0;i<3;i++) {
    const py = (i*59+t*12)%139
    c.globalAlpha = .68*Math.sin(py/139*Math.PI)
    c.fillRect(fx+34*i+Math.sin(py/16)*8,fy-36+py,5,4)
  }
  c.globalAlpha=1
  if (env.festival) for (const [x,y] of room.lights.slice(0,2)) {
    c.fillStyle = env.festival==='春节' ? '#b83720ad' : '#70553177'
    c.fillRect(x-24,y-25,48,54)
    c.fillStyle='#ffdf90'; c.fillRect(x-1,y+39,2,44); c.fillRect(x-5,y+69,10,22)
  }
}
