<script setup>
import { withBase } from 'vitepress'
import { computed, ref } from 'vue'
import { data as blogPosts } from '../data/blogPosts.data.js'
import { data as projects } from './library.data.js'

defineProps({ kind: { type: String, required: true } })

const featured = projects.findIndex(item => item.url.replace(/\.html$/, '').endsWith('/leafy'))
const bookIndex = ref(Math.max(featured, 0))
const chapterIndex = ref(0)
const book = computed(() => projects[bookIndex.value])
const chapter = computed(() => book.value?.chapters[chapterIndex.value])
const chapterUrl = computed(() => withBase(book.value.url) + '#' + encodeURIComponent(chapter.value.id))

function openBook(index) {
  if (index !== bookIndex.value) {
    bookIndex.value = index
    chapterIndex.value = 0
  }
}

const number = n => String(n).padStart(2, '0')
const date = value => (value instanceof Date ? value.toISOString() : String(value || '')).slice(0, 10)
const query = ref('')
const tag = ref('')
const category = ref('')
const posts = blogPosts.filter(post => post.url.startsWith('/zh/blog/'))
  .map(({ url, frontmatter: meta }) => ({
    url,
    title: meta.title,
    date: date(meta.date),
    description: meta.description,
    category: meta.category || '未分类',
    tags: [meta.tags || []].flat()
  }))
const tags = [...new Set(posts.flatMap(post => post.tags))]
const categories = [...new Set(posts.map(post => post.category))]
const results = computed(() => {
  const keyword = query.value.trim().toLowerCase()
  return posts.filter(post => (!category.value || category.value === post.category)
    && (!tag.value || post.tags.includes(tag.value))
    && [post.title, post.description, post.category, post.date, ...post.tags]
      .join(' ').toLowerCase().includes(keyword))
})

function reset() {
  query.value = tag.value = category.value = ''
}
</script>

