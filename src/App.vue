<script setup lang="ts">
// Types
import type { SocialItem } from './types/customTypes'

// Components
import TheHeader from './components/TheHeader.vue'
import TheNavbar from './components/TheNavbar.vue'
import TheFooter from './components/TheFooter.vue'

// Fonts
import '@fontsource/platypi'
import '@fontsource/rubik'
import '@fontsource/bebas-neue'
import '@fontsource/outfit'

/*
function onRory() {
  alert('toot')
}
*/

// Social Links
const socialItems: SocialItem[] = [
  {
    title: 'LinkedIn',
    icon: 'fa-brands fa-linkedin',
    path: 'https://www.linkedin.com/in/roryhurlburt/'
  },
  {
    title: 'Github',
    icon: 'fa-brands fa-github',
    path: 'https://github.com/SpatialAnomaly'
  }
]

// TODO
/*

Explore Nuxt
Nuxt, SSR Server Side Rendering

*/
</script>

<template>
  <TheHeader
    altTxt="Rory Hurlburt - Some Title Blah"
    wordMarkHeading="Rory Hurlburt"
    wordMarkSubheading="Some Kind of Subheading"
    :socials="socialItems"
  />

  <TheNavbar />
  <main id="app-content">
    <router-view v-slot="{ Component, route }">
      <Transition name="fade" mode="out-in">
        <section class="content" :key="route.path">
          <component :is="Component" />
        </section>
      </Transition>
    </router-view>
  </main>
  <TheFooter
    notice="lorem ipsum sit dolar lorem ipsum sit dolar lorem ipsum sit dolar lorem ipsum sit dolar lorem ipsum sit dolar lorem ipsum sit dolar lorem ipsum sit dolar "
  />
</template>

<style scoped lang="scss">
@use '@/assets/_variables.scss' as vars;
@use '@/assets/_mixins.scss' as mixins;

#app-content {
  min-height: 70vh;
}

.content {
  padding: vars.$gapL 0;
  transition: all 0.32s linear;
}

.fade-enter-active {
  opacity: 1;
}

.fade-leave-active {
  opacity: 0;
}

.fade-enter-from {
  opacity: 0;
}

.fade-leave-to {
  opacity: 0;
}

.style-brute {
  .content {
    transition: none;
  }
}

.style-skue {
  .content {
    transition: all 0.16s linear;
  }
}
</style>
