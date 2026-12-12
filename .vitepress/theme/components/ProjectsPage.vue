<template>
  <section class="pixel-wrap pixel-index">
    <header>
      <h1>{{ isZh ? '项目' : 'Projects' }}</h1>
      <span>{{ projects.length }} {{ isZh ? '个项目' : projects.length === 1 ? 'project' : 'projects' }}</span>
    </header>
    <ul>
      <li
        v-for="project in projects"
        :key="project.slug"
      >
        <time :datetime="project.start">{{ String(project.start).slice(0, 10) }}</time>
        <div>
          <h2><a :href="withBase(project.url)">{{ project.title }}</a></h2>
          <p>{{ project.description }}</p>
        </div>
        <img
          :src="withBase(project.image)"
          alt=""
          loading="lazy"
          width="96"
          height="72"
        >
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as entries } from '../data/projects.data.js'

const { page } = useData()
const isZh = computed(() => page.value.relativePath.startsWith('zh/'))
const projects = computed(() => isZh.value
  ? entries.map(project => ({
      ...project,
      url: project.url.replace(/^\/en\//, '/zh/'),
      title: project.zhTitle,
      description: project.zhDescription
    }))
  : entries)
</script>

<style scoped>
img {
  align-self: center;
  object-fit: contain;
  image-rendering: pixelated;
}
@media (max-width: 640px) {
  img { grid-area: 1 / 2; width: 64px; height: 48px; }
  time { align-self: center; }
}
</style>
