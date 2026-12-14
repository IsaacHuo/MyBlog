<script setup>
import { computed, defineAsyncComponent, nextTick, onBeforeUnmount, onMounted, reactive, ref, shallowRef, watch } from 'vue'
import CabinIcon from './CabinIcon.vue'
import { hearth, settings } from './room.js'
import { createScene } from './scene.js'
import { calendar, weatherNames } from './environment.js'
import { useAudio } from './studioAudio.js'
import './home.css'

const Library = defineAsyncComponent(() => import('./Library.vue'))
const Mementos = defineAsyncComponent(() => import('./Mementos.vue'))
const Studio = defineAsyncComponent(() => import('./Studio.vue'))
const audio = useAudio()
const { muted } = audio
const quick = { projects:'项目', journal:'文章', photos:'经历', life:'片段', mail:'联系' }
const destinations = [...hearth.spots.map(s => s.id).filter(k => !['lamp','window'].includes(k)), 'menu']
const timber = ref(false)
const setting = computed(() => timber.value ? settings.timber : settings.study)
const names = computed(() => setting.value.labels)
const room = shallowRef(hearth)
const canvas = ref(), dialog = ref(), pet = ref(), closeButton = ref()
const panel = ref(''), pending = ref(''), zoom = ref(null), notice = ref(''), hints = ref(false)
const env = ref(null), found = ref([])
const prefs = reactive({ reduced:false, low:false, weather:-1 })
const options = reactive({ env, get hero() { return setting.value.hero }, get reduced() { return prefs.reduced }, get low() { return prefs.low } })
const seasonName = {春:'春日',夏:'夏日',秋:'秋日',冬:'冬日'}
const stamp = computed(() => env.value && `${env.value.festival || seasonName[env.value.season]} · ${env.value.month}月${env.value.day}日`)
const overview = ref(false), dragging = ref(false)
const pan = reactive({ x:0, y:0 })
let grip, suppressClick = false
const magnification = computed(() => overview.value ? 1 : room.value.width < room.value.height ? 1.1 : 1.08)
const camera = computed(() => {
  const scale = magnification.value
  let x = pan.x, y = pan.y
  const focus = zoom.value && !prefs.reduced
  if (focus) {
    const [left,top,w,h] = zoom.value.rect
    x += (0.5-(left+w/2)/room.value.width)*9
    y += (0.5-(top+h/2)/room.value.height)*9
  }
  return { transform:`translate(${x}%,${y}%) scale(${scale+(focus ? .09 : 0)})` }
})
function center() {
  pan.x = pan.y = 0; grip = null; dragging.value = false
}
function beginPan(e) {
  suppressClick = false
  if (overview.value || !e.isPrimary || e.button !== 0) return
  grip = { id:e.pointerId, x:e.clientX, y:e.clientY, left:pan.x, top:pan.y }
}
function movePan(e) {
  if (grip?.id !== e.pointerId) return
  const dx = e.clientX-grip.x, dy = e.clientY-grip.y
  if (!dragging.value && Math.hypot(dx,dy) < 7) return
  dragging.value = true; suppressClick = true
  const el = e.currentTarget
  el.setPointerCapture(e.pointerId)
  const edge = (magnification.value-1)*50
  const limit = n => Math.max(-edge,Math.min(edge,n))
  pan.x = limit(grip.left+dx*100/el.clientWidth)
  pan.y = limit(grip.top+dy*100/el.clientHeight)
}
function endPan(e) {
  if (grip?.id === e.pointerId) { grip = null; dragging.value = false }
}
function skipDrag(e) {
  if (suppressClick && e.detail) e.stopPropagation()
  suppressClick = false
}
let scene, clock, messageTimer, portrait, systemMotion
const positions = new Map()
function stored(key,fallback) {
  try { return JSON.parse(localStorage.getItem('hearth.'+key)) ?? fallback } catch { return fallback }
}
function remember(key,value) {
  try { localStorage.setItem('hearth.'+key,JSON.stringify(value)) } catch { /* private mode */ }
}
function syncClock() {
  const now = calendar()
  if (prefs.weather !== -1) now.weather = prefs.weather
  env.value = now
  if (prefs.reduced) scene?.refresh()
}
function styleSpot({rect:[x,y,w,h]}) {
  const {width,height} = room.value
  return {left:x*100/width+'%',top:y*100/height+'%',width:w*100/width+'%',height:h*100/height+'%'}
}
function announce(text) {
  clearTimeout(messageTimer)
  notice.value = text
  messageTimer = setTimeout(() => { notice.value = '' },2800)
}
function discover(id) {
  if (found.value.includes(id)) return false
  found.value.push(id); remember('found',found.value); return true
}
function petCat() {
  scene?.stroke(); audio.chime()
  announce(discover('cat') ? '发现了头像里的虎斑猫！它最喜欢枕着苹果睡觉。' : '呼噜呼噜……')
}
function stop() {
  pending.value = ''; scene?.cancel(); zoom.value = null
}
function arrive(id) {
  pending.value = ''; audio.chime()
  if (id === 'lamp') {
    discover('lamp'); announce(timber.value ? '炉边便签：代码可以明天再写，先把茶喝完。' : '竹灯下有一张字条：且将新火试新茶。')
  } else if (id === 'window') {
    prefs.weather = (env.value.weather+1)%3
    announce('窗外 · '+weatherNames[prefs.weather]+'　再次点击切换天气')
  } else { open(id); return }
  zoom.value = null
}
function visit(item) {
  if (pending.value === item.id) { scene?.finish(); return }
  pending.value = item.id; notice.value = ''
  if (!scene?.go(item)) arrive(item.id)
}
function walk(e) {
  const rect = canvas.value.getBoundingClientRect()
  const x = (e.clientX-rect.left)*room.value.width/rect.width
  const y = (e.clientY-rect.top)*room.value.height/rect.height
  if (scene?.go({x,y})) pending.value = ''
}
function applyHash() {
  const id = location.hash.slice(1)
  const next = destinations.includes(id) ? id : ''
  if (!next) {
    dialog.value?.close(); panel.value = ''; stop(); scene?.pause(false); return
  }
  if (next === 'chest') discover('chest')
  if (next === 'welcome') discover('welcome')
  scene?.pause(true); panel.value = next
  nextTick(() => {
    if (!panel.value || !dialog.value) return
    if (!dialog.value.open) dialog.value.showModal()
    dialog.value.scrollTop = 0
    closeButton.value?.focus({preventScroll:true})
  })
}
function open(id) {
  if (pending.value) stop()
  const replace = Boolean(panel.value)
  const state = {...history.state,cabinEntry:replace ? history.state?.cabinEntry : true}
  history[replace ? 'replaceState' : 'pushState'](state,'','#'+id)
  applyHash()
}
function close() {
  if (history.state?.cabinEntry) history.back()
  else { history.replaceState(history.state,'',location.pathname+location.search); applyHash() }
}
function keys(event) {
  if (panel.value || event.altKey || event.ctrlKey || event.metaKey) return
  if (event.key === 'Escape') { stop(); hints.value = false }
  if (event.key === ' ' && pending.value && !event.target.closest('button,a')) { event.preventDefault(); scene.finish() }
}
function switchRoom() {
  stop()
  timber.value = !timber.value
  remember('room',timber.value ? 'timber' : 'study')
  resize()
  audio.chime()
  announce('已进入'+setting.value.title)
}
function resize() {
  const old = room.value, next = portrait.matches ? setting.value.tall : setting.value.wide
  if (scene && next === old) { scene.refresh(); return }
  if (scene) { positions.set(old,scene.position()); scene.dispose() }
  center()
  room.value = next; zoom.value = null
  scene = createScene(canvas.value,next,options,{
    zoom(item) { zoom.value = item }, arrive,
    pet(x,y) {
      if (!pet.value) return
      pet.value.style.left = x*100/next.width+'%'
      pet.value.style.top = (y-34)*100/next.height+'%'
    }
  },positions.get(next))
  if (panel.value) scene.pause(true)
  const goal = next.spots.find(s => s.id === pending.value)
  if (goal) scene.go(goal)
}
function motion() { prefs.reduced = systemMotion.matches }
onMounted(() => {
  systemMotion = matchMedia('(prefers-reduced-motion: reduce)')
  portrait = matchMedia('(max-aspect-ratio: 999/1000)')
  timber.value = stored('room','study') === 'timber'
  const saved = stored('options',{})
  prefs.reduced = systemMotion.matches || saved.reduced === true
  prefs.low = Boolean(saved.low)
  if ([-1,0,1,2].includes(saved.weather)) prefs.weather = saved.weather
  const seen = stored('found',[])
  if (Array.isArray(seen)) found.value = ['cat','lamp','chest','welcome'].filter(id => seen.includes(id))
  syncClock(); resize(); applyHash()
  document.documentElement.lang = 'zh-CN'
  clock = setInterval(syncClock,15000)
  window.addEventListener('resize',resize)
  systemMotion.addEventListener('change',motion)
  window.addEventListener('hashchange',applyHash)
  window.addEventListener('keydown',keys)
})
watch(prefs,() => { remember('options',prefs); syncClock(); scene?.refresh() })
onBeforeUnmount(() => {
  scene?.dispose(); clearInterval(clock); clearTimeout(messageTimer); audio.dispose()
  window.removeEventListener('resize',resize)
  systemMotion?.removeEventListener('change',motion)
  window.removeEventListener('hashchange',applyHash)
  window.removeEventListener('keydown',keys)
})
</script>

