<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useData } from 'vitepress'
import { data as projects } from '../data/projects.data.js'
import LifeTimeline from './LifeTimeline.vue'
import BeijingSky from './BeijingSky.vue'

const current = ref(0)
const project = computed(() => projects[current.value])
const pad = (n: number) => String(n).padStart(2, '0')
const { page } = useData()
const zh = computed(() => page.value.relativePath.startsWith('zh/'))
function select(index: number) {
  current.value = (index + projects.length) % projects.length
  try { sessionStorage.setItem('project-index', project.value.slug) } catch { /* Storage is optional. */ }
}
onMounted(() => {
  try {
    const saved = sessionStorage.getItem('project-index')
    current.value = Math.max(0, projects.findIndex(p => p.slug === saved))
  } catch { /* Start with MyLeafy in private mode. */ }
})
let touch: Touch | undefined
function swipe(event: TouchEvent) {
  if (!touch) return
  const dx = event.changedTouches[0].clientX - touch.clientX
  const dy = event.changedTouches[0].clientY - touch.clientY
  if (Math.abs(dx) > Math.max(44, Math.abs(dy) * 1.5)) select(current.value + (dx < 0 ? 1 : -1))
  touch = undefined
}
</script>

<template>
  <div class="pixel-wrap home-index">
    <BeijingSky />
    <header class="welcome">
      <img
        src="/pixels/huo.png"
        width="120"
        height="120"
        :alt="zh ? '霍玮放的像素头像' : 'Pixel portrait of Huo Weifang'"
      >
      <div>
        <h1>{{ zh ? '你好，我是霍玮放。' : 'Hi, I’m Weifang.' }}</h1>
        <p v-if="zh">
          脑子里偶尔冒出个想法，我就想动手试试。下面这些，是我从草稿纸上搬到屏幕里的小作品。
        </p>
        <p v-else>
          Sometimes I get curious enough about an idea to build it. Here are a few that made it off the page.
        </p>
      </div>
    </header>
    <section
      v-if="project"
      id="projects"
      class="console"
      tabindex="0"
      :aria-label="zh ? '项目图鉴，按左右键浏览' : 'Project index. Use left and right arrows to browse.'"
      @keydown.left.prevent="select(current - 1)"
      @keydown.right.prevent="select(current + 1)"
    >
      <div class="strip">
        <h2>{{ zh ? '项目图鉴' : 'Project index' }}</h2><i /><span>{{ pad(current + 1) }} / {{ pad(projects.length) }}</span>
      </div>
      <div
        class="display"
        @touchstart.passive="touch = $event.touches[0]"
        @touchend.passive="swipe"
        @touchcancel="touch = undefined"
      >
        <div
          :key="project.slug"
          class="art"
        >
          <img
            :src="project.image"
            alt=""
            width="304"
            height="180"
          >
        </div>
        <div
          class="description"
          aria-live="polite"
          aria-atomic="true"
        >
          <h3>{{ project.title }}</h3>
          <p>{{ zh ? project.zhDescription : project.description }}</p>
          <a :href="zh ? '/zh/projects/' + project.slug : project.url">{{ zh ? '查看项目' : 'View project' }} →</a>
        </div>
      </div>
      <div class="controls">
        <button
          class="step"
          :aria-label="zh ? '上个项目' : 'Previous project'"
          @click="select(current - 1)"
        >
          ◀
        </button>
        <div class="slots">
          <button
            v-for="(item, i) in projects"
            :key="item.slug"
            :aria-label="item.title"
            :aria-pressed="current === i"
            :title="item.title"
            @click="select(i)"
          >
            {{ pad(i + 1) }}
          </button>
        </div>
        <button
          class="step"
          :aria-label="zh ? '下个项目' : 'Next project'"
          @click="select(current + 1)"
        >
          ▶
        </button>
      </div>
    </section>
    <LifeTimeline :zh="zh" />
    <footer>
      <a href="mailto:huoweifang@foxmail.com">huoweifang@foxmail.com</a>
      <a href="https://github.com/IsaacHuo">GitHub ↗</a>
      <a href="https://www.xiaohongshu.com/user/profile/6767de890000000018017ac0">{{ zh ? '小红书' : 'Xiaohongshu' }} ↗</a>
    </footer>
  </div>
</template>

<style scoped>
.home-index { color:var(--ink);padding-block:16px 48px; }
.welcome,.strip,.controls,.slots,footer { display:flex;align-items:center; }
.welcome { gap:clamp(18px,4vw,46px);padding:32px 3% 38px; }
img { image-rendering:pixelated;flex:none; }

