import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme-without-fonts'
import './custom.css'
import Layout from './Layout.vue'
import AboutPage from './components/AboutPage.vue'
import ProjectsPage from './components/ProjectsPage.vue'
import FragmentsPage from './components/FragmentsPage.vue'
import BlogList from './components/BlogList.vue'
import ViewCounter from './components/ViewCounter.vue'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('AboutPage', AboutPage)
    app.component('ProjectsPage', ProjectsPage)
    app.component('FragmentsPage', FragmentsPage)
    app.component('BlogList', BlogList)
    app.component('ViewCounter', ViewCounter)
  }
} satisfies Theme
