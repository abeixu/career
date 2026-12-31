import DefaultTheme from 'vitepress/theme-without-fonts'
import ShareLink from './ShareLink.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ShareLink', ShareLink)
  }
}
