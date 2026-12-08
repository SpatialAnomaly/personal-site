<script setup lang="ts">
import type { NavButtonProps } from '../types/customTypes'
import TheMobileMenuTrig from './TheMobileMenuTrig.vue'
import NavButton from './NavButton.vue'
import { computed, ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'

const navButtons: NavButtonProps[] = [
  {
    title: 'Work',
    icon: 'fa-solid fa-gear',
    path: '/work',
    id: 'nav-item-work'
  },
  {
    title: 'Bio',
    icon: 'fa-solid fa-info-circle',
    path: '/bio',
    id: 'nav-item-bio'
  },
  {
    title: 'Contact',
    icon: 'fa-solid fa-envelope',
    path: '/contact',
    id: 'nav-item-contact'
  }
]

const route = useRoute()

function isActive(path: string) {
  if (path === '/work') {
    return route.path === '/work' || route.path.startsWith('/work/')
  }
  return route.path === path
}

/**
 * Updates the value of the `windowWidth` ref with the current window width.
 */
const MOBILE_NAV_MAX = 576
const windowWidth = ref<number>(window.innerWidth)
const mobileMenuState = ref<'active' | 'inactive'>('inactive')
const isMobileMenuOpen = computed(() => mobileMenuState.value === 'active')

function toggleMobileMenuState() {
  mobileMenuState.value = isMobileMenuOpen.value ? 'inactive' : 'active'
}

function closeMobileMenu() {
  mobileMenuState.value = 'inactive'
}

function onMenuClick(event: MouseEvent) {
  if (windowWidth.value > MOBILE_NAV_MAX) return
  const target = event.target
  if (target instanceof Element && target.closest('a')) closeMobileMenu()
}

function focusMenuTrigger() {
  nextTick(() => {
    document.querySelector<HTMLButtonElement>('.mobile-menu-trigger')?.focus()
  })
}

function handleResize() {
  windowWidth.value = window.innerWidth
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu()
    focusMenuTrigger()
  }
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})

watch(isMobileMenuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

watch(
  () => route.path,
  () => {
    closeMobileMenu()
  }
)

watch(windowWidth, (width) => {
  if (width > MOBILE_NAV_MAX) closeMobileMenu()
})
</script>

<template>
  <nav class="in-page-navbar" :class="{ 'menu-open': isMobileMenuOpen }">
    <TheMobileMenuTrig
      v-if="windowWidth <= MOBILE_NAV_MAX"
      :state="mobileMenuState"
      @click.prevent="toggleMobileMenuState"
    />
    <button
      v-if="windowWidth <= MOBILE_NAV_MAX"
      type="button"
      class="nav-scrim"
      :class="{ active: isMobileMenuOpen }"
      aria-label="Close menu"
      :tabindex="isMobileMenuOpen ? 0 : -1"
      @click="closeMobileMenu"
    />
    <ul
      id="site-menu"
      class="in-page-navbar-items"
      :class="{ active: isMobileMenuOpen }"
      :aria-hidden="windowWidth <= MOBILE_NAV_MAX && !isMobileMenuOpen"
      @click="onMenuClick"
    >
      <li v-for="navItem in navButtons" :key="navItem.id">
        <NavButton :navItem="navItem" :state="isActive(navItem.path) ? 'active' : 'inactive'" />
      </li>
    </ul>
  </nav>
</template>

<style scoped lang="scss">
@use '@/assets/_variables.scss' as vars;
@use '@/assets/_grid.scss' as gridvars;

nav.in-page-navbar {
  padding: 0;
  display: flex;
  flex-direction: row;
  align-items: center;
  align-content: center;
  justify-content: flex-end;
  flex: 1 1 auto;
  flex-wrap: nowrap;
  gap: vars.$gapM;
  margin-left: auto;

  @media screen and (max-width: gridvars.$lg-breakpoint) {
    flex: 1 1 100%;
    margin-left: 0;
    justify-content: flex-start;
  }

  @media screen and (max-width: gridvars.$sm-breakpoint) {
    position: absolute;
    inset: 0;
    flex: none;
    width: auto;
    height: auto;
    margin: 0;
    pointer-events: none;

    :deep(.mobile-menu-trigger) {
      pointer-events: auto;
      position: absolute;
      top: vars.$gapM;
      right: vars.$gapS;
      z-index: 100;
    }

    &.menu-open :deep(.mobile-menu-trigger) {
      position: fixed;
    }
  }

  .nav-scrim {
    display: none;
  }

  ul.in-page-navbar-items {
    list-style: none;
    flex: 0 1 100%;
    margin: 0 0 0 auto;
    padding: 0;
    display: flex;
    flex-direction: row;
    align-items: flex-end;
    align-content: flex-end;
    justify-content: flex-end;
    flex-wrap: nowrap;
    gap: vars.$gapS;

    @media screen and (max-width: gridvars.$lg-breakpoint) {
      flex: 0 1 auto;
      justify-content: flex-start;
      margin: 0;
    }

    @media screen and (max-width: gridvars.$sm-breakpoint) {
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      left: auto;
      z-index: 90;
      width: min(20rem, 86vw);
      margin: 0;
      padding: 96px vars.$gapM vars.$gapL;
      flex: none;
      flex-direction: column;
      align-items: stretch;
      justify-content: flex-start;
      gap: 8px;
      background-color: vars.$green-darker;
      color: vars.$white;
      box-shadow: -20px 0 48px rgba(12, 18, 15, 0.45);
      transform: translateX(100%);
      visibility: hidden;
      pointer-events: none;
      overflow-y: auto;
      transition:
        transform 0.28s ease,
        visibility 0s linear 0.28s;

      &.active {
        transform: translateX(0);
        visibility: visible;
        pointer-events: auto;
        transition:
          transform 0.28s ease,
          visibility 0s linear 0s;
      }
    }

    & > li {
      flex: 0 0 auto;
      margin: 0;
      padding: 0;
      @media screen and (max-width: gridvars.$sm-breakpoint) {
        flex: 0 0 auto;
        width: 100%;
      }
    }
  }

  @media screen and (max-width: gridvars.$sm-breakpoint) {
    .nav-scrim {
      display: block;
      position: fixed;
      inset: 0;
      z-index: 80;
      margin: 0;
      padding: 0;
      border: 0;
      background-color: rgba(12, 18, 15, 0.68);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      cursor: pointer;
      transition:
        opacity 0.28s ease,
        visibility 0s linear 0.28s;

      &.active {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
        transition:
          opacity 0.28s ease,
          visibility 0s linear 0s;
      }
    }
  }
}
</style>
