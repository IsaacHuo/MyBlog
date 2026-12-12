import { createContentLoader } from 'vitepress'

const loader = createContentLoader(['en/blog/*.md', 'zh/blog/*.md'], {
  transform(rawData) {
    return rawData
      .filter(({ url, frontmatter }) => {
        const path = url.replace(/\.html$/, '')
        if (!frontmatter.title || frontmatter.hidden === true || frontmatter.draft === true) return false
        return !/\/blog\/(?:index|template)?$/.test(path)
      })
      .map(({ url, frontmatter }) => ({ url, frontmatter }))
      .sort((a, b) => +new Date(b.frontmatter.date) - +new Date(a.frontmatter.date))
  }
})

export default loader
export const data = loader
