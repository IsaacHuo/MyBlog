<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { data as projects } from '../data/projects.data.js'

const props = defineProps<{ zh: boolean }>()
const t = (cn: string, en: string) => props.zh ? cn : en
const chapters = computed(() => [
  { name: t('北林 · 主修', 'BJFU · Major'), start: '2023-09', info: t('北京林业大学 · 电气工程及其自动化', 'Beijing Forestry University · Electrical Engineering and Automation') },
  { name: t('北林 · 辅修', 'BJFU · Minor'), start: '2024-09', info: t('北京林业大学 · 计算机科学与技术', 'Beijing Forestry University · Computer Science and Technology') },
  { name: t('大众中国', 'Volkswagen'), start: '2025-12', end: '2026-05', info: t('大众汽车集团（中国）· 系统集成实习生', 'Volkswagen Group China · System Integration Intern') },
  { name: t('爱立信', 'Ericsson'), start: '2026-07', info: t('爱立信 · Board Power Tools 实习生', 'Ericsson · Board Power Tools Intern') }
])
const month = (s: string) => Number(s.slice(0, 4)) * 12 + Number(s.slice(5, 7)) - 1
const base = month('2023-01')
const today = ref('2026-12')
onMounted(() => { today.value = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 7) })
const year = computed(() => Math.max(2026, Number(today.value.slice(0, 4))))
const axis = computed(() => (year.value - 2022) * 12)
const offset = (stamp: string) => (month(stamp) - base) * 100 / axis.value + '%'
const selected = ref(3)
const milestones = [...projects].sort((a, b) => a.start.localeCompare(b.start))
const pick = ref(milestones.findIndex(p => p.slug === 'leafy'))
const item = computed(() => milestones[pick.value])
const position = (s: string) => (Date.parse(s) - Date.UTC(2026, 0, 1)) / (Date.UTC(2026, 8, 1) - Date.UTC(2026, 0, 1)) * 100 + '%'
const span = (c: {start:string;end?:string}) => c.start.replace('-', '.') + ' – ' + (c.end?.replace('-', '.') || t('至今', 'present'))
</script>

