<template>
  <Layout>
    <template #not-found>
      <main class="pixel-wrap missing-page">
        <h1>404</h1>
        <p>Page not found.</p>
        <a href="/en/">Back to Huo Weifang</a>
      </main>
    </template>
    <template
      v-if="section"
      #doc-before
    >
      <div class="post-meta">
        <a :href="section.link">← {{ section.name }}</a>
        <span v-if="date">{{ date }}</span>
        <span><ViewCounter :id="viewId" /> views</span>
      </div>
    </template>
    <template
      v-if="section"
      #doc-after
    >
      <a
        class="post-top"
        href="#VPContent"
      >Back to top ↑</a>
      <Comments />
    </template>
  </Layout>
</template>

<script setup>
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme-without-fonts'
import { computed } from 'vue'
import Comments from './components/Comments.vue'

const { Layout } = DefaultTheme
const { page, frontmatter } = useData()
const viewId = computed(() => page.value.relativePath.replace(/\.md$/, ''))
const section = computed(() => {
  if (viewId.value.endsWith('/index')) return null
  if (viewId.value.startsWith('en/blog/')) return { name: 'Writing', link: '/en/blog/' }
  if (viewId.value.startsWith('en/projects/')) return { name: 'Projects', link: '/en/projects/' }
  return null
})
const date = computed(() => {
  const value = frontmatter.value.date
  if (!value) return ''
  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC'
  })
})
</script>