<template>
  <section
    v-if="kind === 'projects'"
    class="library case"
  >
    <header class="heading">
      <h2>项目书柜</h2>
      <i
        class="stamp"
        aria-hidden="true"
      >藏</i>
      <span>藏书 {{ projects.length }} 册　点选书册翻阅</span>
    </header>
    <nav
      class="volumes"
      aria-label="选择项目"
    >
      <button
        v-for="(item, i) in projects"
        :key="item.url"
        class="volume"
        :title="item.title"
        :class="{ long: item.title.length > 10 }"
        :aria-pressed="i === bookIndex"
        @click="openBook(i)"
      >
        <span>{{ item.title }}</span>
        <small aria-hidden="true">{{ '一二三四五六七八九十'[i] || number(i + 1) }}</small>
        <i
          class="thread"
          aria-hidden="true"
        />
        <svg
          class="orchid"
          viewBox="0 0 100 100"
          aria-hidden="true"
        >
          <path d="M4 99Q39 92 58 51Q41 95 4 99M8 99Q49 80 46 21Q54 71 8 99M9 99Q39 91 40 56Q42 95 9 99M11 99Q28 90 20 57Q31 87 11 99M15 99Q43 92 67 95Q37 88 15 99M17 99Q57 94 79 67Q59 88 17 99" />
          <path d="M28 94Q55 82 66 44Q55 83 28 96M66 44Q62 28 68 23Q68 39 66 44M66 44Q70 33 81 36Q77 40 66 44M66 44Q69 53 73 51Q77 47 66 44M66 44Q58 33 56 41Q57 46 66 44" />
        </svg>
      </button>
    </nav>
    <div
      v-if="book"
      class="spread"
    >
      <article
        :key="book.url"
        class="cover"
      >
        <div class="plate">
          <a
            v-if="book.image"
            :href="withBase(book.url)"
            class="photo"
          >
            <img
              :src="withBase(book.image)"
              :alt="book.title + ' 项目预览'"
            >
          </a>
          <span
            v-else
            class="seal"
            aria-hidden="true"
          >{{ book.title[0] }}</span>
          <div>
            <time>{{ date(book.date).replaceAll('-', '.') }}</time>
            <h3>{{ book.title }}</h3>
          </div>
        </div>
        <p>{{ book.description }}</p>
        <a
          class="read"
          :href="withBase(book.url)"
        >从头阅读 <span aria-hidden="true">→</span></a>
      </article>
      <div
        v-if="chapter"
        class="pages"
      >
        <label class="directory">章节目录
          <select
            v-model="chapterIndex"
            aria-label="选择章节"
          >
            <option
              v-for="(entry, i) in book.chapters"
              :key="entry.id"
              :value="i"
            >
              {{ number(i + 1) }} · {{ entry.title }}
            </option>
          </select>
        </label>
        <a
          :key="chapterUrl"
          :href="chapterUrl"
          class="excerpt"
          aria-live="polite"
        >
          <img
            v-if="chapter.image"
            :src="withBase(chapter.image)"
            :alt="chapter.title"
          >
          <h3>{{ chapter.title }}</h3>
          <p v-if="chapter.excerpt">{{ chapter.excerpt }}</p>
          <strong>阅读本章 ↗</strong>
        </a>
        <nav
          class="pager"
          aria-label="翻页"
        >
          <button
            :disabled="chapterIndex === 0"
            @click="chapterIndex--"
          >
            ‹ 上一章
          </button>
          <span>{{ number(chapterIndex + 1) }} / {{ number(book.chapters.length) }}</span>
          <button
            :disabled="chapterIndex === book.chapters.length - 1"
            @click="chapterIndex++"
          >
            下一章 ›
          </button>
        </nav>
      </div>
    </div>
  </section>

  <section
    v-else
    class="library journal"
  >
    <div class="paper">
      <header class="heading">
        <h2>文章手札</h2>
        <i
          class="stamp"
          aria-hidden="true"
        >记</i>
        <span aria-live="polite">{{ results.length }} / {{ posts.length }} 篇</span>
      </header>
      <div class="filters">
        <label class="search">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="2.5"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="10"
              cy="10"
              r="7"
            />
            <path d="M15 15l6 6" />
          </svg>
          <input
            v-model="query"
            type="search"
            placeholder="搜索标题、摘要、标签…"
            aria-label="搜索手札"
          >
        </label>
        <select
          v-model="category"
          aria-label="按分类筛选"
        >
          <option value="">
            全部分类
          </option>
          <option
            v-for="item in categories"
            :key="item"
            :value="item"
          >
            {{ item }}
          </option>
        </select>
        <select
          v-model="tag"
          aria-label="按标签筛选"
        >
          <option value="">
            全部标签
          </option>
          <option
            v-for="item in tags"
            :key="item"
            :value="item"
          >
            {{ item }}
          </option>
        </select>
      </div>
      <div
        v-if="query || category || tag"
        class="clear"
      >
        <button @click="reset">
          清除筛选 ×
        </button>
      </div>
      <article
        v-for="post in results"
        :key="post.url"
        class="entry"
      >
        <time :datetime="post.date">{{ post.date.slice(0, 4) }}<b>{{ post.date.slice(5).replace('-', '.') }}</b></time>
        <div>
          <a :href="withBase(post.url)">
            <h3>{{ post.title }} <span aria-hidden="true">↗</span></h3>
            <p v-if="post.description">{{ post.description }}</p>
          </a>
          <div class="tags">
            <strong>{{ post.category }}</strong>
            <button
              v-for="item in post.tags"
              :key="item"
              :aria-pressed="item === tag"
              @click="tag = tag === item ? '' : item"
            >
              #{{ item }}
            </button>
          </div>
        </div>
      </article>
      <p
        v-if="!results.length"
        class="blank"
      >
        没找到这一篇，换个词试试？
      </p>
    </div>
  </section>
</template>

