import { createRouter, createWebHistory } from 'vue-router'
const page = (n) => () => import(`../pages/${n}.vue`)
const routes = [
  { path: '/', name: 'home', component: page('Home'), meta: { title: 'Home' } },
  { path: '/about', component: page('About'), meta: { title: 'About' } },
  { path: '/academics', component: page('Academics'), meta: { title: 'Academics' } },
  { path: '/enrollment', component: page('Enrollment'), meta: { title: 'Enrollment' } },
  { path: '/requirements', component: page('Requirements'), meta: { title: 'Requirements' } },
  { path: '/announcements', component: page('Announcements'), meta: { title: 'Announcements' } },
  { path: '/announcements/:id', name: 'announcement', component: page('Announcements'), meta: { title: 'Announcement' } },
  { path: '/contact', component: page('Contact'), meta: { title: 'Contact' } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]
const router = createRouter({ history: createWebHistory(), routes, scrollBehavior: () => ({ top: 0 }) })
router.afterEach((to) => { document.title = `${to.meta.title} | Bajet-Castillo SHS` })
export default router
