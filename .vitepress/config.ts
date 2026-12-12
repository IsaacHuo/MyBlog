import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'en',
  title: 'Huo Weifang',
  description: 'Projects, writing and fragments by Huo Weifang.',
  appearance: true,
  cleanUrls: true,
  srcExclude: ['archive/**', 'zh/**', 'IDEA.md', 'README.md'],
  head: [
    ['link', { rel: 'icon', href: '/pixels/icon.png' }],
    ['meta', { name: 'author', content: 'Huo Weifang' }],
    ['meta', { property: 'og:type', content: 'website' }]
  ],
  themeConfig: {
    siteTitle: 'Huo Weifang',
    logoLink: '/en/',
    nav: [
      { text: 'Projects', link: '/en/projects/' },
      { text: 'Writing', link: '/en/blog/' },
      { text: 'Fragments', link: '/en/fragments/' }
    ],
    outline: [2, 3]
  },
  markdown: { lineNumbers: true }
})
