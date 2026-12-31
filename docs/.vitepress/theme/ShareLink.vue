<script setup>
import { ref, onBeforeUnmount } from 'vue'

const label = ref('分享')
let timer
async function share() {
  const url = window.location.href
  try {
    await navigator.clipboard.writeText(url)
    label.value = '已复制'
    clearTimeout(timer)
    timer = setTimeout(() => { label.value = '分享' }, 1800)
  } catch {
    window.prompt('复制此页链接', url)
  }
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <button type="button" title="复制此页链接" aria-live="polite" @click="share">{{ label }}</button>
</template>

<style scoped>
button {
  min-width: 4rem;
  font-size: 14px;
  font-weight: 500;
}
button:hover { color: var(--vp-c-brand-1); }
@media (max-width: 767px) {
  button { display: block; width: 100%; padding: 12px 0; text-align: left; }
}
</style>
