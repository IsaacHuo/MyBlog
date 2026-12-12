<template>
  <section class="pixel-wrap pixel-index">
    <header>
      <h1>Fragments</h1>
      <span>{{ fragments.length }} {{ fragments.length === 1 ? 'note' : 'notes' }}</span>
    </header>
    <ul>
      <li
        v-for="fragment in fragments"
        :id="fragment.id"
        :key="fragment.id"
      >
        <time :datetime="fragment.date">{{ String(fragment.date).slice(0, 10) }}</time>
        <div>
          <h2>
            <a
              v-if="fragment.link"
              :href="withBase(fragment.link)"
            >{{ fragment.title }}</a>
            <template v-else>
              {{ fragment.title }}
            </template>
          </h2>
          <p>{{ fragment.text }}</p>
        </div>
        <span class="index-meta">{{ fragment.type }}</span>
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { frontmatter } = useData()
const fragments = computed(() => frontmatter.value.fragments || [])
</script>