<template>
  <main
    class="pixel-home"
    :class="{still:prefs.reduced, hints, timber}"
    :style="env ? {'--backdrop':`url(${room.image})`} : {}"
    lang="zh-CN"
  >
    <div
      class="home-room"
      :class="{ dragging }"
      :style="camera"
      @pointerdown="beginPan"
      @pointermove="movePan"
      @pointerup="endPan"
      @pointercancel="endPan"
      @click.capture="skipDrag"
      @dragstart.prevent
    >
      <picture v-if="env">
        <source
          media="(max-aspect-ratio: 999/1000)"
          :srcset="setting.tall.image"
        >
        <img
          :src="setting.wide.image"
          fetchpriority="high"
          :alt="setting.title+'。点击家具探索，也可以用底部的快捷导航直接阅读。'"
        >
      </picture>
      <canvas
        ref="canvas"
        aria-hidden="true"
        @click="walk"
      />
      <button
        v-for="(item,i) in room.spots"
        :key="item.id"
        class="hotspot"
        :class="{chosen:pending===item.id}"
        :style="styleSpot(item)"
        :aria-label="item.label"
        :data-item="item.id"
        @click="visit(item)"
      >
        <i
          v-if="!['lamp','window'].includes(item.id)"
          :style="{'--delay':-i*0.73+'s'}"
        />
        <span>{{ item.label }}</span>
      </button>
      <button
        ref="pet"
        class="home-cat"
        :aria-label="names.cat"
        @click="petCat"
      />
    </div>
    <button
      class="hud home-view"
      :aria-label="overview ? '切换近景' : '查看全景'"
      @click="overview = !overview; center()"
    >
      {{ overview ? '近景' : '全景' }}
    </button>
    <header class="home-head">
      <h1>
        <button
          class="hud home-sign"
          @click="open('welcome')"
        >
          <span
            class="home-seal"
            aria-hidden="true"
          >霍</span>霍玮放的{{ timber ? '小屋' : '书房' }}
        </button>
      </h1>
      <div class="home-controls">
        <div
          v-if="env"
          class="hud almanac"
          :title="env.period+' · '+weatherNames[env.weather]"
        >
          <CabinIcon :name="env.period==='夜晚'?'moon':'sun'" /><span>{{ stamp }}</span><time>{{ env.time }}</time>
        </div>
        <button
          class="hud home-switch"
          :aria-label="timber ? '切换到中式书房' : '切换到暖木小屋'"
          :title="timber ? '切换到中式书房' : '切换到暖木小屋'"
          @click="switchRoom"
        >
          <span aria-hidden="true">⇄</span>{{ timber ? '书房' : '木屋' }}
        </button>
        <button
          class="hud"
          :aria-label="muted?'开启声音':'静音'"
          :title="muted?'开启声音':'静音'"
          @click="audio.toggleMute"
        >
          <CabinIcon :name="muted?'mute':'sound'" />
        </button>
        <button
          class="hud"
          :aria-label="names.menu+'与设置'"
          :title="names.menu+'与设置'"
          @click="open('menu')"
        >
          <CabinIcon name="menu" />
        </button>
      </div>
    </header>
    <div
      class="home-feedback"
      role="status"
    >
      <button
        v-if="pending"
        @click="scene.finish()"
      >
        前往{{ names[pending] }}　跳过 »
      </button>
      <span v-else-if="notice">{{ notice }}</span>
    </div>
    <nav
      class="home-dock hud"
      aria-label="快速导航"
    >
      <button
        v-for="(label,id) in quick"
        :key="id"
        @click="open(id)"
      >
        <CabinIcon :name="id" />{{ label }}
      </button>
    </nav>
    <dialog
      ref="dialog"
      class="home-dialog"
      :aria-label="names[panel]"
      @cancel.prevent="close"
      @click.self="close"
    >
      <div
        v-if="panel"
        :key="panel"
        class="home-sheet"
      >
        <div class="home-latch">
          <button
            ref="closeButton"
            class="hud"
            :aria-label="timber ? '返回小屋' : '返回书房'"
            @click="close"
          >
            ×
          </button>
        </div>
        <Library
          v-if="['projects','journal'].includes(panel)"
          :kind="panel"
        />
        <Studio
          v-else-if="['computer','radio'].includes(panel)"
          :kind="panel"
        />
        <section
          v-else-if="panel==='menu'"
          class="home-guide"
        >
          <h2>{{ names.menu }}</h2><p>点家具，跟着我走；再点一次可以跳过。点地板自由走动。</p>
          <div class="guide-grid">
            <button
              v-for="id in destinations.filter(k=>k!=='menu')"
              :key="id"
              @click="open(id)"
            >
              {{ names[id] }}
            </button><a
              href="/my-cv/resume_cn.pdf"
              target="_blank"
              rel="noopener"
            >简历 ↗</a>
          </div>
          <div class="guide-options">
            <label><input
              v-model="hints"
              type="checkbox"
            > 家具名称</label><label><input
              v-model="prefs.reduced"
              type="checkbox"
            > 减少动态</label><label><input
              v-model="prefs.low"
              type="checkbox"
            > 省电模式</label>
            <label>天气 <select v-model="prefs.weather"><option :value="-1">随时间变化</option><option
              v-for="(value,i) in weatherNames"
              :key="value"
              :value="i"
            >{{ value }}</option></select></label>
          </div>
          <footer>
            已发现 {{ found.length }} / 4 处小秘密
          </footer>
        </section>
        <section
          v-else-if="panel==='welcome'"
          class="home-guide letter"
        >
          <img
            src="/avatar.jpg"
            alt="枕着苹果的虎斑猫"
          ><h2>坐下喝杯茶吧。</h2><p>我是霍玮放。写代码，做产品，观察技术。</p>
          <p>我在北京林业大学做了 MyLeafy，起初只想让课表好用些。{{ timber ? '书架上放着它的故事。翻翻桌上的日记，或是去沙发旁坐坐。' : '书柜里放着它的故事。窗下的手札记技术，茶器柜里藏着一些日常。' }}</p>
          <p>如果听到呼噜声，记得摸摸{{ timber ? '地毯' : '竹席' }}上的猫。</p><button @click="open('photos')">
            个人经历
          </button>　<a href="/zh/projects/leafy">MyLeafy</a>　<button @click="open('mail')">
            给我写信 →
          </button>
        </section>
        <Mementos
          v-else
          :kind="panel"
        />
      </div>
    </dialog>
    <noscript><a href="/zh/projects/">项目</a> · <a href="/zh/blog/">文章</a> · <a href="/zh/fragments/">片段</a></noscript>
  </main>
</template>
