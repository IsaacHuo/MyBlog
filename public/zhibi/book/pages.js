// The WebGL sheets use a 1024 × 1408 design space on both renderers.
const ink = '#29382c'
const muted = '#62675d'
const illustrations = {
  pencil: '01-walking-pencil', kite: '02-flower-balloon', garden: '03-tea-break',
  reader: '08-sun-nap', notebook: '09-book-picnic', leaves: '10-tea-sprout',
}

function measure(ctx, parts, gap) {
  return parts.reduce((sum, part) => sum + ctx.measureText(part).width + (part === '/' || part === '·' ? 2 * gap : 0), 0)
}

function text(ctx, content, x, y, size, { color = ink, family = 'Zhibi', align = 'left', maxWidth, markGap = 0 } = {}) {
  ctx.save()
  ctx.fillStyle = color
  ctx.textBaseline = 'alphabetic'
  ctx.textAlign = 'left'
  ctx.font = `400 ${size}px ${family}`
  const parts = markGap ? content.split(/([/·])/).filter(Boolean) : [content]
  const natural = measure(ctx, parts, markGap)
  const scale = maxWidth && natural > maxWidth ? maxWidth / natural : 1
  ctx.font = `400 ${size * scale}px ${family}`
  const gap = markGap * scale
  let offset = align === 'right' ? x - measure(ctx, parts, gap) : x
  for (const part of parts) {
    const margin = part === '/' || part === '·' ? gap : 0
    offset += margin
    ctx.fillText(part, offset, y)
    offset += ctx.measureText(part).width + margin
  }
  ctx.restore()
}

function lines(ctx, content, x, y, size, leading = 1.65, options) {
  content.forEach((line, index) => text(ctx, line, x, y + index * size * leading, size, options))
}

function rule(ctx, x, y, length, color = '#d8dbcc') {
  ctx.strokeStyle = color
  ctx.lineWidth = 1.2
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.lineTo(x + length, y)
  ctx.stroke()
}

function illustration(ctx, image, x, y, width, height) {
  if (!image) return
  const scale = Math.min(width / image.width, height / image.height)
  const w = image.width * scale, h = image.height * scale
  ctx.save()
  ctx.globalCompositeOperation = 'multiply'
  ctx.drawImage(image, x + (width - w) / 2, y + (height - h) / 2, w, h)
  ctx.restore()
}

function runningLabel(ctx, left, right, y, mobile) {
  const size = mobile ? 64 : 42
  const font = 'Zhibi, "PingFang SC", "Microsoft YaHei", sans-serif'
  const mono = 'Zhibi, "SFMono-Regular", Consolas, monospace'
  ctx.save()
  ctx.font = `400 ${size}px ${font}`
  const leftWidth = measure(ctx, left.split(/([/·])/).filter(Boolean), 24)
  ctx.font = `400 ${size}px ${mono}`
  const rightWidth = measure(ctx, right.split(/([/·])/).filter(Boolean), 24)
  ctx.restore()
  const rightY = leftWidth + 40 + rightWidth > 864 ? y + Math.round(size * 1.35) : y
  text(ctx, left, 80, y, size, { family: font, color: muted, markGap: 24, maxWidth: 864 })
  text(ctx, right, 944, rightY, size, { family: mono, color: muted, align: 'right', markGap: 24 })
}

function header(ctx, left, right, mobile) {
  runningLabel(ctx, left, right, 100, mobile)
}

