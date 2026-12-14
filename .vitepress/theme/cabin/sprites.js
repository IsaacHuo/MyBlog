// Each glyph is one pixel. The shared brown outline softens against dark wood.
const ink = {
  X: '#2b1c29',
  d: '#482635',
  b: '#673538',
  c: '#904736',
  h: '#b96439',
  l: '#eb9655',
  p: '#cd7051',
  s: '#f3a46b',
  f: '#ffcf91',
  i: '#ffebbf',
  a: '#f88469',
  e: '#864133',
  W: '#fffceb',
  n: '#957262',
  t: '#dab686',
  w: '#fff0c6',
  D: '#243339',
  G: '#354d42',
  g: '#567044',
  m: '#86974b',
  M: '#becc6a',
  o: '#ffc548',
  R: '#8a2132',
  r: '#d32c31',
  v: '#ff5035',
  V: '#ff9a58',
  B: '#5b322a',
  u: '#9e5032',
  U: '#d58247',
  A: '#44333a',
  S: '#665256',
  T: '#93786a',
  C: '#b69978',
  F: '#dbb780',
  Y: '#fae4b2',
  E: '#99b397',
  H: '#ff7775',
}

// Compile horizontal runs once; no image fetches, smoothing or DOM required.
function pixels(rows) {
  const runs = []
  rows.forEach((row, y) => {
    for (const match of row.matchAll(/([a-zA-Z])\1*/g)) {
      runs.push([ink[match[1]], match.index, y, match[0].length])
    }
  })
  return (ctx, x, y) => {
    for (const [color, dx, dy, width] of runs) {
      ctx.fillStyle = color
      ctx.fillRect(x + dx, y + dy, width, 1)
    }
  }
}

function anchor(ctx, x, y, dir, radius) {
  ctx.save()
  ctx.translate(Math.round(x), Math.round(y))
  if (dir === 'left') ctx.scale(-1, 1)
  ctx.fillStyle = 'rgba(41, 19, 36, 0.21)'
  ctx.fillRect(-radius, -2, radius * 2, 3)
  ctx.fillRect(2 - radius, -3, radius * 2 - 4, 1)
  ctx.fillRect(2 - radius, 1, radius * 2 - 4, 1)
  ctx.fillRect(3 - radius, -2, radius * 2 - 6, 2)
}

// 48 × 90 cells: front / right / back. Mirror the right profile for left steps.
export function drawHero(ctx, sheet, dir, state, ms) {
  if (!sheet.complete || !sheet.naturalWidth) return
  const row = dir === 'up' ? 2 : dir === 'down' ? 0 : 1
  let frame = Number(ms%4200 > 4050)
  if (state === 'walk') frame = 2 + Math.floor(ms/61)%8
  if (state === 'use') frame = 10 + Number(ms > 88)
  if (state === 'rest') frame = 12 + Number(ms%2900 > 1600)
  anchor(ctx,0,0,dir,12)
  if (state === 'idle' && ms%3000 > 1600) ctx.scale(1,.989)
  ctx.drawImage(sheet,frame*48,row*90,48,90,-24,-90,48,90)
  ctx.restore()
}

// Tabby: dark forehead stripes, a milk-white bib and four white socks.
const face = pixels([
  '.XX.........XX.',
  '.XTX.......XCX.',
  '.XCHXXXXXXXFCX.',
  '.XTHCTATATCFHX.',
  '.XACCASCTASCCX.',
  'XSTCTSCFCSCTTSX',
  'XACTXXTFTXXTCSX',
  'XCCWXXCFCWXXTCX',
  'XSTEXEFYFEXETSX',
  'XACCFYYpYYFCCAX',
  '.XTYwYwAwYwYTX.',
  '..XSYwwwWwYAX..',
  '....XSTTTSX....',
  '.....XXXXX.....',
])

const closed = pixels([
  '...CCC...CCC',
  '...AAA...AAA',
  '...FCC...CCF',
])

const whiskers = pixels([
  'YYY...........YYY',
  '...Y.........Y...',
  '..Y...........Y..',
])

const catProfile = pixels([
  '.XX......XX...',
  '.XTX....XCX...',
  '.XCAXXXXTAX...',
  '.XCHSCTATCX...',
  '.XTSATCATAX...',
  'XCTASTCSTTCX..',
  'XTSTTCCTXXXCX.',
  'XACASTCCWXXFX.',
  'XCTCASSFEXEYpX',
  'XSTACTCYYwwYAX',
  '.XSTSCYwwwwYX.',
  '..XTSCTYYYYX..',
  '...XSTTTTSX...',
  '....XXXXXX....',
])

const haunch = pixels([
  '.....XXXXXXX..',
  '...XXTTSCFCSX.',
  '..XCTASTSYFCSX',
  '.XCTAATTCYYFSX',
  'XTCSSACFYYYYCX',
  'XTACTTCFwwwwCX',
  'XTAASCTTwwwwTX',
  'XSTTACASSwwCSX',
  '.XASSCCTAYYTX.',
  '..XTTTTSSTTSX.',
  '..XSSSASASSAX.',
  '...XXXXXXXXX..',
])

const paw = pixels([
  'XTCAX',
  'XASTX',
  'XCCSX',
  'XTTSX',
  'XwwwX',
  'XWwYX',
  '.XXX.',
])

