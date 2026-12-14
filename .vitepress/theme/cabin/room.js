// Coordinates are in the source illustration, not viewport pixels. Feet are the anchor.
export const names = {
  projects: '项目书柜', journal: '文章手札', computer: '书房电脑', photos: '行迹长卷',
  board: '案头便笺', life: '茶器与日常', mail: '寄一封信', globe: '山川舆图', radio: '茶室音响', chest: '百宝匣',
  window: '月窗听雨', lamp: '竹影灯', cat: '摸摸虎斑猫', welcome: '茶席 · 关于我', menu: '书房小引'
}

function spot(id, rect, x, y, dir = 'up') {
  return { id, rect, x, y, dir, label: names[id] }
}

export const hearth = {
  width: 1536, height: 1024, unit: 3, heroUnit: 2.32, spawn: [762, 790],
  image: '/cabin/tea/wide.webp', front: '/cabin/tea/wide-front.webp', frontY: 506, frontEdge: 970,
  bounds: [52,553,1455,966],
  blocks: [[0,0,350,600], [302,0,774,600], [451,580,615,623], [914,0,1244,585],
    [1180,0,1536,602],[1320,585,1536,819],[0,727,659,949],[0,908,449,1024],[935,845,1536,1024]],
  spots: [
    spot('projects',[12,90,308,491],171,653), spot('board',[346,214,158,121],420,642),
    spot('journal',[333,336,275,250],542,654), spot('computer',[615,369,141,208],710,643),
    spot('window',[549,53,438,315],833,583), spot('photos',[997,93,135,286],974,626),
    spot('radio',[958,383,244,179],1091,631), spot('life',[1211,116,317,386],1284,651),
    spot('lamp',[1348,506,185,305],1267,710,'right'), spot('welcome',[8,644,625,307],701,782,'left'),
    spot('chest',[974,775,166,141],1038,741,'down'), spot('mail',[1141,771,111,147],1188,741,'down'),
    spot('globe',[1254,804,207,129],1283,755,'down')
  ],
  lights: [[392,111,156],[1156,115,167],[370,362,146],[1464,209,111],[1387,594,246]],
  screen: [654,388,54,30], cup: [340,688], window: [763,254,214,201], moon:[832,116,19],
  bamboo:[1455,487], water:[787,326,118], flower:[190,607],
  beds: [[929,799],[702,698],[854,655],[691,855]]
}

export const loft = {
  width: 1024, height: 1536, unit: 3.4, heroUnit: 2.95, spawn: [471, 961],
  image: '/cabin/tea/tall.webp', front: '/cabin/tea/tall-front.webp', frontY: 890, frontEdge: 1300,
  bounds: [50,698,971,1386],
  blocks: [[0,0,550,738],[276,705,429,765],[592,0,1024,739],[811,747,1024,1064],
    [0,1100,480,1267],[0,1180,299,1362],[552,1170,1024,1305]],
  spots: [
    spot('projects',[0,284,190,424],122,793), spot('board',[190,369,127,121],227,794),
    spot('journal',[189,500,219,206],335,803), spot('computer',[410,518,121,192],463,802),
    spot('window',[328,238,363,276],562,744), spot('photos',[690,291,112,235],646,792),
    spot('radio',[609,540,214,170],736,793), spot('life',[828,296,195,408],789,803),
    spot('lamp',[825,729,196,324],764,959,'right'), spot('welcome',[4,1009,455,308],515,1097,'left'),
    spot('chest',[589,1089,143,169],622,1052,'down'), spot('mail',[733,1088,99,164],750,1050,'down'),
    spot('globe',[833,1117,182,144],835,1096,'down')
  ],
  lights: [[205,260,164],[817,259,155],[226,536,135],[981,379,96],[887,843,269]],
  screen: [448,558,47,26], cup: [245,1046], window:[509,416,175,169], moon:[563,302,17],
  bamboo:[960,689], water:[525,491,100], flower:[146,943],
  beds: [[651,951],[328,919],[700,895],[434,993]]
}

// The original cabin and the study share content identifiers, not projected geometry.
const cabinNames = {
  projects:'项目书架', board:'公告板', computer:'个人电脑', journal:'文章日记', window:'窗外天气',
  photos:'照片墙', lamp:'壁炉', globe:'地球仪', life:'沙发与日常', radio:'收音机', chest:'储物箱', mail:'联系我'
}
function cabinSpot(...args) {
  const item = spot(...args)
  return { ...item, label:cabinNames[item.id] }
}