const drawCover=(ctx,art,mobile)=>{header(ctx,"一册稚笔，写得不那么规矩。","2026 / 01",mobile);
text(ctx,"稚",102,590,400);
text(ctx,"笔",426,962,400);
illustration(ctx,art.pencil,80,mobile?874:947,388,182);
lines(ctx,["轻盈的笔触，有意错落的结构。","中英数字，都有自己的小脾气。"],88,mobile?1141:1184,mobile?64:44,mobile?1.4:1.6)};
const drawWind=(ctx,art,mobile)=>{header(ctx,"把一个字，看得近一点。","HANZI / 03",mobile);
ctx.fillStyle="#e6e9b9";
ctx.beginPath();
ctx.ellipse(512,580,350,390,-.035,0,Math.PI*2);
ctx.fill();
text(ctx,"风",512,806,595,{align:"center"});
illustration(ctx,art.kite,mobile?772:748,990,210,210);
lines(ctx,["把一阵风，写得轻一点。","把一个字，看得近一点。"],84,mobile?1141:1162,mobile?64:48,mobile?1.4:1.6)};
const drawPoem=(ctx,art,mobile)=>{header(ctx,"写一首小诗","A LITTLE POEM",mobile);
lines(ctx,["慢慢写，","也很好。"],86,390,126,1.5);
rule(ctx,88,704,94,"#929e71");
lines(ctx,["风把一页纸翻过，","阳光在空白处停留。","今天没有大事，","只想记下这些小事。"],88,mobile?792:806,mobile?68:52,mobile?1.4:1.7);
illustration(ctx,art.garden,mobile?434:419,mobile?1054:1052,mobile?420:450,mobile?185:198)};
const drawAfternoon=(ctx,art,mobile)=>{header(ctx,"文字的生活","READING / 05",mobile);
text(ctx,"午后。",88,347,176);
lines(ctx,["给自己泡了一杯茶。","窗外的风很轻，","阳光落在纸上。","","随手写下的一句话，","也可以有自己的节奏。"],91,mobile?476:516,mobile?68:56,mobile?1.35:1.64);
illustration(ctx,art.notebook,mobile?505:460,mobile?1039:982,mobile?300:390,mobile?200:260);
text(ctx,"写在一个平常的下午",90,mobile?1013:1201,mobile?64:42,{color:muted})};
const drawAlphabet=(ctx,art,mobile)=>{header(ctx,"同样的手写性格，也在这里。","LATIN / 07",mobile);
lines(ctx,["Hello,","稚笔。"],88,375,158,1.45);
rule(ctx,88,726,846);
lines(ctx,["Aa Bb Cc Dd Ee Ff Gg","Hh Ii Jj Kk Ll Mm rule","Oo Pp Qq Rr Ss Tt","Uu Vv Ww Xx Yy Zz"],90,831,mobile?60:50,mobile?1.5:1.7,{maxWidth:838});
text(ctx,"not too neat, just right.",90,mobile?1210:1219,mobile?64:42,{maxWidth:822});
illustration(ctx,art.pencil,641,493,261,158)};
const drawNumerals=(ctx,art,mobile)=>{header(ctx,"数字与标点","NUMERALS / 08",mobile);
lines(ctx,["01234","56789"],82,392,155,1.5,{maxWidth:862});
lines(ctx,["!? & @","( )「 」"],86,mobile?783:823,105,1.65);
rule(ctx,88,mobile?1019:1083,94,"#929e71");
lines(ctx,["逗号让话停一停，","句号给今天画个小圆。"],90,mobile?1132:1153,mobile?64:48,mobile?1.4:1.6)};
const drawTeaMenu=(ctx,art,mobile)=>{header(ctx,"一份日常小样本","TEA & A LITTLE JOY",mobile);
text(ctx,"今日小茶单",88,342,97,{maxWidth:846});
rule(ctx,88,422,846,"#bcc48c");
;[["一杯春天","18."],["慢慢乌龙","22."],["晚风茉莉","20."]].forEach(([name,price],index)=>{const baseline=561+index*123;text(ctx,name,88,baseline,57);
text(ctx,price,930,baseline,57,{align:"right"})});
rule(ctx,88,883,846,"#bcc48c");
lines(ctx,["热饮慢慢喝，","小心烫口。"],88,996,mobile?64:56,mobile?1.45:1.65);
illustration(ctx,art.leaves,mobile?749:610,960,mobile?259:303,mobile?252:295);
text(ctx,"每日 10:00 至 20:00",90,1215,mobile?64:42,{color:muted})};
const drawGrid=(ctx,art,mobile)=>{header(ctx,"字格一样，站姿不一样。","HANZI / 04",mobile);
lines(ctx,["轻暖","日常"],86,405,183,1.4);
illustration(ctx,art.reader,496,653,423,423);
lines(ctx,["细而清楚的笔画，","留着一笔一画的手写感。"],90,mobile?1137:1153,mobile?64:50,mobile?1.4:1.6)};
export const pages=[drawCover,drawPoem,drawWind,drawGrid,drawAfternoon,drawTeaMenu,drawAlphabet,drawNumerals]

export async function createTextures(THREE, { mobile = false } = {}) {
  const [font, images] = await Promise.all([
    document.fonts.load('56px Zhibi', '风轻日暖'),
    Promise.all(Object.entries(illustrations).map(async ([key, name]) => {
      const image = new Image()
      image.src = `/zhibi/doodles/${name}.webp`
      await image.decode()
      return [key, image]
    }))
  ])
  if (!font.length) throw new Error('稚笔字体尚未加载完成')
  const art = Object.fromEntries(images)
  const textures = pages.map((draw, index) => {
    const sheet = document.createElement('canvas')
    sheet.width = 1024
    sheet.height = 1408
    const ctx = sheet.getContext('2d')
    ctx.fillStyle = index === 5 ? '#edf0bf' : '#fcfcf9'
    ctx.fillRect(0, 0, 1024, 1408)
    draw(ctx, art, mobile)
    runningLabel(ctx, '', String(index + 1).padStart(2, '0'), 1320, mobile)
    const right = index % 2 === 0
    const shadow = ctx.createLinearGradient(right ? 1024 : 0, 0, right ? 975 : 49, 0)
    shadow.addColorStop(0, 'rgba(75, 67, 46, .055)')
    shadow.addColorStop(1, 'rgba(75, 67, 46, 0)')
    ctx.fillStyle = shadow
    ctx.fillRect(right ? 975 : 0, 0, 49, 1408)
    const texture = new THREE.CanvasTexture(sheet)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.minFilter = THREE.LinearMipmapLinearFilter
    texture.magFilter = THREE.LinearFilter
    texture.generateMipmaps = true
    texture.needsUpdate = true
    return texture
  })
  return { textures, dispose() {
    for (const texture of textures) {
      texture.dispose()
      texture.image.width = texture.image.height = 1
    }
  }}
}
