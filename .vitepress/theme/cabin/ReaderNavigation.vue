<script setup>
import { useData, withBase } from 'vitepress'
import { computed } from 'vue'
import { data as groups } from './reader.data.js'
import './reader.css'

defineProps({ footer: Boolean, project: Boolean, zh: Boolean })
const { page } = useData()
const items = computed(() => {
  const path = page.value.relativePath
  return groups['/' + path.slice(0, path.lastIndexOf('/') + 1)] || []
})
const index = computed(() => items.value.findIndex(item => item.path === page.value.relativePath))
const current = computed(() => items.value[index.value])
const previous = computed(() => items.value[index.value - 1])
const next = computed(() => current.value && items.value[index.value + 1])
</script>

<template>
  <template v-if="!footer">
    <div class="reader-heading">
      <a
        class="reader-return"
        :href="withBase(project ? '/#projects' : '/#journal')"
      >
        <span aria-hidden="true">←</span>
        {{ project ? (zh ? '回到书柜' : 'Back to bookcase') : (zh ? '回到手札' : 'Back to journal') }}
      </a>
      <span
        v-if="current"
        class="reader-folio"
      >
        {{ project ? (zh ? '卷' : 'Vol.') : (zh ? '篇' : 'Entry') }} {{ index + 1 }} / {{ items.length }}
        <span
          class="reader-seal"
          aria-hidden="true"
        >{{ project ? '藏书' : '手札' }}</span>
      </span>
    </div>
    <h1
      v-if="current?.needsTitle"
      class="reader-title"
    >
      {{ page.title }}
    </h1>
  </template>
  <nav
    v-else-if="previous || next"
    class="reader-turns"
    :aria-label="zh ? '翻页' : 'Turn pages'"
  >
    <a
      v-if="previous"
      :href="withBase(previous.url)"
      rel="prev"
    >
      <span>← {{ project ? (zh ? '上一本' : 'Previous book') : (zh ? '上一篇' : 'Previous entry') }}</span>
      {{ previous.title }}
    </a>
    <a
      v-if="next"
      :href="withBase(next.url)"
      rel="next"
    >
      <span>{{ project ? (zh ? '下一本' : 'Next book') : (zh ? '下一篇' : 'Next entry') }} →</span>
      {{ next.title }}
    </a>
  </nav>
</template>
