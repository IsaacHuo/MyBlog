import { existsSync } from 'node:fs'
import { defineConfig } from 'vitepress'

export default defineConfig({
  vite: {
    define: { 'import.meta.env.HAS_CAMPUS': JSON.stringify(existsSync('public/pixel-bfu/index.html')) },
    plugins: [{
      name: 'blog-home',
      configureServer(server) {
        // Serve standalone pages from public without entering the VitePress router.
        server.middlewares.use((req, _res, next) => {
          const path = req.url?.split('?')[0]
          if (req.url && (path === '/zhibi/' || path === '/pixel-bfu/')) {
            req.url = req.url.replace(path, path + 'index.html')
          }
          next()
        })
      }
    }]
  },
  lang: 'zh-CN',
  title: '霍玮放',
  description: '霍玮放的项目、文章与片段。',
  // Layout provides a direct language link instead of the default flyout.
  locales: {
    zh: {
      label: '',
      lang: 'zh-CN',
      themeConfig: {
        siteTitle: false,
        logo: { src: '/pixels/weifang-icon.png', alt: '首页' },
        logoLink: '/',
        nav: [
          { text: '项目', link: '/zh/projects/?v=2', activeMatch: '^/zh/projects/' },
          { text: '文章', link: '/zh/blog/?v=2', activeMatch: '^/zh/blog/' },
          { text: '片段', link: '/zh/fragments/?v=2', activeMatch: '^/zh/fragments/' }
        ],
        outline: { level: [2, 3], label: '本页目录' },
        docFooter: { prev: '上一篇', next: '下一篇' },
        darkModeSwitchLabel: '外观',
        lightModeSwitchTitle: '切换到浅色模式',
        darkModeSwitchTitle: '切换到深色模式',
        sidebarMenuLabel: '菜单',
        returnToTopLabel: '返回顶部',
        skipToContentLabel: '跳到正文'
      }
    },
    en: {
      label: '',
      lang: 'en',
      title: 'Huo Weifang',
      description: 'Projects, writing and fragments by Huo Weifang.',
      themeConfig: {
        siteTitle: false,
        logo: { src: '/pixels/weifang-icon.png', alt: 'Home' },
        logoLink: '/',
        nav: [
          { text: 'Projects', link: '/en/projects/' },
          { text: 'Writing', link: '/en/blog/' },
          { text: 'Fragments', link: '/en/fragments/' }
        ]
      }
    }
  },
  appearance: true,
  cleanUrls: true,
  srcExclude: ['archive/**', 'public/pixel-bfu/**', 'pixel-bfu/**', '**/polymarket-predictor.md', 'IDEA.md', 'README.md'],
  head: [
    ['link', { rel: 'icon', href: '/pixels/weifang-icon.png' }],
    ['meta', { name: 'author', content: 'Huo Weifang' }],
    ['meta', { property: 'og:type', content: 'website' }]
  ],
  themeConfig: {
    outline: [2, 3]
  },
  markdown: { lineNumbers: true }
})
