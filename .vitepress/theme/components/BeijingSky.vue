<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useData } from 'vitepress'

const { page } = useData()
const zh = computed(() => page.value.relativePath.startsWith('zh/'))
const chineseWeather: Record<string, string> = {
  Clear: '晴', 'Mostly clear': '少云', 'Partly cloudy': '多云', Overcast: '阴',
  Fog: '雾', Snow: '雪', Storm: '雷暴', Rain: '雨',
}

type Reading = { at: number; temperature: number; code: number; day: number }
const cacheKey = 'beijing-sky:39.9042,116.4074:v1'
const ttl = 30 * 60 * 1000
const endpoint = 'https://api.open-meteo.com/v1/forecast?latitude=39.9042&longitude=116.4074&current=temperature_2m,weather_code,is_day&timezone=Asia%2FShanghai'
const reading = ref<Reading>()
const night = ref(false)
let timer: number
let request: AbortController | undefined

function valid(r: Reading | undefined): r is Reading {
  return !!r && Number.isFinite(r.at) && r.at <= Date.now() && Date.now() - r.at < ttl
    && Number.isFinite(r.temperature) && Number.isInteger(r.code) && [0, 1].includes(r.day)
}

function localSky() {
  const hour = new Date(Date.now() + 8 * 3600000).getUTCHours()
  night.value = hour < 6 || hour >= 18
}

async function refresh() {
  if (valid(reading.value)) return
  reading.value = undefined
  localSky()
  if (request) return
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null')
    if (valid(cached)) {
      reading.value = cached
      night.value = !cached.day
      return
    }
  } catch { /* Storage may be disabled. */ }
  request = new AbortController()
  const timeout = window.setTimeout(() => request?.abort(), 8000)
  try {
    const response = await fetch(endpoint, { signal: request.signal })
    if (!response.ok) return
    const { current } = await response.json()
    const result = { at: Date.now(), temperature: current?.temperature_2m, code: current?.weather_code, day: current?.is_day }
    if (!valid(result)) return
    reading.value = result
    night.value = !result.day
    try { localStorage.setItem(cacheKey, JSON.stringify(result)) } catch { /* Memory only. */ }
  } catch { /* Keep the static Beijing scene without weather claims. */ }
  finally {
    window.clearTimeout(timeout)
    request = undefined
  }
}

onMounted(() => {
  refresh()
  timer = window.setInterval(refresh, 60000)
  document.addEventListener('visibilitychange', refresh)
})
onUnmounted(() => {
  window.clearInterval(timer)
  document.removeEventListener('visibilitychange', refresh)
  request?.abort()
})

const weather = computed(() => {
  const code = reading.value?.code
  if (code === undefined) return ''
  if (code === 0) return 'Clear'
  if (code <= 3) return ['','Mostly clear','Partly cloudy','Overcast'][code]
  if ([45, 48].includes(code)) return 'Fog'
  if ([71, 73, 75, 77, 85, 86].includes(code)) return 'Snow'
  if ([95, 96, 99].includes(code)) return 'Storm'
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'Rain'
  return ''
})
const wet = computed(() => ['Snow', 'Rain', 'Storm'].includes(weather.value))
const clouds = [[28, 25], [120, 17], [212, 21], [330, 8], [418, 21], [70, 32], [196, 14], [366, 25]]
const cloudCount = computed(() => !reading.value ? 3 : reading.value.code === 0 ? 1 : reading.value.code <= 2 ? 4 : 8)
const blocks = Array.from({ length: 60 }, (_, i) => 4 + ((i * 13 + i * i * 7) % 15))
</script>

