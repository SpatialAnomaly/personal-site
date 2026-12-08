import { createRouter, createWebHistory } from 'vue-router'
import WorkView from '@/views/WorkView.vue'
import BioView from '@/views/BioView.vue'
import ContactView from '@/views/ContactView.vue'
import CaseStudyView from '@/views/CaseStudyView.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import { findWorkCard } from '@/data/work'

const site = 'Rory Hurlburt'

const pageMeta = {
  work: {
    title: 'Work',
    description:
      'Selected work by Rory Hurlburt, a principal UX/UI designer and digital experience architect. Brand, product, and the systems that hold them together.'
  },
  bio: {
    title: 'Bio',
    description:
      'Rory Hurlburt has spent more than 15 years designing user experiences, from an independent studio and a K-12 platform to multi-brand design systems. Based in Western Massachusetts.'
  },
  contact: {
    title: 'Contact',
    description:
      'Contact Rory Hurlburt about a project, a design system, or a US remote role. Based in Western Massachusetts.'
  },
  notFound: {
    title: 'Page not found',
    description: 'This address is not a page on Rory Hurlburt’s site.'
  }
} as const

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
      meta: pageMeta.work
    },
    {
      path: '/bio',
      name: 'bio',
      component: BioView,
      meta: pageMeta.bio
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactView,
      meta: pageMeta.contact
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
      meta: pageMeta.notFound
    }
  ]
})

function applyDocumentMeta(title: string, description: string) {
  document.title = `${title} | ${site}`

  const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
  if (meta) {
    meta.content = description
    return
  }

  const created = document.createElement('meta')
  created.name = 'description'
  created.content = description
  document.head.appendChild(created)
}

router.afterEach((to) => {
  if (to.name === 'case-study') {
    const slug = typeof to.params.slug === 'string' ? to.params.slug : ''
    const card = findWorkCard(slug)
    if (!card) {
      applyDocumentMeta(pageMeta.notFound.title, pageMeta.notFound.description)
      return
    }

    applyDocumentMeta(card.title, card.description)
    return
  }

  const title = typeof to.meta.title === 'string' ? to.meta.title : site
  const description = typeof to.meta.description === 'string' ? to.meta.description : ''
  applyDocumentMeta(title, description)
})

export default router
