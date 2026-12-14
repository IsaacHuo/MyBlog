<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { data as posts } from '../data/blogPosts.data.js'
import { useAudio } from './studioAudio.js'

const github = 'https://github.com/IsaacHuo'
const email = 'huoweifang@foxmail.com'
const apps = {
  home: { title: 'GitHub', color: '#ede3c8' },
  repos: { title: '项目仓库', color: '#c8ae89', links: [
    ['MyBlog', '本站源代码', `${github}/MyBlog`],
    ['MyLeafy', '校园课表', `${github}/MyLeafy`],
    ['Familiar', '个人 AI 工作台', `${github}/Familiar`],
    ['MapToPoster', '地图海报', `${github}/maptoposter`],
    ['Poemery', '离线诗词', `${github}/poem`]
  ] },
  lab: { title: '技术实验室', color: '#b2c8b7', links: [
    ...(import.meta.env.HAS_CAMPUS ? [['像素北林', '校园地图', '/pixel-bfu/']] : []),
    ['Agent Firewall', 'Agent 安全', 'https://github.com/huoweifang2/agent-firewall'],
    ['MyLeafy Docs', '开发文档', `${github}/MyLeafy/tree/main/docs`]
  ] },
  blog: { title: '开发日志', color: '#e6d9bb', links: posts
    .filter(post => post.url.startsWith('/zh/blog/'))
    .map(({url, frontmatter}) => [frontmatter.title, frontmatter.category || '阅读', url]) },
  shell: { title: '终端', color: '#b4c1b8' }
}
const opened = ref(['home'])
const active = ref('home')
const app = computed(() => apps[active.value])
const expanded = ref(false)
const command = ref('')
const prompt = ref(null)
const transcript = ref([])
const replies = {
  help: 'help · about · projects · contact · clear',
  about: '霍玮放 / IsaacHuo，写代码，做产品，观察技术。',
  projects: apps.repos.links.map(link => link[0]).join(' / '),
  contact: email
}
const clock = ref('')
let timer
function updateTime() {
  clock.value = new Date().toTimeString().slice(0, 5)
}
function syncClock() {
  clearInterval(timer)
  if (!document.hidden) {
    updateTime()
    timer = setInterval(updateTime, 15000)
  }
}
onMounted(() => {
  syncClock()
  document.addEventListener('visibilitychange', syncClock)
})
onUnmounted(() => {
  clearInterval(timer)
  document.removeEventListener('visibilitychange', syncClock)
})

function launch(id) {
  if (!opened.value.includes(id)) opened.value.push(id)
  active.value = id
  useAudio().chime()
  if (id === 'shell') nextTick(() => prompt.value.focus())
}
function close() {
  opened.value = opened.value.filter(id => id !== active.value)
  active.value = opened.value.at(-1) || ''
  expanded.value = false
}
function run() {
  const text = command.value.trim().toLowerCase()
  command.value = ''
  if (!text) return
  if (text === 'clear') {
    transcript.value = []
    return
  }
  const result = Object.hasOwn(replies, text) ? replies[text] : '未知指令，请试试 help。'
  transcript.value = [...transcript.value.slice(-14), { text, result }]
  nextTick(() => prompt.value.scrollIntoView({ block: 'nearest' }))
}
</script>