<template>
  <div
    class="beijing-sky"
    :class="{ night, live: reading }"
  >
    <svg
      aria-hidden="true"
      viewBox="0 0 480 60"
      preserveAspectRatio="none"
      shape-rendering="crispEdges"
      fill="var(--light)"
    >
      <g v-if="night">
        <path
          fill="#fff2b8"
          opacity=".12"
          d="M251 2h11v3h3v3h2v9h-3v3h-3v2h-10v-2h-3v-3h-2V8h2V5h3z"
        />
        <path d="M134 7h1v2h2v1h-2v2h-1v-2h-2V9h2zM352 18h1v2h2v1h-2v2h-1v-2h-2v-1h2zM213 9h1v1h1v1h-1v1h-1v-1h-1v-1h1z" />
        <path d="M254 5h4v2h-2v6h2v2h5v2h-2v2h-8v-2h-2v-2h-2V9h2V7h3z" />
        <rect
          v-for="i in 64"
          :key="i"
          :x="(i * 83) % 480"
          :y="2 + (i * 19 + i * i) % 31"
          width="1"
          height="1"
        />
      </g>
      <path
        v-else
        fill="#fff8b9"
        stroke="#ffb756"
        stroke-width="1"
        d="M253 6h6v2h2v2h2v6h-2v2h-2v2h-6v-2h-2v-2h-2v-6h2V8h2zM255 1h2v3h-2zM255 22h2v3h-2zM244 12h3v2h-3zM265 12h3v2h-3z"
      />
      <g class="clouds">
        <g
          v-for="([x,y], i) in clouds.slice(0, cloudCount)"
          :key="i"
          :transform="'translate(' + x + ' ' + y + ')'"
        >
          <path
            fill="var(--cloud-shade)"
            d="M0 7h3V4h5V2h4V0h8v2h3v3h5v2h5v3H0zM6 11h10v1H6zM19 11h4v1h-4z"
          />
          <path
            fill="var(--cloud)"
            d="M0 7h3V4h5V2h4V0h8v2h3v3h5v2h4v1H20V7h-5v2H0z"
          />
        </g>
      </g>
      <g
        v-if="wet"
        class="fall"
      >
        <path
          v-for="i in 66"
          :key="i"
          :transform="'translate(' + (i * 67 % 480) + ' ' + (i * 17 % 41) + ')'"
          :d="weather === 'Snow' ? 'M0 0h2v2H0z' : 'M0 0h1v3H0z'"
        />
      </g>
      <path
        v-if="weather === 'Fog'"
        d="M0 32h111v1H0zM123 35h100v1H123zM302 32h178v1H302zM45 38h127v1H45z"
      />
      <!-- Layered ridges of the Western Hills -->
      <path
        fill="var(--ridge)"
        d="M0 31h10v-3h8v-3h14v3h6v4h9v3h13v3h10v-3h7v-3h9v-3h9v4h13v3h16v4h12v-3h10v-3h12v-4h9v4h9v4h12v5h29v-4h9v-3h7v-3h12v-4h9v3h9v3h10v3h16v4h35v-4h13v-4h12v-4h9v-4h9v3h7v3h9v4h18v4h20v-5h11v-3h7v-4h9v-4h12v3h8v3h8v3h14v27H0z"
      />
      <path
        fill="var(--hill)"
        d="M0 36h14v-3h8v-3h8v3h5v4h9v3h12v3h14v4h32v-3h17v-4h13v-3h9v4h10v4h49v4h25v-4h13v-3h8v-4h11v3h7v3h14v6h52v-6h12v-3h9v-4h6v-3h8v3h9v4h11v4h24v-3h13v-3h9v-4h12v-3h10v3h8v3h9v-3h10v25H0z"
      />
      <!-- Two-tone facades and scattered lit windows -->
      <g
        v-for="(h, i) in blocks"
        :key="i"
        :transform="'translate(' + i * 8 + ' ' + (60-h) + ')'"
      >
        <rect
          :fill="i % 3 ? 'var(--city)' : 'var(--wall)'"
          width="8"
          :height="h"
        />
        <rect
          x="6"
          width="2"
          :height="h"
          fill="var(--shadow)"
        />
        <path
          fill="var(--trim)"
          d="M0 0h6v1H0z"
        />
        <path
          :fill="i % 4 ? 'var(--glass)' : 'var(--light)'"
          d="M1 2h2v1H1zM5 2h1v1H5zM1 5h1v1H1zM4 5h2v1H4zM1 8h2v1H1z"
        />
      </g>
      <!-- Central Radio & TV Tower -->
      <g fill="var(--shadow)">
        <path d="M105 9h1v12h2v6h5v3h-2v3h-3v13h2v8h-9v-8h2V33h-3v-3h-2v-3h5v-6h2z" />
        <path
          class="cut"
          d="M100 28h11v1h-11zM104 34h1v13h-1z"
        />
        <path
          fill="var(--red)"
          d="M105 9h1v3h-1zM103 22h5v2h-5zM98 27h15v1H98zM100 30h11v1h-11z"
        />
      </g>
      <!-- Hall of Prayer for Good Harvests -->
      <g
        transform="translate(190 18)"
        fill="var(--roof)"
      >
        <path d="M-1 0h2v4h2v2h2v2h4v2h5V9h2v3h-6v4h4v1h4v-1h2v3h-7v4h4v1h5v-1h2v3h-8v9h5v2h4v2h4v3h-58v-3h4v-2h4v-2h5v-9h-8v-3h2v1h5v-1h4v-4h-7v-3h2v1h4v-1h4v-4h-6V9h2v1h5V8h4V6h2V4h2z" />
        <path
          fill="var(--red)"
          d="M-10 12h20v3h-20zM-13 19h26v3h-26zM-16 26h32v9h-32z"
        />
        <path
          fill="var(--tile)"
          d="M-5 6H5v2H-5zM-9 8H9v1H-9zM-14 10h28v1h-28zM-14 16h28v1h-28zM-17 23h34v1h-34z"
        />
        <path
          fill="var(--gold)"
          d="M-1 0h2v4h-2zM-3 3h6v2h-6zM-16 11h32v1h-32zM-20 18h40v1h-40zM-24 25h48v1h-48z"
        />
        <path
          fill="var(--shadow)"
          d="M-10 12h20v1h-20zM-13 19h26v1h-26zM-16 26h32v2h-32z"
        />
        <path
          fill="var(--stone)"
          d="M-21 35h42v2h-42zM-25 37h50v2h-50zM-29 39h58v3h-58z"
        />
        <path
          fill="var(--trim)"
          d="M-21 35h42v1h-42zM-25 37h50v1h-50zM-29 39h58v1h-58z"
        />
        <rect
          v-for="i in 7"
          :key="i"
          fill="var(--light)"
          :x="i * 4 - 17"
          y="29"
          width="2"
          height="5"
        />
      </g>
      <!-- China Zun and the cantilever of CCTV Headquarters -->
      <g fill="var(--shadow)">
        <path d="M278 10h17v7h-1v8h-1v13h1v8h2v14h-19V46h2v-8h1V25h-1v-8h-1z" />
        <path
          fill="var(--city)"
          d="M279 11h10v6h-1v9h-1v12h1v8h1v11h-11V46h2v-8h1V25h-1v-8h-1z"
        />
        <path
          fill="var(--light)"
          d="M278 10h17v1h-17zM290 19h3v1h-3zM289 30h3v1h-3zM290 43h3v1h-3z"
        />
        <path
          class="cut"
          d="M279 12h15v1h-15zM281 16h1v9h-1zM282 25h1v20h-1zM285 16h1v34h-1zM289 16h1v28h-1z"
        />
        <path
          fill-rule="evenodd"
          d="M302 25h16v2h16v8h-2v9h-2v10h-9V39h-6v11h-10V39h-2v-8h-1zM311 31v4h14v-4z"
        />
        <path
          fill="var(--wall)"
          d="M302 25h16v2h16v2h-25v6h5v4h-2v11h-7V39h-2v-8h-1zM321 36h5v15h-5z"
        />
        <path
          fill="var(--light)"
          d="M306 36h4v1h-4zM308 42h3v1h-3zM323 40h3v1h-3zM326 31h5v1h-5z"
        />
        <path
          class="cut"
          d="M304 27h12v1h-12zM306 31h1v9h-1zM308 40h1v8h-1zM329 29h1v7h-1zM327 36h1v9h-1z"
        />
        <path d="M0 56h480v4H0zM380 53V35h3v-4h7v4h3v18zM400 51V24h10v27z" />
        <path
          class="cut"
          d="M0 57h480v1H0zM402 26h2v20h-2zM382 36h9v1h-9z"
        />
      </g>
      <!-- A belt of trees, grassy banks and tiny wildflowers -->
      <g
        v-for="i in 25"
        :key="i"
        :transform="'translate(' + (i * 19 - 14) + ' ' + (46 + i * 17 % 7) + ')'"
      >
        <path
          fill="var(--pine)"
          d="M0 12V6h2V3h2V1h5v2h2v3h2V5h4v2h3v6z"
        />
        <path
          fill="var(--leaf)"
          d="M0 8V6h2V3h2V1h5v2h1v2H7v2H4v1zM12 9V7h2V5h3v2h2v1h-4v1z"
        />
        <path
          fill="var(--grass)"
          d="M4 1h4v1H4zM2 3h3v1H2zM14 5h3v1h-3z"
        />
      </g>
      <path
        fill="var(--leaf)"
        d="M0 56h480v4H0z"
      />
      <path
        fill="var(--grass)"
        d="M0 56h480v1H0zM0 57h64v1H0zM117 57h92v1h-92zM327 57h100v1H327z"
      />
      <path
        v-for="i in 31"
        :key="i"
        :transform="'translate(' + (i * 37 % 480) + ' ' + (56 + i % 3) + ')'"
        fill="var(--light)"
        d="M0 0h2v1H0zM4 -1h1v1H4z"
      />
    </svg>
    <div class="report">
      <span>{{ zh ? '北京' : 'Beijing' }}<template v-if="reading"> · {{ Math.round(reading.temperature) }}°C<template v-if="weather"> · {{ zh ? chineseWeather[weather] : weather }}</template></template></span>
      <a
        v-if="reading"
        href="https://open-meteo.com/"
        target="_blank"
        rel="noopener noreferrer"
      >Open-Meteo</a>
    </div>
  </div>
