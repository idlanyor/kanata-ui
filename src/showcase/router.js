import { createRouter, createWebHashHistory } from 'vue-router'

import LandingPagesDoc from './pages/LandingPagesDoc.vue'
import ClientPagesDoc from './pages/ClientPagesDoc.vue'
import AdminPagesDoc from './pages/AdminPagesDoc.vue'
import ModalsDoc from './pages/ModalsDoc.vue'
import TokensDoc from './pages/TokensDoc.vue'
import ElementsDoc from './pages/ElementsDoc.vue'
import OverlaysDoc from './pages/OverlaysDoc.vue'
import GuideDoc from './pages/GuideDoc.vue'

const routes = [
  { path: '/', redirect: '/client' },
  { path: '/landing', name: 'landing', component: LandingPagesDoc, meta: { scope: 'landing', title: 'Landing & Marketing System' } },
  { path: '/client', name: 'client', component: ClientPagesDoc, meta: { scope: 'client', title: 'Client Dashboard System' } },
  { path: '/admin', name: 'admin', component: AdminPagesDoc, meta: { scope: 'admin', title: 'Admin Operations System' } },
  { path: '/modals', name: 'modals', component: ModalsDoc, meta: { scope: 'all', title: 'Modals & Dialogs Suite' } },
  { path: '/tokens', name: 'tokens', component: TokensDoc, meta: { scope: 'all', title: 'Design Tokens & Colors' } },
  { path: '/elements', name: 'elements', component: ElementsDoc, meta: { scope: 'all', title: 'Buttons & Form Elements' } },
  { path: '/overlays', name: 'overlays', component: OverlaysDoc, meta: { scope: 'all', title: 'Drawers, Alerts & Overlays' } },
  { path: '/guide', name: 'guide', component: GuideDoc, meta: { scope: 'all', title: 'Developer & AI Guide' } },
  { path: '/:pathMatch(.*)*', redirect: '/client' }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
