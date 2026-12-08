<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  title: string
  path: string
}>()

const internal = computed(() => props.path.startsWith('/') && !props.path.startsWith('//'))
</script>

<template>
  <RouterLink v-if="internal" :to="props.path" class="button">
    {{ props.title }}
  </RouterLink>
  <a v-else :href="props.path" class="button">
    {{ props.title }}
  </a>
</template>

<style scoped lang="scss">
@use '@/assets/_variables.scss' as vars;

.button:link,
.button:visited,
.button {
  display: inline-block;
  font-size: vars.$em;
  line-height: vars.$em;
  font-weight: 700;
  font-family: vars.$font-rubik;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  padding: 12px 32px;
  background-color: vars.$white;
  color: vars.$green;
  border-radius: 12px;
  transition: all 0.08s linear;
}

.button:hover {
  background-color: vars.$gray-lighter;
  color: vars.$green-darker;
}

.button:active {
  background-color: vars.$green-lighter;
  color: vars.$white;
}
</style>
