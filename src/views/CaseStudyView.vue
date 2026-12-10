<script setup lang="ts">
import { computed, type Component } from 'vue'
import { useRoute } from 'vue-router'
import NotFoundView from '@/views/NotFoundView.vue'
import { findWorkCard } from '@/data/work'
import PJLibraryInfoArchitectureView from '@/views/work/PJLibraryInfoArchitectureView.vue'
import PJLibraryDesignSystemView from '@/views/work/PJLibraryDesignSystemView.vue'
import PJLibraryEnrollmentView from '@/views/work/PJLibraryEnrollmentView.vue'
import RedisiteView from '@/views/work/RedisiteView.vue'

const studyViews: Record<string, Component> = {
  'pj-library-info-architecture': PJLibraryInfoArchitectureView,
  'pj-library-design-system': PJLibraryDesignSystemView,
  'pj-library-enrollment': PJLibraryEnrollmentView,
  redisite: RedisiteView
}

const route = useRoute()

const slug = computed(() => (typeof route.params.slug === 'string' ? route.params.slug : ''))

const studyView = computed(() => {
  if (!findWorkCard(slug.value)) return undefined
  return studyViews[slug.value]
})
</script>

<template>
  <component :is="studyView" v-if="studyView" />
  <NotFoundView v-else />
</template>
