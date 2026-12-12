import { createContentLoader } from 'vitepress'

const entries = [
  ['leafy', 'MyLeafy', 'My class schedule was the starting point. Now I can check my grades, find an empty classroom and see when my friends are free.'],
  ['familiar', 'Familiar', 'A workspace on my iPhone where I can bring my own keys, run tools and see exactly what happened.'],
  ['maptoposter', 'MapToPoster', 'Pick a place you know by heart. I use street data from OpenStreetMap to turn it into a poster you can print.'],
  ['poemery', 'Poemery', 'I borrowed a few ideas from music players to make a poetry library that works without a connection.'],
  ['agent-firewall', 'Agent Firewall', 'A checkpoint for OpenClaw. I can review a proposed action before it runs and check the record afterwards.'],
  ['polymarket-predictor', 'Polymarket Predictor', 'A local notebook for testing prediction market ideas with live signals and a simulated portfolio.']
]

const loader = createContentLoader('en/projects/*.md', {
  transform(pages) {
    return entries.flatMap(([slug, title, description]) => {
      const page = pages.find(p => p.url.replace(/\.html$/, '') === '/en/projects/' + slug)
      if (!page || page.frontmatter.draft || page.frontmatter.hidden) return []
      return [{ slug, title, description, url: page.url, date: page.frontmatter.date, image: '/pixels/' + slug + '.png' }]
    })
  }
})
export default loader
export const data = loader
