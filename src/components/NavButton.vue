<script setup lang="ts">
import type { NavButtonProps } from '../types/customTypes'

const props = defineProps<{
  navItem: NavButtonProps
  state: string
}>()
</script>

<template>
  <RouterLink :id="props.navItem.id" :to="props.navItem.path" :class="'nav-button ' + props.state">
    <span>{{ props.navItem.title }}</span>
    <i :class="props.navItem.icon"></i>
  </RouterLink>
</template>

<style scoped lang="scss">
@use '@/assets/_variables.scss' as vars;
@use '@/assets/_grid.scss' as gridvars;

.nav-button,
a.nav-button:link,
a.nav-button:visited {
  display: inline-flex;
  gap: vars.$em;
  flex-direction: row;
  justify-content: center;
  align-content: center;
  align-items: center;
  flex-wrap: nowrap;
  font-size: vars.$em;
  line-height: vars.$em;
  font-weight: 700;
  font-family: vars.$font-rubik;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  padding: 8px 32px;
  background-color: vars.$green-darker;
  color: vars.$white;
  border-radius: 12px;
  transition: all 0.08s linear;
  cursor: pointer;

  span {
    flex: 0 0 auto;
    @media screen and (max-width: gridvars.$sm-breakpoint) {
      order: 1;
    }
  }
  i {
    flex: 0 0 auto;
    font-size: vars.$em * 1.5;
    @media screen and (max-width: gridvars.$sm-breakpoint) {
      order: 0;
    }
  }

  @media screen and (max-width: gridvars.$sm-breakpoint) {
    display: flex;
    justify-content: flex-start;
    width: 100%;
    min-height: 48px;
    padding: 12px 16px;
    background-color: transparent;
    border-radius: 12px;
  }
}

.nav-button.active,
a.nav-button.active,
.nav-button:hover,
a.nav-button:hover {
  background-color: vars.$green-warm;
  color: vars.$green-darker;
}

.nav-button:active,
a.nav-button:active {
  background-color: vars.$green-lighter;
  color: vars.$green-darker;
}
</style>
