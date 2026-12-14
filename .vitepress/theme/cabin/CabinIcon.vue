<script setup>
defineProps({name:{type:String,required:true}})
const marks = {
  projects:'M3 3h7v17H3z M6 4v15 M13 5l5-1 3 15-5 1z M4 8h5 M4 16h5 M14 9l4-1',
  journal:'M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1z M12 6v14 M6 9h3 M6 12h3 M15 9h3 M15 12h3',
  photos:'M3 4h18M3 20h18M5 4v16M19 4v16 M5 16l5-7 6 8 M14 14l2-3 3 5 M15 7h1',
  life:'M4 10h13v3a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z M17 11h2q5 3-3 5 M2 20h18 M8 3q-2 2 0 4 M13 3q-2 2 0 4',
  mail:'M2 5h20v14H2z M2 6l10 8L22 6 M2 19l7-7 M22 19l-7-7',
  menu:'M3 6h18 M3 12h12 M3 18h18 M19 12h2',
  mute:'M3 9h4l5-5v16l-5-5H3z M16 9l6 6 M22 9l-6 6',
  sound:'M3 9h4l5-5v16l-5-5H3z M16 9q3 3 0 6 M19 6q6 6 0 12',
  moon:'M10 3A9 9 0 1 0 21 14 8 8 0 0 1 10 3z M17 4v5 M14.5 6.5h5',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 2v2 M12 20v2 M2 12h2 M20 12h2 M4 4l2 2 M18 18l2 2 M4 20l2-2 M18 6l2-2',
  map:'M3 4h18v16H3z M8 4v16 M11 9h7 M11 13h7'
}
</script>

<template>
  <svg
    class="tile"
    viewBox="0 0 24 24"
    stroke="currentColor"
    stroke-width="1.5"
    fill="none"
    stroke-linejoin="round"
    stroke-linecap="round"
    aria-hidden="true"
  >
    <path :d="marks[name]" />
  </svg>
</template>
