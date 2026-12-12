<template>
  <section class="pixel-wrap pixel-index">
    <header>
      <h1>{{ isZh ? '文章' : 'Writing' }}</h1>
      <span>{{ posts.length }} {{ isZh ? '篇文章' : posts.length === 1 ? 'post' : 'posts' }}</span>
    </header>
    <ul>
      <li
        v-for="post in posts"
        :key="post.url"
      >
        <time :datetime="post.date">{{ post.date }}</time>
        <h2><a :href="withBase(post.url)">{{ post.title }}</a></h2>
        <span class="index-meta"><ViewCounter
          :id="post.id"
          readonly
        /> {{ isZh ? '次浏览' : 'views' }}</span>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as blogPosts } from '../data/blogPosts.data.js'

type Post = { url: string; frontmatter: { title: string; date?: string } }
const { page } = useData()
const isZh = computed(() => page.value.relativePath.startsWith('zh/'))
const posts = computed(() => blogPosts
  .filter(({ url }: Post) => url.startsWith(isZh.value ? '/zh/' : '/en/'))
  .map(({ url, frontmatter }: Post) => ({
    url,
    id: url.replace(/^\/(?:zh|en)\//, 'en/').replace(/(?:\.html|\.md|\/)$/, ''),
    title: frontmatter.title,
    date: String(frontmatter.date || '').slice(0, 10)
  })))
</script>

<style>
/* Shared by the three globally registered archive components. */
.pixel-index {
  padding-block: clamp(36px, 7vw, 80px);
  color: var(--ink);
  background: var(--paper);
}
.pixel-index > header {
  display: flex;
  align-items: center;
  gap: 20px;
  padding-bottom: 24px;
  border-bottom: 2px solid;
}
.pixel-index > header::after {
  content: '';
  order: 1;
  flex: 1;
  height: 12px;
  background: radial-gradient(currentColor 1px, transparent 1.3px) 0 0 / 4px 4px;
}
.pixel-index > header > span { order: 2; }
.pixel-index h1 {
  margin: 0;
  font: 700 clamp(30px, 5vw, 48px)/1.1 var(--mono);
  letter-spacing: -.055em;
}
.pixel-index ul { list-style: none; margin: 0; padding: 0; }
.pixel-index li {
  display: grid;
  grid-template-columns: 12ch minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 8px 24px;
  padding: 24px 0;
  border-bottom: 1px dotted;
}
.pixel-index time, .pixel-index .index-meta, .pixel-index > header > span {
  font: 13px/1.5 var(--mono);
  white-space: nowrap;
}
.pixel-index h2 {
  margin: 0;
  font: 700 20px/1.35 var(--mono);
  letter-spacing: -.035em;
  overflow-wrap: anywhere;
}
.pixel-index p { margin: 8px 0 0; max-width: 66ch; line-height: 1.6; }
.pixel-index a { color: inherit; text-decoration: none; }
.pixel-index a::after { content: ' ↗'; font-weight: normal; }
.pixel-index a:is(:hover, :focus-visible) { color: var(--paper); background: var(--ink); }
@media (max-width: 640px) {
  .pixel-index > header { gap: 12px; }
  .pixel-index li { grid-template-columns: 1fr auto; column-gap: 12px; }
  .pixel-index li > :nth-child(2) { grid-row: 2; grid-column: 1 / -1; }
  .pixel-index li > .index-meta { grid-row: 1; grid-column: 2; }
}
</style>