h1,h3 { font-weight:750;letter-spacing:0;line-height:1.1; }
h1 { font-size:clamp(30px,4.4vw,48px); }
p { font-size:18px;line-height:1.6;max-width:56ch;margin-top:12px; }
.console { border:2px solid; padding:15px 20px 18px;box-shadow:5px 5px var(--ink);scroll-margin-top:84px; }
.strip,.controls,footer { font:600 14px/1.4 var(--mono); }
.strip { gap:16px;text-transform:uppercase;letter-spacing:.09em; }
.strip i { flex:1;height:10px;background:repeating-linear-gradient(0deg,currentColor 0 1px, transparent 1px 3px); }
.display { display:grid;grid-template-columns:43% 1fr;align-items:center;gap:4%;padding:24px 3% 26px;min-height:252px; }
.art { display:grid;place-items:center;animation:scan .24s steps(10); }
@keyframes scan { from {clip-path:inset(0 0 95%)} to {clip-path:inset(0)} }
@media(prefers-reduced-motion:reduce){.art{animation:none}}
h3 { font-size:clamp(28px,3.8vw,42px); }
.description a { display:inline-block;font:700 15px var(--mono);border-bottom:2px solid;margin-top:20px;padding-bottom:3px; }
.controls { border-top:1px solid;padding-top:14px;justify-content:space-between; }
.slots { gap:6px; }
button { min-height:38px;min-width:42px;border:1px solid transparent; }
button:hover,button:focus-visible { border-color:currentColor; }
button[aria-pressed=true] { background:var(--ink);color:var(--paper); }
button[aria-pressed=true]::before { content:'✦';margin-right:3px; }
.step { border:2px solid;box-shadow:2px 2px;width:60px; }
.step:active { transform:translate(2px,2px);box-shadow:none; }
footer { border-top:2px solid;gap:20px;flex-wrap:wrap;padding-top:20px; }
footer a:first-child { margin-right:auto; }
a:hover { text-decoration:underline;text-underline-offset:4px; }
@media(max-width:680px){
  .welcome { padding:22px 0 26px;display:grid;grid-template-columns:72px 1fr;gap:12px; }
  .welcome div { display:contents; }
  h1 { font-size:clamp(24px,7vw,32px); }
  h3 { overflow-wrap:anywhere; }
  .welcome p { grid-column:1/-1;margin:0; }
  p { font-size:16px;line-height:1.45; }
  .console { padding:12px 10px;box-shadow:3px 3px; }
  .display { grid-template-columns:1fr;gap:10px;padding:14px 6px 18px; }
  .art img { width:210px; }
  .description { min-height:174px; }
  .description a { margin-top:12px; }
  .strip,.controls,footer { font-size:12px; }
  .strip { gap:10px; }
  .slots { gap:0;flex:1;justify-content:center; }
  button,.step { min-width:0;width:32px; }
  button[aria-pressed=true]::before { display:none; }
}
h1,h3 { color:var(--leaf);font-weight:normal; }
.welcome img { background:#fff5ce; border:3px solid #743e26;box-shadow:inset 0 0 0 4px #f3bf69,3px 3px #bd7942; }
.console { background:var(--panel);border:3px solid var(--wood);padding:0;box-shadow:0 4px var(--wood),inset 0 0 0 4px #dfa357; }
.strip { background:#f7bb60;color:#502919;border-bottom:3px solid var(--wood);padding:10px 16px;font-size:18px; }
.strip i { color:#c68039; }
.display { padding-inline:5%; }
.controls { padding:12px 4%;background:var(--trim);border-top:2px solid var(--wood); }
.step, .slots button { background:#ffe29a;color:#522b1d;box-shadow:0 3px #8e4824,inset 0 2px #fff4c4;border:2px solid #743e26;font-size:16px; }
.slots button[aria-pressed=true],button:hover { color:white;background:#38654b;box-shadow:0 3px #29412e,inset 0 2px #87b66c; }
.description a,footer a { color:var(--leaf);font-size:16px; }
footer { margin-top:40px; }
@media(max-width:680px){.slots{gap:4px}.controls{padding:12px 8px}.strip{font-size:16px}.display{padding:10px 16px 16px}.description{min-height:160px}.welcome img{width:72px}h1{font-size:clamp(21px,6vw,32px)}}
</style>
