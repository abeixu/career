import DefaultTheme from 'vitepress/theme-without-fonts'
import Layout from './Layout.vue'
import ShareLink from './ShareLink.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('ShareLink', ShareLink)
  }
}
