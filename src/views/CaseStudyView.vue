<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BaseButton from '@/components/BaseButton.vue'
import NotFoundView from '@/views/NotFoundView.vue'
import { findWorkCard } from '@/data/work'

const route = useRoute()

const study = computed(() => {
  const slug = route.params.slug
  return typeof slug === 'string' ? findWorkCard(slug) : undefined
})
</script>

<template>
  <NotFoundView v-if="!study" />
  <div v-else class="container">
    <div class="row">
      <div class="column-6 column-md-6">
        <h1>{{ study.title }}</h1>
      </div>
    </div>
    <div class="row">
      <div class="column-6 column-md-4">
        <picture>
          <source :srcset="study.image.srcset.large" media="(min-width: 992px)" />
          <source :srcset="study.image.srcset.medium" media="(min-width: 577px)" />
          <source :srcset="study.image.srcset.small" media="(max-width: 576px)" />
          <img :src="study.image.src" :alt="study.image.alt" />
        </picture>
      </div>
    </div>
    <div class="row">
      <div class="column-4 column-md-4">
        <p class="lead">{{ study.description }}</p>
        <BaseButton title="Back to work" path="/work" />
      </div>
    </div>
  </div>
</template>
