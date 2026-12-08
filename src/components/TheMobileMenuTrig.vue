<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  state: 'active' | 'inactive'
}>()

const isOpen = computed(() => props.state === 'active')
</script>

<template>
  <button
    type="button"
    class="mobile-menu-trigger"
    :class="props.state"
    :aria-expanded="isOpen"
    aria-controls="site-menu"
    :aria-label="isOpen ? 'Close menu' : 'Open menu'"
  >
    <i :class="isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'" aria-hidden="true"></i>
  </button>
</template>

<style scoped lang="scss">
@use '@/assets/_variables.scss' as vars;

button.mobile-menu-trigger {
  flex: 0 0 auto;
  margin-left: auto;
  width: 48px;
  height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: vars.$white;
  font-size: 22px;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    color: vars.$green-warm;
  }
}
</style>