<style scoped>
.library {
  --paper: var(--xuan, #f4ecd9);
  --wood: var(--walnut, #50382b);
  --green: var(--pine, #36564b);
  --red: var(--seal, #994633);
  --ink: var(--carbon, #292c26);
  --brush: var(--kai, KaiTi, serif);
  --rule: #725d3e61;
  --fibre: repeating-linear-gradient(5deg, #94704c06 0 1px, transparent 1px 5px),
    repeating-linear-gradient(88deg, #94704c06 0 1px, transparent 1px 3px);
  color-scheme: light;
  color: var(--ink);
  font: 16px/1.65 var(--song, SimSun, serif);
  border-radius: 3px;
  box-shadow: 0 14px 36px #160c0947, 0 2px 6px #160c094d;
  animation: unfold .32s ease-out;
}
.library :is(h2,h3,p) { margin: 0; }
.library :is(button,input,select) {
  padding: 0; border: 0; border-radius: 0; font: inherit; color: inherit; background: none; min-width: 0;
}
.library :is(button,select) { cursor: pointer; }
.library a { display: block; color: inherit !important; text-decoration: none; }
.library :focus-visible { outline: 2px solid var(--red); outline-offset: 3px; }
.heading, .plate, .pager, .directory, .search, .tags { display: flex; align-items: center; gap: 12px; }
.heading { padding: 0 32px 12px 0; flex-wrap: wrap; row-gap: 0; }
.heading h2 { font: 500 clamp(26px, 3.6vw, 33px)/1.4 var(--brush); letter-spacing: .13em; }
.stamp {
  font: 19px/1 var(--brush); color: var(--red); margin-left: -10px; padding: 1px;
  border: 2px solid currentColor; border-radius: 2px 3px 1px 3px; transform: rotate(-5deg);
}
.heading span { font: 16px/1.6 var(--brush); color: var(--wood); }
.library h3 { font: 600 21px/1.45 var(--song, SimSun, serif); overflow-wrap: anywhere; }
.library p { line-height: 1.8; margin-top: 6px; overflow-wrap: anywhere; }
.case {
  padding: clamp(12px, 2.7vw, 26px);
  background: var(--fibre), linear-gradient(110deg, #fffcf363, transparent 48%, #806b4312), var(--paper);
  outline: 1px solid var(--rule); outline-offset: -6px;
}
.volumes {
  display: flex; justify-content: safe center; align-items: center; gap: clamp(4px, 1.5vw, 17px);
  overflow: auto hidden; padding: 23px 10px 24px;
  background: repeating-linear-gradient(178deg, transparent 0 7px, #ad895d19 8px, transparent 9px 13px),
    linear-gradient(#38281f55, transparent 15%, #ae875512 90%, #301e1355), var(--wood);
  border: 1px solid #39281d; box-shadow: inset 0 2px 5px #1a130a75, 0 1px #b59c76, 0 3px var(--wood);
}
.volumes .volume {
  --cloth: #364954;
  flex: 1 0 36px; max-width: 117px; height: 159px; position: relative;
  color: var(--ink);
  background: repeating-linear-gradient(90deg, #e1d7b90b 0 1px, transparent 1px 3px),
    repeating-linear-gradient(0deg, #121b1612 0 1px, transparent 1px 3px), var(--cloth);
  border: 1px solid #131f2070; border-radius: 1px 2px 2px 0;
  box-shadow: inset 0 1px 1px #fff3, inset -2px 0 1px #0003, 0 1px #dfcfac, 0 2px #a38d72,
    0 4px #d5c9ad, 0 5px var(--cloth), 0 7px 8px #170f0b8c;
  transition: transform .24s, filter .24s;
}
.volume:nth-child(3n+2) { --cloth: #37524c; }
.volume:nth-child(3n) { --cloth: #565750; }
.volume span {
  position: absolute; top: 10px; left: 12%; padding: 5px 3px;
  writing-mode: vertical-rl; white-space: nowrap; max-height: 132px; text-overflow: ellipsis; overflow: hidden;
  background: #e9dec1; box-shadow: 0 1px 2px #161f2144; outline: 1px solid #988c6c; outline-offset: -3px;
  font: 600 16px/1.35 Georgia, serif; text-align: start; text-indent: 4px;
}
.volume.long span { font-size: 13px; padding-inline: 8px; max-height: 137px; }
.volume small {
  position: absolute; right: 24%; top: 14px; color: #e5dac0;
  border: 1px solid #e5dac066; font: 15px/1.2 var(--brush); padding: 1px;
}
.orchid { position: absolute; bottom: 1px; right: 10%; width: 66%; fill: #f3ead161; pointer-events: none; }
.thread {
  position: absolute; top: 0; bottom: 0; right: 0; width: 12%;
  border-left: 1px solid #deceab; box-shadow: -1px 0 #161b1499;
  background: radial-gradient(circle at 0 50%, #211915 1.5px, transparent 2px) 0 0 / 100% 25%,
    linear-gradient(transparent 46%, #eddebf 47% 50%, #29201977 51% 53%, transparent 54%) 0 0 / 100% 25%;
}
.thread::before, .thread::after {
  content: ''; position: absolute; width: 100%; height: 6px; right: 0; background: #824a3c;
}
.thread::before { top: 0; }
.thread::after { bottom: 0; }
.volumes .volume:hover { transform: translateY(-4px); filter: brightness(1.09); }
.volumes .volume[aria-pressed=true] { transform: translateY(-7px); outline: 1px solid #ede1bd; outline-offset: 3px; }
.volumes .volume:focus-visible { outline: 2px dashed #fff9dd; outline-offset: 6px; }
.volume[aria-pressed=true]::after {
  content: ''; position: absolute; width: 15%; height: 24px; bottom: -27px; right: 25%;
  background: #a74c38; border-inline: 1px solid #773022; clip-path: polygon(0 0,100% 0,100% 100%,50% 80%,0 100%);
}

.spread {
  margin: 21px 0 7px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
  background: var(--fibre), #faf3e2; border: 1px solid #af9e7b;
  box-shadow: 0 2px #e3d6b7, 0 3px #ab9a79, 0 5px #f4e8cc, 0 6px #c9b894, 0 8px #374c48, 0 9px 5px #2b190f36;
}
.cover, .pages {
  min-width: 0; padding: clamp(18px, 3.5vw, 32px); display: flex; flex-direction: column; gap: 14px;
  outline: 1px solid var(--rule); outline-offset: -10px;
}
.cover { background: linear-gradient(90deg, transparent 90%, #ac916632 98%, #79563052); }
.pages { background: linear-gradient(90deg, #6e512836, transparent 10%); border-left: 1px solid #988262; }
.plate img, .seal {
  display: block; width: 70px; height: 70px; object-fit: contain; border-radius: 2px; padding: 3px;
  border: 1px solid var(--rule); background: #fffaf0;
}
.seal {
  flex: none; text-align: center; font: 38px/54px Georgia, serif; transform: rotate(-3deg);
  color: var(--red); border: 4px double currentColor; background: none;
}
.plate > div { min-width: 0; }
.plate h3 { font: 500 clamp(22px, 3vw, 29px)/1.2 Georgia, serif; }
.library time { color: var(--wood); font: 14px/1.5 Georgia, serif; letter-spacing: .06em; }
.cover .read {
  margin-top: auto; align-self: start; border: 1px solid var(--green); padding: 5px 16px;
  letter-spacing: .12em; color: var(--paper) !important; background: var(--green);
}
.cover .read:hover { background: var(--wood); border-color: var(--wood); }
.library select, .search {
  padding: 4px 8px; border-bottom: 1px solid var(--rule); background: #b19d7221; min-height: 38px; min-width: 0;
}
.library select { appearance: auto; }
.directory { color: var(--red); white-space: nowrap; }
.directory select { flex: 1; color: var(--ink); font-size: 15px; }
.excerpt { flex: 1; transform-origin: left; animation: flip .34s ease-out; }
.excerpt img { float: right; margin: 0 0 6px 10px; width: 64px; max-height: 146px; object-fit: contain; }
.excerpt strong { color: var(--green); font-size: 15px; display: inline-block; margin-top: 10px; }
.excerpt:hover strong, .entry a:hover h3 { color: var(--red); text-decoration: underline; text-underline-offset: .22em; }
.pager { justify-content: space-between; border-top: 1px solid var(--rule); color: var(--wood); gap: 4px; }
.pager button, .clear button { padding: 8px 2px; color: var(--green); }
.pager button:disabled { opacity: .48; cursor: default; }
.pager button:enabled:hover, .clear button:hover { text-decoration: underline; }

.journal {
  --gutter: clamp(85px, 12vw, 121px);
  --ruling: #a9533929;
  padding: clamp(12px, 2.8vw, 27px);
  background: var(--fibre), linear-gradient(108deg, #ffffff43, transparent 56%, #78633c0c), var(--paper);
  border: 1px solid #c1ae8d; box-shadow: 0 2px #d5c6a9, 0 4px #efe4c8, 0 7px #354a45, 0 10px 24px #12090059;
}
.paper {
  border: 3px double #99463388;
  background: linear-gradient(90deg, transparent var(--gutter), var(--ruling) var(--gutter) calc(var(--gutter) + 1px), transparent 0);
}
.paper .heading {
  padding: 10px 42px 10px 20px; border-bottom: 1px solid #99463375; background: var(--paper);
}
.paper .heading span { margin-left: auto; }
.filters {
  display: grid; grid-template-columns: 1fr 115px 135px; gap: 10px; padding: 14px 20px;
  background: var(--paper); border-bottom: 1px solid #99463375;
}
.search { color: var(--wood); gap: 7px; }
.search input { flex: 1; color: var(--ink); }
.search input::placeholder { color: #695b47; }
.clear { text-align: right; background: var(--paper); padding-right: 20px; }
.entry {
  display: grid; grid-template-columns: var(--gutter) minmax(0, 1fr); gap: 22px;
  padding: 15px 20px 15px 0; border-top: 1px solid var(--ruling);
}
.entry time { color: var(--red); text-align: center; padding-top: 4px; }
.entry b { display: block; font-size: 21px; line-height: 1.15; font-weight: 400; }
.entry p {
  font: 17px/1.65 var(--brush); color: #544c3f;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
  background: linear-gradient(transparent calc(100% - 1px), #9946331c 0) 0 0 / 100% 1.65em;
}
.entry h3 span { color: var(--green); font-weight: 400; }
.tags { font-size: 14px; gap: 3px 7px; flex-wrap: wrap; margin-top: 6px; }
.tags strong { color: var(--red); border: 1px solid #99463373; font-weight: 400; padding: 0 4px; }
.tags button { color: var(--green); padding: 3px 6px; }
.tags button:hover { text-decoration: underline; }
.tags button[aria-pressed=true] { color: var(--paper); background: var(--green); }
.blank { text-align: center; padding: 48px 0; }

@keyframes unfold { from { opacity: 0; transform: translateY(10px); } }
@keyframes flip { from { opacity: .1; transform: perspective(700px) rotateY(-22deg); } }
@media (max-width: 710px) {
  .spread { grid-template-columns: minmax(0, 1fr); }
  .cover, .pages { background: none; gap: 10px; outline-offset: -6px; }
  .pages { border: none; border-top: 1px solid var(--rule); }
  .plate img, .seal { width: 54px; height: 54px; font-size: 30px; line-height: 40px; }
  .filters { grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 12px; }
  .search { grid-column: 1 / -1; }
  .entry { grid-template-columns: minmax(0, 1fr); gap: 6px; padding: 12px; }
  .entry time { text-align: left; }
  .entry b { display: inline; font-size: inherit; }
  .entry b::before { content: '.'; }
  .entry h3 { font-size: 19px; }
  .paper { background: none; }
  .paper .heading { padding-left: 12px; }
  .paper .heading span { margin-left: 0; }
  .volume span { left: 8%; font-size: 14px; }
  .volume small { right: 24%; top: auto; bottom: 3px; font-size: 12px; }
  .volume.long span { max-height: 125px; font-size: 13px; padding-inline: 5px; }
  .orchid { display: none; }
  .volumes { gap: 7px; padding-inline: 7px; }
}
@media (max-width: 420px) {
  .pager, .directory { font-size: 14px; }
  .heading { padding-right: 36px; }
  .heading span { font-size: 14px; }
  .volumes { gap: 5px; }
  .volumes .volume { flex-basis: 33px; }
  .volumes .volume[aria-pressed=true] { outline-offset: 1px; }
  .volume span { padding-block: 2px; left: 6%; }
  .volume small { right: auto; left: 16%; }
}
@media (prefers-reduced-motion: reduce) {
  .library, .excerpt { animation: none; }
  .volumes .volume { transition: none; }
}
</style>
