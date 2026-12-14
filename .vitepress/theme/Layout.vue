<template>
  <Layout :class="{ 'is-article-page': section, 'is-project-page': project }">
    <template #nav-bar-content-after>
      <a
        class="locale-link"
        :href="alternate"
        :lang="zh ? 'en' : 'zh-CN'"
      >{{ zh ? 'English' : '中文' }}</a>
    </template>
    <template #not-found>
      <main class="pixel-wrap missing-page">
        <h1>404</h1>
        <p>{{ zh ? '页面不存在。' : 'Page not found.' }}</p>
        <a href="/">{{ zh ? '返回首页' : 'Back to home' }}</a>
      </main>
    </template>
    <template
      v-if="section"
      #doc-before
    >
      <ReaderNavigation
        :project="project"
        :zh="zh"
      />
      <div class="post-meta">
        <a :href="section.link">← {{ section.name }}</a>
        <span v-if="date">{{ date }}</span>
        <span><ViewCounter :id="viewId" /> {{ zh ? '次浏览' : 'views' }}</span>
      </div>
    </template>
    <template
      v-if="section"
      #doc-after
    >
      <a
        class="post-top"
        href="#VPContent"
      >{{ zh ? '返回顶部' : 'Back to top' }} ↑</a>
      <ReaderNavigation
        footer
        :project="project"
        :zh="zh"
      />
      <Comments />
    </template>
  </Layout>
</template>

<script setup>
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme-without-fonts'
import { computed } from 'vue'
import Comments from './components/Comments.vue'
import ReaderNavigation from './cabin/ReaderNavigation.vue'

const { Layout } = DefaultTheme
const { page, frontmatter, lang } = useData()
const zh = computed(() => lang.value.startsWith('zh'))
const alternate = computed(() => {
  const path = page.value.relativePath.replace(/^(en|zh)\//, '').replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
  const target = page.value.isNotFound ? '' : path
  return zh.value ? '/en/' + target : '/zh/' + target + '?v=2'
})
const viewId = computed(() => page.value.relativePath.replace(/\.md$/, ''))
const project = computed(() => viewId.value.split('/')[1] === 'projects')
const section = computed(() => {
  if (viewId.value.endsWith('/index')) return null
  const category = viewId.value.split('/')[1]
  if (category === 'blog') return zh.value ? { name: '文章', link: '/zh/blog/?v=2' } : { name: 'Writing', link: '/en/blog/' }
  if (category === 'projects') return zh.value ? { name: '项目', link: '/zh/projects/?v=2' } : { name: 'Projects', link: '/en/projects/' }
  return null
})
const date = computed(() => {
  const value = frontmatter.value.date
  if (!value) return ''
  const parsed = new Date(value)
  return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleDateString(zh.value ? 'zh-CN' : 'en-US', {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC'
  })
})
</script>

<style scoped>
.locale-link {
  margin-left: 12px;
  font-size: 14px;
  font-weight: 500;
  line-height: 44px;
}
.locale-link:hover { text-decoration: underline; }
</style>
