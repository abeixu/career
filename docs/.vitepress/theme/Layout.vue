<script setup>
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme-without-fonts'

const { frontmatter, site } = useData()
</script>

<template>
  <DefaultTheme.Layout>
    <template #nav-bar-title-before>
      <span>{{ frontmatter.moduleTitle || site.title }}</span>
    </template>
    <template #sidebar-nav-before>
      <h2 v-if="frontmatter.moduleTitle" class="drawer-title">{{ frontmatter.moduleTitle }}</h2>
    </template>
  </DefaultTheme.Layout>
</template>

<style scoped>
.drawer-title {
  font-size: 1rem;
  font-weight: 600;
  border-bottom: 1px solid var(--vp-c-divider);
  padding-bottom: 1rem;
  margin-bottom: .75rem;
}
@media (min-width: 960px) {
  .drawer-title { display: none; }
}
</style>
