import { createContentLoader } from 'vitepress'

const entries = [
  ['leafy', 'MyLeafy', 'My class schedule was the starting point. Now I can check my grades, find an empty classroom and see when my friends are free.'],
  ['familiar', 'Familiar', 'A workspace on my iPhone where I can bring my own keys, run tools and see exactly what happened.'],
  ['maptoposter', 'MapToPoster', 'Pick a place you know by heart. I use street data from OpenStreetMap to turn it into a poster you can print.'],
  ['poemery', 'Poemery', 'I borrowed a few ideas from music players to make a poetry library that works without a connection.'],
  ['agent-firewall', 'Agent Firewall', 'A checkpoint for OpenClaw. I can review a proposed action before it runs and check the record afterwards.'],

]

// Dates are project starts, not article publication dates. MyLeafy predates its current history.
const details = {
  leafy: ['2026-04-26', '最早只想做张课表。后来，查成绩、找空教室、和朋友对课表，也都能在这里完成了。'],
  familiar: ['2026-08-07', '我给 iPhone 做了个随身工作台。用自己的密钥，跑自己的工具，每一步都能回头看。'],
  maptoposter: ['2026-01-20', '选一座熟悉的城市，把街道、河流和公园画成一张可以挂在墙上的海报。'],
  poemery: ['2026-05-23', '从音乐播放器里借了些灵感，做了一个诗词书架。没有网络，也能翻到喜欢的那一句。'],
  'agent-firewall': ['2026-04-15', '给 OpenClaw 加了一道关卡。执行前先问我，执行后也有记录可查。']
}

const loader = createContentLoader('en/projects/*.md', {
  transform(pages) {
    return entries.flatMap(([slug, title, description]) => {
      const page = pages.find(p => p.url.replace(/\.html$/, '') === '/en/projects/' + slug)
      if (!page || page.frontmatter.draft || page.frontmatter.hidden) return []
      const [start, zhDescription] = details[slug]
      return [{ slug, title, zhTitle: title, description, zhDescription, start, url: page.url, date: page.frontmatter.date, image: '/pixels/' + slug + '.png?v=color' }]
    })
  }
})
export default loader
export const data = loader
