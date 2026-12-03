import { createRouter, createWebHistory } from 'vue-router'
import WorkView from '@/views/WorkView.vue'
import BioView from '@/views/BioView.vue'
import ContactView from '@/views/ContactView.vue'
import CaseStudyView from '@/views/CaseStudyView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import { findWorkCard } from '@/data/work'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      redirect: '/work'
    },
    {
      path: '/work',
      name: 'work',
      component: WorkView,
      meta: { title: 'Work' }
    },
    {
      path: '/bio',
      name: 'bio',
      component: BioView,
      meta: { title: 'Bio' }
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactView,
      meta: { title: 'Contact' }
    },
    {
      path: '/work/:slug',
      name: 'case-study',
      component: CaseStudyView
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView,
      meta: { title: 'Page not found' }
    }
  ]
})

router.afterEach((to) => {
  const site = 'Rory Hurlburt'
  if (to.name === 'case-study') {
    const slug = typeof to.params.slug === 'string' ? to.params.slug : ''
    const card = findWorkCard(slug)
    document.title = card ? `${card.title} | ${site}` : `Page not found | ${site}`
    return
  }

  const page = typeof to.meta.title === 'string' ? to.meta.title : ''
  document.title = page ? `${page} | ${site}` : site
})

export default router
