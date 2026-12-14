import { createContentLoader } from 'vitepress'

const key = url => url.replace(/\.(html|md)$/, '').replace(/\/$/, '')
const visible = item => !item.hidden && !item.draft

function plain(html) {
  return html
    .replace(/<[^>]+>|&ZeroWidthSpace;/g, '')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ').trim()
}

// Use the actual VitePress heading IDs; never ship the rendered document.
function chapters(html) {
  const headings = [...html.matchAll(/<h2 id="([^"]+)"[^>]*>(.*?)<\/h2>/g)]
  return headings.map(([heading, id, title], i) => {
    const section = html.slice(headings[i].index + heading.length, headings[i + 1]?.index)
    const excerpt = plain(section.match(/<(?:p|li)>([\s\S]*?)<\/(?:p|li)>/)?.[1] || '')
    return {
      id,
      title: plain(title),
      excerpt: excerpt.length > 92 ? `${excerpt.slice(0, 92)}…` : excerpt,
      image: firstImage(section)
    }
  })
}

function firstImage(html) {
  return html.match(/<img\b[^>]*src="(\/project-images\/[^"]+)"/)?.[1] || ''
}

export default createContentLoader('zh/projects/*.md', {
  render: true,
  transform(pages) {
    const index = pages.find(page => key(page.url) === '/zh/projects')
    if (!index || !visible(index.frontmatter)) return []
    const entries = index.frontmatter.thoughts || []
    const catalog = new Map(entries.map((item, order) => [key(item.url), { ...item, order }]))

    return pages
      .filter(({ url, frontmatter }) => frontmatter.title && visible(frontmatter)
        && !['/zh/projects', '/zh/projects/template', '/zh/projects/polymarket-predictor'].includes(key(url))
        && visible(catalog.get(key(url)) || {}))
      .sort((a, b) => (catalog.get(key(a.url))?.order ?? entries.length)
        - (catalog.get(key(b.url))?.order ?? entries.length))
      .map(({ url, frontmatter, html }) => {
        const item = catalog.get(key(url))
        return {
          url,
          title: item?.title || frontmatter.title.split('，')[0],
          date: item?.date || frontmatter.date,
          description: key(url).endsWith('/leafy') && item?.description ? item.description : frontmatter.description || item?.description,
          image: item?.image || frontmatter.image || firstImage(html),
          chapters: chapters(html)
        }
      })
  }
})