</template>

<style scoped>
.beijing-sky {
  --sky: linear-gradient(#469beb, #8be2ff 46%, #ffefb6 84%);
  --cloud: #fff8d8;
  --cloud-shade: #cce6ef;
  --ridge: #78bebb;
  --hill: #459c86;
  --city: #699cb6;
  --wall: #de9466;
  --shadow: #344972;
  --trim: #ffe5ac;
  --glass: #bceef3;
  --light: #ffed9a;
  --roof: #174574;
  --tile: #277fa2;
  --gold: #ffbc43;
  --red: #be4436;
  --stone: #c49883;
  --pine: #185852;
  --leaf: #439c4b;
  --grass: #abd956;
  --label: #fff7d8;
  position: relative;
  width: 100%;
  height: 110px;
  overflow: hidden;
  background: var(--sky);
  color: #243551;
  font: 12px/1.4 var(--mono);
}
.night {
  --sky: linear-gradient(#141c53, #354689 48%, #995990 80%, #ffac77);
  --cloud: #6269a4;
  --cloud-shade: #494f8b;
  --ridge: #484a83;
  --hill: #283961;
  --city: #364773;
  --wall: #604e7b;
  --shadow: #141e42;
  --trim: #9881ae;
  --glass: #ffac4b;
  --light: #ffeb99;
  --roof: #162346;
  --tile: #2b6191;
  --gold: #ffc250;
  --red: #9e3850;
  --stone: #564775;
  --pine: #0e273b;
  --leaf: #185155;
  --grass: #3c8480;
  --label: #161e46;
  color: #fff0bf;
}
svg { position: absolute; left: 50%; transform: translateX(-50%); width: max(100%, 680px); height: 100%; }
.cut { fill: var(--glass); }
.fall { fill: #fff; }
.report { position: relative; display: flex; align-items: baseline; justify-content: space-between; padding: 4px 6px; }
.report > * { background: var(--label); padding: 1px 5px; box-shadow: 0 2px #16254b66; }
.report a { color: inherit; font-size: 10px; text-decoration: underline; }
@media (max-width: 560px) {
  .report { font-size: 10px; padding: 2px; }
  svg { bottom: 0; height: 88px; width: 600px; }
}
@media (prefers-reduced-motion: no-preference) {
  .live .clouds { animation: breeze 24s steps(20) infinite alternate; }
  .fall { animation: drop 1.5s steps(12) infinite; }
}
@keyframes breeze { to { transform: translateX(20px); } }
@keyframes drop { to { transform: translateY(12px); } }
</style>
