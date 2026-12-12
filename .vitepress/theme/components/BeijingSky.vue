<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'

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
const clouds = [[28, 25], [120, 17], [222, 25], [330, 8], [418, 21], [70, 32], [196, 14], [366, 25]]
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
      fill="currentColor"
    >
      <g v-if="night">
        <path d="M254 5h4v2h-2v6h2v2h5v2h-2v2h-8v-2h-2v-2h-2V9h2V7h3z" />
        <rect
          v-for="i in 35"
          :key="i"
          :x="(i * 83) % 480"
          :y="3 + i * i % 29"
          width="1"
          height="1"
        />
      </g>
      <path
        v-else
        d="M253 6h6v2h2v2h2v6h-2v2h-2v2h-6v-2h-2v-2h-2v-6h2V8h2zM255 1h2v3h-2zM255 22h2v3h-2zM244 12h3v2h-3zM265 12h3v2h-3z"
      />
      <g class="clouds">
        <g
          v-for="([x,y], i) in clouds.slice(0, cloudCount)"
          :key="i"
          :transform="'translate(' + x + ' ' + y + ')'"
        >
          <path
            class="cut"
            stroke="currentColor"
            d="M0 7V5h4V3h5V0h8v2h3v2h6v3z"
          />
          <path d="M5 9h12v1H5zM19 9h3v1h-3z" />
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
      <!-- Distant skyline with punched windows. -->
      <g
        v-for="(h, i) in blocks"
        :key="i"
        :transform="'translate(' + i * 8 + ' ' + (60-h) + ')'"
      >
        <rect
          width="8"
          :height="h"
        />
        <path
          class="cut"
          d="M1 2h2v1H1zM5 2h1v1H5zM1 5h1v1H1zM4 5h2v1H4zM1 8h2v1H1z"
        />
      </g>
      <!-- Central Radio & TV Tower -->
      <path d="M105 9h1v12h2v6h5v3h-2v3h-3v13h2v8h-9v-8h2V33h-3v-3h-2v-3h5v-6h2z" />
      <path
        class="cut"
        d="M100 28h11v1h-11zM104 34h1v13h-1z"
      />
      <!-- Hall of Prayer for Good Harvests -->
      <g transform="translate(190 18)">
        <path d="M-1 0h2v4h2v2h2v2h4v2h5V9h2v3h-6v4h4v1h4v-1h2v3h-7v4h4v1h5v-1h2v3h-8v9h5v2h4v2h4v3h-58v-3h4v-2h4v-2h5v-9h-8v-3h2v1h5v-1h4v-4h-7v-3h2v1h4v-1h4v-4h-6V9h2v1h5V8h4V6h2V4h2z" />
        <path
          class="cut"
          d="M-9 12H9v1H-9zM-12 19h24v1h-24zM-18 26h36v1h-36zM-21 35h42v1h-42zM-25 38h50v1h-50z"
        />
        <rect
          v-for="i in 7"
          :key="i"
          class="cut"
          :x="i * 4 - 17"
          y="29"
          width="2"
          height="5"
        />
      </g>
      <!-- China Zun and the cantilever of CCTV Headquarters -->
      <path d="M278 10h17v7h-1v8h-1v13h1v8h2v14h-19V46h2v-8h1V25h-1v-8h-1z" />
      <path
        class="cut"
        d="M279 12h15v1h-15zM281 16h1v9h-1zM282 25h1v20h-1zM285 16h1v34h-1zM289 16h1v28h-1z"
      />
      <path
        fill-rule="evenodd"
        d="M302 25h16v2h16v8h-2v9h-2v10h-9V39h-6v11h-10V39h-2v-8h-1zM311 31v4h14v-4z"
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
    </svg>
    <div class="report">
      <span>Beijing<template v-if="reading"> · {{ Math.round(reading.temperature) }}°C<template v-if="weather"> · {{ weather }}</template></template></span>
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
  --sky: var(--paper);
  --city: var(--ink);
  position: relative;
  width: 100%;
  height: 110px;
  overflow: hidden;
  background: var(--sky);
  color: var(--city);
  font: 12px/1.4 var(--mono);
}
.night { --sky: var(--ink); --city: var(--paper); }
svg { position: absolute; left: 50%; transform: translateX(-50%); width: max(100%, 680px); height: 100%; }
.cut { fill: var(--sky); }
.report { position: relative; display: flex; align-items: baseline; justify-content: space-between; padding: 4px 6px; }
.report > * { background: var(--sky); padding: 0 3px; }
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
