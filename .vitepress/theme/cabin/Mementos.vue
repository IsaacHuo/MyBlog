<script setup lang="ts">
import { withBase } from 'vitepress'
import { computed, ref } from 'vue'
import { data as posts } from '../data/blogPosts.data.js'
import { data as books } from './library.data.js'
import { data as fragments } from './mementos.data.js'
import { history, keepsakes } from './mementos'
import Art from './mementosArt.vue'

defineProps<{ kind: 'photos' | 'board' | 'life' | 'mail' | 'globe' | 'chest' }>()
const hasCampus = import.meta.env.HAS_CAMPUS
const headings = { photos: '行迹长卷', board: '案头便笺', life: '茶器柜', mail: '信笺', globe: '山川舆图', chest: '百宝匣' }
type Note = { id: string; title: string; date: string; text: string; type: string; status?: string; link?: string; linkText?: string }
const notes: Note[] = fragments
type Project = { url: string; title: string; date: string; image?: string }
const latest = (books as Project[]).filter(book => book.date)
  .sort((a, b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 2)
const album = notes
const current = notes.find(n => n.status === '进行中')
const museum = notes.find(n => n.id === 'museum-note')
const articles = posts.filter((p: { url: string }) => p.url.startsWith('/zh/blog/')).slice(0, 3)
const date = (value: string) => String(value).slice(0, 10).replaceAll('-', '.')
const photo = (file: string) => withBase(`/blog-images/cariad-internship/${file}.webp`)
const selected = ref(2)
const page = ref(Math.max(0, album.findIndex(n => n.id === 'campus-sunset')))
// 茶器用于跳到对应一类札记；翻页始终遍历完整时间序列。
const vessels = [
  { label: '日常', art: 'pot', types: ['照片', '旅行与生活', '最近在看'] },
  { label: '随想', art: 'gaiwan', types: ['简短想法'] },
  { label: '研习', art: 'caddy', types: [] },
]
const vesselFor = (note: Note) => vessels.find(v => v.types.includes(note.type)) ?? vessels[2]
const shelves = vessels.map(vessel => ({ vessel, index: album.findIndex(note => vesselFor(note) === vessel) }))
  .filter(entry => entry.index >= 0)
const activeVessel = computed(() => album[page.value] && vesselFor(album[page.value]))
const slot = ref(0)
const email = 'huoweifang@foxmail.com'
const message = ref('')
const copyStatus = ref('复制地址')
async function copy() {
  try {
    await navigator.clipboard.writeText(email)
    copyStatus.value = '已复制'
  } catch {
    copyStatus.value = '请手动复制地址'
  }
}
</script>

<template>
  <section
    class="relic"
    :class="kind"
  >
    <h2>{{ headings[kind] }}<span v-if="kind === 'photos'">个人经历</span></h2>
    <template v-if="kind === 'photos'">
      <div
        class="rail"
        role="group"
        aria-label="按时间选阅经历"
      >
        <Art art="panorama" />
        <button
          v-for="(item, i) in history"
          :key="item.label"
          type="button"
          :aria-pressed="selected === i"
          @click="selected = i"
        >
          <span>{{ item.label }}</span><small>{{ item.date.slice(0, 7) }}</small>
        </button>
      </div>
      <div aria-live="polite">
        <article
          :key="selected"
          class="inscription"
        >
          <figure>
            <template v-if="history[selected].photo">
              <img
                :src="photo(history[selected].photo!)"
                :alt="history[selected].alt"
              >
              <img
                class="inset"
                :src="photo('08-office-christmas')"
                alt="办公室的圣诞树和甜点"
              >
            </template>
            <img
              v-else-if="history[selected].art === 'leaf'"
              :src="withBase('/project-images/leafy.png')"
              alt="MyLeafy"
            >
            <Art
              v-else
              :art="history[selected].art"
            />
          </figure>
          <div>
            <small>{{ history[selected].date }}</small>
            <h3>{{ history[selected].title }}</h3>
            <p>{{ history[selected].story }}</p>
            <a
              v-if="history[selected].url"
              :href="withBase(history[selected].url!)"
            >阅读项目介绍 →</a>
          </div>
        </article>
      </div>
      <div class="row">
        <a
          v-for="lang in ['cn', 'en']"
          :key="lang"
          class="key"
          :href="withBase(`/my-cv/resume_${lang}.pdf`)"
          target="_blank"
          rel="noopener"
        >{{ lang === 'cn' ? '中文简历' : '英文简历' }} ↗</a>
      </div>
    </template>
    <div
      v-else-if="kind === 'board'"
      class="pins"
    >
      <article
        v-if="current"
        class="paper"
      >
        <small>{{ current.status }} · {{ date(current.date) }}</small>
        <h3>{{ current.title }}</h3><p>{{ current.text }}</p>
        <a :href="withBase('/zh/fragments/')">翻阅近况 →</a>
      </article>
      <article class="paper">
        <h3>最新文章</h3>
        <a
          v-for="post in articles"
          :key="post.url"
          :href="withBase(post.url)"
        ><small>{{ date(post.frontmatter.date) }}</small>{{ post.frontmatter.title }} →</a>
      </article>
      <article class="paper">
        <h3>开发日志</h3>
        <a
          v-for="project in latest"
          :key="project.url"
          :href="withBase(project.url)"
        >
          <img
            v-if="project.image"
            :src="withBase(project.image)"
            alt=""
            loading="lazy"
          >
          <small>{{ date(project.date) }}</small>{{ project.title }} →
        </a>
      </article>
    </div>
    <template v-else-if="kind === 'life'">
      <div
        class="shelf"
        role="group"
        aria-label="按茶器选阅生活片段"
      >
        <button
          v-for="{ vessel, index } in shelves"
          :key="vessel.art"
          type="button"
          :aria-pressed="activeVessel === vessel"
          @click="page = index"
        >
          <Art :art="vessel.art" /><span>{{ vessel.label }}</span>
        </button>
      </div>
      <article
        v-if="album[page]"
        :key="page"
        class="paper spread"
        aria-live="polite"
      >
        <Art
          v-if="['campus-sunset', 'museum-note'].includes(album[page].id)"
          :art="album[page].id === 'campus-sunset' ? 'sunset' : 'museum'"
        />
        <img
          v-else
          :src="withBase(`/zhibi/doodles/${album[page].id === 'recently' ? '09-book-picnic' : '03-tea-break'}.webp`)"
          alt=""
        >
        <div>
          <small>{{ date(album[page].date) }} · {{ album[page].type }}</small>
          <h3>{{ album[page].title }}</h3><p>{{ album[page].text }}</p>
          <a
            v-if="album[page].link"
            :href="album[page].link"
            target="_blank"
            rel="noopener"
          >{{ album[page].linkText }} ↗ · </a>
          <a :href="withBase('/zh/fragments/')">全部片段 →</a>
        </div>
      </article>
      <div
        v-if="album.length"
        class="row"
      >
        <button
          type="button"
          class="key"
          @click="page = (page + album.length - 1) % album.length"
        >
          ← 上页
        </button>
        {{ page + 1 }} / {{ album.length }}
        <button
          type="button"
          class="key"
          @click="page = (page + 1) % album.length"
        >
          下页 →
        </button>
      </div>
    </template>
    <article
      v-else-if="kind === 'mail'"
      class="paper letter"
    >
      <Art art="branch" />
      <h3>寄给霍玮放</h3>
      <a :href="`mailto:${email}`">{{ email }}</a>
      <button
        type="button"
        aria-live="polite"
        @click="copy"
      >
        {{ copyStatus }}
      </button>
      <textarea
        v-model="message"
        aria-label="留言内容"
        placeholder="见字如面……"
        rows="4"
        maxlength="800"
      />
      <a
        class="key"
        :href="`mailto:${email}?subject=来自书房的信&body=${encodeURIComponent(message)}`"
      >打开邮件应用发送 ↗</a>
      <div class="row">
        <a
          href="https://github.com/IsaacHuo"
          target="_blank"
          rel="noopener noreferrer"
        >GitHub ↗</a>
        <a
          href="https://www.xiaohongshu.com/user/profile/6767de890000000018017ac0"
          target="_blank"
          rel="noopener noreferrer"
        >小红书 ↗</a>
      </div>
    </article>
    <div
      v-else-if="kind === 'globe'"
      class="journey"
    >
      <div class="landscape">
        <Art art="globe" />
      </div>
      <article class="paper">
        <small>校园地图 · 北京林业大学</small>
        <h3>像素北林</h3>
        <a
          v-if="hasCampus"
          class="key"
          :href="withBase('/pixel-bfu/')"
          target="_blank"
          rel="noopener"
        >进入校园地图 ↗</a>
        <p v-else>
          校园地图正在整理中。
        </p>
        <template v-if="museum">
          <hr><small>旅行札记 · {{ date(museum.date) }}</small>
          <h3>{{ museum.title }}</h3><p>{{ museum.text }}</p>
        </template>
      </article>
    </div>
    <template v-else>
      <div
        class="tray"
        role="group"
        aria-label="选取匣中物件"
      >
        <button
          v-for="(item, i) in keepsakes"
          :key="item.art"
          type="button"
          :aria-pressed="slot === i"
          @click="slot = i"
        >
          <Art :art="item.art" /><span>{{ i === 2 && slot !== i ? '夹层 · ？' : item.category }}</span>
        </button>
      </div>
      <article
        :key="slot"
        class="paper story"
        aria-live="polite"
      >
        <h3>{{ keepsakes[slot].title }}</h3><p>{{ keepsakes[slot].text }}</p>
        <a
          :href="withBase(keepsakes[slot].link)"
          :target="slot === 0 ? '_blank' : undefined"
          rel="noopener"
        >{{ keepsakes[slot].action }} →</a>
      </article>
    </template>
  </section>
</template>

<style scoped src="./mementos.css"></style>
