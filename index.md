---
layout: page
---

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  window.location.replace('/en/' + window.location.search + window.location.hash)
})
</script>

<div class="pixel-wrap"><a href="/en/">Continue to Huo Weifang</a></div>