<template>
  <section
    id="timeline"
    class="history"
    aria-labelledby="timeline-title"
  >
    <header>
      <h2 id="timeline-title">
        {{ t('时间轴', 'Timeline') }}
      </h2>
      <a :href="zh ? '/zh/blog/' : '/en/blog/'">{{ t('文章', 'Writing') }} ↗</a>
    </header>
    <div class="chart">
      <div class="years">
        <span
          v-for="i in year - 2022"
          :key="i"
        >{{ 2022 + i }}</span>
      </div>
      <button
        v-for="(c,i) in chapters"
        :key="c.start"
        class="row"
        :aria-label="c.info + ' ' + span(c)"
        :aria-pressed="selected===i"
        @click="selected=i"
        @focus="selected=i"
        @pointerenter="selected=i"
      >
        <span>{{ c.name }}</span>
        <span
          class="track"
          :style="{backgroundSize: 1200 / axis + '% 100%'}"
        >
          <i :style="{left:offset(c.start),right:100 - (month(c.end || today) + 1 - base) * 100 / axis + '%'}" />
        </span>
      </button>
      <div
        class="lens"
        aria-live="polite"
      >
        <strong>{{ chapters[selected].info }}</strong>
        <span>{{ span(chapters[selected]) }}</span>
      </div>
    </div>
    <div class="starts">
      <h3>{{ t('项目起点', 'Project starts') }} · 2026</h3>
      <div class="ruler">
        <div class="months">
          <span
            v-for="i in 8"
            :key="i"
          >{{ zh ? i+'月' : ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug'][i-1] }}</span>
        </div>
        <button
          v-for="(p,i) in milestones"
          :key="p.slug"
          :style="{left:position(p.start)}"
          :class="{low: i%2 === 0}"
          :aria-pressed="pick===i"
          :aria-label="p.title+' '+p.start"
          @click="pick=i"
          @focus="pick=i"
          @pointerenter="pick=i"
        >
          <img
            :src="p.image"
            alt=""
            width="76"
            height="45"
          >
        </button>
      </div>
      <div
        class="lens"
        aria-live="polite"
      >
        <a :href="zh ? '/zh/projects/'+item.slug : item.url">{{ item.title }} ↗</a>
        <span>{{ item.slug==='leafy' ? t('项目开始','Started') : t('首次提交','First commit') }} · {{ item.start }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.history {margin-top:46px;scroll-margin-top:66px;--label:132px;font:16px/1.4 var(--mono);}
header,.lens,.years,.months,.row {display:flex;align-items:center;justify-content:space-between}
header {margin-bottom:14px}
h2 {font-size:28px;color:var(--leaf)}
h3 {font-size:18px}
a {text-decoration:underline;text-underline-offset:4px;color:var(--leaf)}
.chart,.starts {padding:20px 22px 16px;border:2px solid var(--wood);background:var(--panel);box-shadow:0 3px var(--wood)}
.starts {margin-top:14px}
.years {margin-left:var(--label);font-size:14px}
.years span,.months span {flex:1;text-align:center; border-left:1px solid var(--wood)}
.row {width:100%;text-align:left;height:40px;--bar:#7dbf62}
.row:nth-of-type(2){--bar:#5ebed0}
.row:nth-of-type(3){--bar:#ed8e60}
.row:nth-of-type(4){--bar:#f3c34f}
.row>span:first-child {width:var(--label);flex:none}
.track {position:relative;flex:1;height:100%;background-image:linear-gradient(to right,var(--trim) 1px,transparent 1px);border-right:1px solid var(--trim)}
.track i {position:absolute;top:12px;height:16px;border:2px solid #603921;background:repeating-linear-gradient(135deg,transparent 0 5px,#ffffff35 5px 8px),var(--bar);box-shadow:inset 0 2px #ffffff6b;animation:grow .38s steps(16);transform-origin:left}
@keyframes grow {from{transform:scaleX(0)}}
@media(prefers-reduced-motion:reduce){.track i{animation:none}}
.row[aria-pressed=true] i {outline:2px solid var(--ink);outline-offset:2px}
.row[aria-pressed=true] span:first-child {color:var(--leaf);text-decoration:underline;text-underline-offset:4px}
.lens {margin-top:14px;padding:12px 0 0;border-top:2px dotted var(--wood);flex-wrap:wrap;gap:6px 16px}
.lens strong {font-weight:normal}
.lens span {font-size:15px}
.ruler {height:162px;position:relative;margin:0 24px}
.months {position:absolute;inset:0 0 auto;top:50%;transform:translateY(-50%);background:var(--trim);border:2px solid var(--wood);font-size:14px;height:28px}
.months span:first-child {border:0}
.ruler button {position:absolute;transform:translateX(-50%);top:5px;border:2px solid var(--wood);background:#ffecc2;box-shadow:0 2px var(--wood);width:80px}
.ruler button.low {top:auto;bottom:5px}
.ruler button::after {content:'';position:absolute;width:4px;height:15px;background:var(--wood);top:100%;left:calc(50% - 2px)}
.ruler button.low::after {top:auto;bottom:100%}
.ruler button[aria-pressed=true] {background:#ffcf5f;outline:2px solid var(--leaf);outline-offset:3px}
.ruler img {image-rendering:pixelated;width:100%}
@media(max-width:680px){
.history{--label:100px;font-size:14px}.chart,.starts{padding:12px}.years,.months{font-size:12px}.lens{display:grid;min-height:76px}.lens span{font-size:14px}.ruler{margin:0 10px;height:142px}.ruler button{width:clamp(34px,10vw,62px);height:42px}.ruler button::after{height:13px}.row>span:first-child{font-size:14px}.months span{letter-spacing:-1px}
}
</style>