<template>
  <div class="crt">
    <header><i /> 书房电脑 <small>松窗 · 桌面</small></header>
    <div class="screen">
      <div class="desktop">
        <svg
          class="scenery"
          viewBox="0 0 600 340"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <circle
            cx="514"
            cy="69"
            r="26"
            fill="#c58367"
            opacity=".77"
          />
          <path
            fill="#a8b3a5"
            opacity=".43"
            d="M0 125Q44 75 84 100T168 87Q193 67 220 86T267 95Q289 69 307 74L351 101Q371 115 412 93T465 102Q520 128 600 93V228H0Z"
          />
          <path
            fill="#77938c"
            opacity=".57"
            d="M0 120L71 85Q101 56 119 74T157 110Q179 130 224 118T301 143Q337 155 387 129T452 132Q480 146 515 128L564 108L600 123V228H0Z"
          />
          <path
            fill="#476963"
            opacity=".69"
            d="M600 78Q579 83 557 116T506 150Q490 149 479 161T439 182L300 208H600Z M0 91Q19 81 53 131T102 161Q133 155 164 178T270 207H0Z"
          />
          <path
            fill="#eee9d9"
            opacity=".7"
            d="M0 177Q122 188 235 167Q392 151 547 150L351 171Q236 184 366 184L600 184V243H0Z"
          />
          <path
            fill="#67817a"
            d="M0 191Q104 154 172 202L291 225H0Z M600 126L539 176Q512 191 497 190T456 202L377 219H600Z"
          />
          <path
            fill="#2c524a"
            d="M600 143Q573 157 564 175T535 202L493 218Q483 223 457 227H600Z"
          />
          <path
            fill="#e2e3d6"
            d="M0 227H600V340H0Z"
          />
          <g
            fill="none"
            stroke="#587970"
            stroke-width=".8"
            opacity=".64"
          >
            <path d="M0 232L96 236M153 239l124-2M453 232l85 1M251 250h58M377 241l119 2M323 274h76M437 254h29M137 280h80M364 311l156-6M451 295h38M232 291h87" />
            <path
              stroke="#293c34"
              stroke-width="1.6"
              d="M389 56q7-1 10 5q0-7 9-10M410 67q6-1 8 4q2-6 7-7M434 43q4 1 5 4q4-6 8-5"
            />
          </g>
          <g fill="#374841">
            <path d="M416 262q18 5 52-1l-9 6h-35zM428 262q4-17 17-11l7 11zM453 261l3-12 5 11z" />
            <circle
              cx="456"
              cy="248"
              r="2"
            />
            <path
              stroke="#374841"
              d="M455 253l19 15"
            />
            <path d="M600 250Q575 252 549 284L504 293L479 307L383 322L297 340H600Z M0 240L104 262L169 298L298 340H0Z" />
          </g>
          <g fill="#294139">
            <path d="M589 288l-9-53-33-36 32 28-4-48 8 44 26-21-26 29 13 57zM551 298l5-35-16-18 17 13 6-30-2 37-6 33z" />
            <path d="M522 201q13-9 21-7q13-10 26 1l14 5-28 4zM548 181q9-8 19-8q17-14 28 1l5 8-27-1zM571 205q6-8 17-7q17-16 29 4zM525 244q2-11 13-6q10-11 19 6zM543 229q11-10 17-7q9-7 21 3z" />
          </g>
        </svg>
        <nav
          v-if="!expanded || !active"
          aria-label="桌面应用"
        >
          <button
            v-for="(item,id) in apps"
            :key="id"
            :aria-pressed="id === active"
            @click="launch(id)"
          >
            <svg
              viewBox="0 0 20 18"
              width="38"
              height="34"
              :fill="item.color"
              stroke="#34433c"
              stroke-width="1"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <g v-if="id === 'home'">
                <path d="M3 15V3h14v12h-6v2H9v-2z" />
                <path
                  fill="#34433c"
                  d="M6 6V4l3 2h3l2-2v6l-2 2H8l-2-2z"
                />
              </g>
              <path
                v-else-if="id === 'repos'"
                d="M1 15V3h7l2 2h8v10zM1 15l2-7h16l-2 7z"
              />
              <path
                v-else-if="id === 'lab'"
                d="M6 2h8-2v5l5 7v2H3v-2l5-7V2zM6 11h8"
              />
              <path
                v-else-if="id === 'blog'"
                d="M4 1h9l3 3v13H4zM7 6h6M7 9h6M7 12h4"
              />
              <g v-else>
                <path
                  fill="#29453d"
                  d="M1 2h18v14H1z"
                />
                <path
                  fill="none"
                  stroke="#b2c8b7"
                  d="M5 6l3 3-3 3M10 12h5"
                />
              </g>
            </svg>
            {{ item.title }}
          </button>
        </nav>
        <section
          v-if="app"
          :key="active"
          :class="{ expanded }"
          :aria-label="app.title"
        >
          <div class="bar">
            <strong>{{ app.title }}</strong>
            <button
              aria-label="最小化"
              @click="active = ''"
            >
              _
            </button>
            <button
              :aria-label="expanded ? '还原窗口' : '最大化'"
              @click="expanded = !expanded"
            >
              {{ expanded ? '❐' : '□' }}
            </button>
            <button
              aria-label="关闭窗口"
              @click="close"
            >
              ×
            </button>
          </div>
          <div
            v-if="active === 'home'"
            class="profile"
          >
            <img
              src="/avatar.jpg"
              alt="霍玮放"
              width="84"
              height="84"
            >
            <strong>霍玮放</strong>
            <code>@IsaacHuo</code>
            <span>写代码，做产品，观察技术。</span>
            <a
              :href="github"
              target="_blank"
              rel="noopener noreferrer"
            >访问 GitHub ↗</a>
          </div>
          <div
            v-else-if="active === 'shell'"
            class="shell"
          >
            松窗终端 · 输入 help 查看命令
            <div role="log">
              <div
                v-for="(entry,i) in transcript"
                :key="i"
              >
                <b>~ $ {{ entry.text }}</b><br>{{ entry.result }}
              </div>
            </div>
            <form @submit.prevent="run">
              <label>~ $ <input
                ref="prompt"
                v-model="command"
                aria-label="终端命令"
                autocomplete="off"
                maxlength="80"
                spellcheck="false"
              ></label>
              <button>执行</button>
            </form>
          </div>
          <div
            v-else
            class="list"
          >
            <a
              v-for="[title, tag, url] in app.links"
              :key="url"
              :href="url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong>{{ title }}</strong><small>{{ tag }}</small> ↗
            </a>
          </div>
        </section>
      </div>
      <footer>
        <button @click="active ? active = '' : launch(opened.at(-1) || 'home')">
          {{ active ? '桌面' : '返回' }}
        </button>
        <div>
          <button
            v-for="id in opened"
            :key="id"
            :aria-pressed="active === id"
            @click="id === active ? active = '' : launch(id)"
          >
            {{ apps[id].title }}
          </button>
        </div>
        <time>{{ clock }}</time>
      </footer>
    </div>
  </div>
</template>

<style scoped src="./studioDesk.css"></style>
