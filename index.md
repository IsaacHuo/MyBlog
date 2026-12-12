---
layout: page
---

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  const url = new URL(window.location.href)
  url.pathname = '/zh/'
  url.searchParams.set('v', '2')
  window.location.replace(url.href)
})
</script>

<div class="pixel-wrap"><a href="/zh/?v=2">进入霍玮放的主页</a></div>
