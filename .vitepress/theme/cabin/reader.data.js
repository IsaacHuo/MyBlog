import { createContentLoader } from 'vitepress'

const key = url => url.replace(/[.](html|md)$/, '').replace(/[/]$/, '')
const published = item => !item.hidden && !item.draft

export default createContentLoader(['zh/blog/*.md', 'en/blog/*.md', 'zh/projects/*.md', 'en/projects/*.md'], {
  includeSrc: true,
  transform(pages) {
    const groups = {}
    for (const locale of ['zh', 'en']) {
      // Keep both locales independent. The shelf is curated; a journal is chronological.
      const shelf = `/${locale}/projects`
      const index = pages.find(page => key(page.url) === shelf)?.frontmatter
      const catalog = new Map((index?.thoughts || []).map((item, order) => [key(item.url), { ...item, order }]))

      for (const section of ['blog', 'projects']) {
        const directory = `/${locale}/${section}/`
        const isBook = section === 'projects'
        if (isBook && index && !published(index)) continue
        groups[directory] = pages
          .filter(({ url, frontmatter }) => key(url).startsWith(directory)
            && key(url) !== directory + 'polymarket-predictor'
            && key(url) !== directory + 'template' && key(url) !== directory + 'index'
            && frontmatter.title && published(frontmatter) && published(catalog.get(key(url)) || {}))
          .sort((a, b) => {
            const difference = isBook
              ? (catalog.get(key(a.url))?.order ?? catalog.size) - (catalog.get(key(b.url))?.order ?? catalog.size)
              : Date.parse(b.frontmatter.date) - Date.parse(a.frontmatter.date)
            return difference || a.url.localeCompare(b.url, 'en')
          })
          .map(({ url, frontmatter, src }) => ({
            url,
            path: key(url).slice(1) + '.md',
            title: catalog.get(key(url))?.title || frontmatter.title,
            needsTitle: !/^# +/m.test(src)
          }))
      }
    }
    return groups
  }
})