const toe = pixels([
  '.XXX.',
  'XWwwX',
  'XwwYX',
  '.XXX.',
])

const flank = pixels([
  '...XXXXXXXXXXX...',
  '..XCCCSTASTCTTXX.',
  '.XCTATSCACTASCCSX',
  'XCTAATTCSTSATTCCX',
  'XCTSCCTTCSCCAYYFX',
  'XTASTCCTTCFYwwwYX',
  'XTTTCTTFFFwwwYYSX',
  '.XSTTFFYYYYFFTSX.',
  '..XSSSSSSSSSSXX..',
  '...XXXXXXXXXX....',
])

const tail = pixels([
  '..XX....',
  '.XASX...',
  'XSSTX...',
  'XTCAX...',
  'XAAX....',
  'XTCX....',
  'XCTTX...',
  '.XASXX..',
  '..XATTX.',
  '...XASCX',
  '....XXSX',
  '......X.',
])

const lowTail = pixels([
  '..XXXXXXXX..',
  '.XATCACTSSX.',
  'XASTCSTASCTX',
  'XAASTACTASAX',
  '.XXXXXXXXXX.',
])

const lying = pixels([
  '...XXXXXXXXXXXX...',
  '..XCCSCTATSATSXX..',
  '.XCTASCTASCACTTCX.',
  'XTTASSCCTTSCTTCTX.',
  'XTCCTASTCCSTTTCFAX',
  'XSASSCTCTCCCFFYFAX',
  'XSTTTSTTSFFYwwwYSX',
  '.XSTCCCCTTYwwwwYSX',
  '..XSSSTTTTSSSASSX.',
  '...XXXXXXXXXXXXX..',
])

const stretching = pixels([
  '...XXXXX.........',
  '..XCTATSX........',
  '.XCTSACTTX.......',
  'XSTACTSSCTX......',
  'XCAACTTASCTX.....',
  'XTSTSCCTSCTX.....',
  'XCCTCCCTTCTTX....',
  'XTSAYFTTYFYFSX...',
  '.XSAXSYwwwwYFSXX.',
  '..XX.XSYYYwYYFSX.',
  '......XSSSSTTTTXX',
  '.......XXXXSSSTTX',
  '...........XXXXX.',
])

const apple = pixels([
  '...X.MM..',
  '...Bmg...',
  '.XXBXXX..',
  'XVVvvvrX.',
  'XWvvvvvRX',
  'XvVvvrrRX',
  'XvvrrrrRX',
  '.XrrrRRX.',
  '..XXXXX..',
])

const heart = pixels([
  '.RR..RR.',
  'RVvRRvrR',
  'RWvvvvrR',
  'RvvvvrrR',
  '.RvrrrR.',
  '..RrrR..',
  '...RR...',
])

function tabbyHead(ctx, x, y, eyesClosed) {
  face(ctx, x, y)
  whiskers(ctx, x - 1, y + 9)
  if (eyesClosed) closed(ctx, x, y + 6)
}

export function drawCat(ctx, x, y, dir, state, ms) {
  const walking = state === 'walk'
  const asleep = state === 'sleep'
  const playing = state === 'love'
  const beat = Math.floor(ms / 90) % 8
  const breath = Number(ms % 2200 > 1400)
  const swish = Math.round(Math.sin(ms / 360))
  const blink = ms % 4100 >= 3920
  anchor(ctx, x, y, dir, walking || asleep ? 12 : 10)

  if (walking) {
    const dx = [0, 1, 2, 1, 0, -1, -2, -1][beat]
    const bob = Number(beat % 4 < 2)
    tail(ctx, -15, -17 + swish)
    paw(ctx, -7 - dx, beat < 4 ? -8 : -7)
    paw(ctx, 3 + dx, beat >= 4 ? -8 : -7)
    flank(ctx, -10, -14 + bob)
    paw(ctx, -9 + dx, beat >= 4 ? -8 : -7)
    paw(ctx, 1 - dx, beat < 4 ? -8 : -7)
    catProfile(ctx, 0, -19 + bob)
  }
  else if (asleep) {
    lowTail(ctx, -15, -6 + swish)
    lying(ctx, -10, -11 + breath)
    toe(ctx, -4, -4)
    toe(ctx, 9, -4)
    apple(ctx, 1, -9)
    tabbyHead(ctx, -2, -19 + breath, true)
  }
  else if (state === 'stretch') {
    const push = Math.round(Math.sin(ms / 280))
    tail(ctx, -15, -19 + push)
    paw(ctx, -9, -7)
    stretching(ctx, -10, -15)
    toe(ctx, 5 + push, -4)
    toe(ctx, 10 + push, -4)
    tabbyHead(ctx, 0, -16 + push, true)
  }
  else {
    const hop = playing && beat < 3 ? 1 : 0
    lowTail(ctx, -14 + swish, -6)
    haunch(ctx, -8, -12)
    toe(ctx, -8, -4)
    paw(ctx, -2, -7)
    paw(ctx, 4, -7 - hop * 2)
    tabbyHead(ctx, -5, -20 + breath - hop, playing || blink)
    if (playing) heart(ctx, -3, -28 - Math.floor(beat / 3))
  }
  ctx.restore()
}
