<script setup>
import { withBase } from 'vitepress'
import { groups } from '../catalog.mjs'
</script>

<template>
  <main class="directory">
    <h1 class="visually-hidden">Career 知识库</h1>
    <section v-for="group in groups" :key="group.id" :aria-labelledby="group.id">
      <h2 :id="group.id">{{ group.title }}</h2>
      <ul>
        <li v-for="entry in group.modules" :key="entry.link">
          <a :href="withBase(entry.link)">
            <h3>{{ entry.title }}</h3>
            <p>{{ entry.summary }}</p>
          </a>
        </li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.directory {
  padding-inline: 1.5rem;
  display: flow-root;
}
section {
  max-width: 72rem;
  margin: 2rem auto 0;
}
h2 {
  font-size: 1.2rem;
  line-height: 1.25;
  margin: 0 0 1.5rem;
  font-weight: 600;
  scroll-margin-top: calc(var(--vp-nav-height) + 2rem);
}
ul {
  display: grid;
  gap: 1rem;
  list-style: none;
  padding: 0;
  margin: 0;
}
a {
  display: block;
  height: 100%;
  padding: 1.5rem;
  border: 1px solid var(--vp-c-bg-soft);
  background: var(--vp-c-bg-soft);
  border-radius: .75rem;
  transition: background-color .25s, border-color .25s;
}
a:hover, a:focus-visible {
  border-color: var(--vp-c-brand-1);
}
h3 {
  font-size: 1rem;
  line-height: 1.5;
  font-weight: 600;
}
p {
  margin: .5rem 0 0;
  font-size: .875rem;
  line-height: 1.5rem;
  font-weight: 500;
  color: var(--vp-c-text-2);
}
@media (min-width: 40rem) {
  .directory { padding-inline: 3rem; }
  ul { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 60rem) {
  .directory { padding-inline: 4rem; }
  /* Retain the reference's four available tracks, filling unused space on short rows. */
  ul { grid-template-columns: repeat(auto-fit, minmax(calc((100% - 3rem) / 4), 1fr)); }
}
</style>