const wideCabin = {
  width:1536, height:1024, unit:3.5, heroUnit: 2.32, spawn:[752,776],
  image:'/cabin/timber/wide.webp', front:'/cabin/timber/wide-front.webp', frontY:600, frontEdge:875,
  bounds:[48,528,1480,962],
  blocks:[[0,0,314,568],[256,0,610,590],[1008,0,1536,556],[1360,0,1536,594],
    [0,728,349,933],[296,786,470,944],[1128,774,1442,879],[1406,738,1536,965],[1270,903,1536,1024],[0,910,290,1024]],
  spots:[
    cabinSpot('projects',[12,143,270,400],160,607), cabinSpot('board',[326,176,236,150],610,610),
    cabinSpot('computer',[285,335,135,225],340,624), cabinSpot('journal',[420,327,173,240],511,627),
    cabinSpot('window',[628,90,289,329],773,559), cabinSpot('photos',[985,172,150,221],994,567),
    cabinSpot('lamp',[1189,334,174,179],1244,600), cabinSpot('globe',[1364,373,116,207],1392,631),
    cabinSpot('life',[0,642,315,272],204,681,'down'), cabinSpot('radio',[316,700,128,223],466,730,'left'),
    cabinSpot('chest',[1153,699,253,171],1090,815,'right'), cabinSpot('mail',[1408,605,123,314],1356,667,'right')
  ],
  fire:[1288,452], screen:[341,357,44,32], cup:[428,395], lights:[[325,151,145],[1136,149,145],[488,370,135]],
  clock:[1296,266], glass:[650,101,251,301], flower:[690,424],
  beds:[[949,820],[612,727],[933,674],[817,862]]
}
const tallCabin = {
  width:1024, height:1536, unit:3.5, heroUnit: 2.95, spawn:[494,930],
  image:'/cabin/timber/tall.webp', front:'/cabin/timber/tall-front.webp', frontY:1000, frontEdge:1290,
  bounds:[50,651,975,1412],
  blocks:[[0,0,215,673],[198,0,467,697],[622,0,1024,677],[891,0,1024,718],
    [0,1156,379,1344],[322,1190,497,1349],[616,1187,907,1292],[885,1110,1024,1536],[739,1351,1024,1536],[0,1355,300,1536]],
  spots:[
    cabinSpot('projects',[0,279,220,370],135,724), cabinSpot('board',[231,304,174,147],445,717),
    cabinSpot('computer',[220,458,115,213],257,738), cabinSpot('journal',[335,455,119,210],377,748),
    cabinSpot('window',[445,225,171,306],531,689), cabinSpot('photos',[645,304,126,193],687,715),
    cabinSpot('lamp',[740,458,161,186],804,732), cabinSpot('globe',[901,494,123,207],935,773),
    cabinSpot('life',[0,1051,340,280],215,1091,'down'), cabinSpot('radio',[340,1100,134,218],464,1120,'left'),
    cabinSpot('chest',[636,1108,250,174],576,1210,'right'), cabinSpot('mail',[890,1012,134,324],829,1072,'right')
  ],
  fire:[837,579], screen:[258,483,33,23], cup:[328,514], lights:[[261,225,136],[756,228,136],[362,494,112]],
  clock:[854,408], glass:[455,248,146,264], flower:[477,535],
  beds:[[674,957],[305,914],[716,836],[397,993]]
}

export const settings = {
  study: { title:'中式书房', hero:'/cabin/scholar.webp', wide:hearth, tall:loft, labels:names },
  timber: { title:'暖木小屋', hero:'/cabin/isaac.webp', wide:wideCabin, tall:tallCabin,
    labels:{...names,...cabinNames,welcome:'关于我',menu:'小屋指南'} }
}

export function walkable(room, x, y) {
  const [l,t,r,b] = room.bounds
  return x >= l && x <= r && y >= t && y <= b && !room.blocks.some(
    ([left,top,right,bottom]) => x >= left && x <= right && y >= top && y <= bottom)
}

export const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)

// Visibility graph over the corners of solid footprints. No diagonal corner cutting.
function clear(room,a,b) {
  return !room.blocks.some(([l,t,r,d]) => {
    let enter = 0, exit = 1
    for (const [p,v,min,max] of [[a.x,b.x-a.x,l,r],[a.y,b.y-a.y,t,d]]) {
      if (!v) {
        if (p < min || p > max) return false
      } else {
        const u = (min-p)/v, w = (max-p)/v
        enter = Math.max(enter,Math.min(u,w))
        exit = Math.min(exit,Math.max(u,w))
      }
    }
    return enter <= exit
  })
}

export function pathTo(room, start, target) {
  if (!walkable(room,target.x,target.y)) return []
  if (clear(room,start,target)) return [target]
  const corners = room.blocks.flatMap(([l,t,r,b]) => [l-1,r+1].flatMap(x => [t-1,b+1].map(y => ({x,y}))))
  const pending = new Set([...corners.filter(p => walkable(room,p.x,p.y)),target])
  const paths = new Map([[start,{cost:0,via:[]}]])
  let node = start
  while (node) {
    const {cost,via} = paths.get(node)
    if (node === target) return via
    let nearest, best = Infinity
    pending.delete(node)
    for (const next of pending) {
      const length = cost + distance(node,next)
      if (length < (paths.get(next)?.cost ?? Infinity) && clear(room,node,next)) {
        paths.set(next,{cost:length,via:[...via,next]})
      }
      const estimate = paths.get(next)?.cost + distance(next,target)
      if (estimate < best) { best = estimate; nearest = next }
    }
    node = nearest
  }
  return []
}
