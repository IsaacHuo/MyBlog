import { createContentLoader } from 'vitepress'

export default createContentLoader('zh/fragments/index.md', {
  transform(pages) {
    const page = pages[0]?.frontmatter
    if (!page || page.draft || page.hidden) return []
    return (page.fragments ?? [])
      .filter(note => !note.draft && !note.hidden)
      .map(({ id, type, date, title, text, status, link, linkText }) => ({ id, type, date, title, text, status, link, linkText }))
  },
})
