<script setup lang="ts">
// Components
import TheHeader from './components/TheHeader.vue'
import TheFooter from './components/TheFooter.vue'

// Fonts
import '@fontsource/platypi'
import '@fontsource/rubik'
import '@fontsource/rubik/400-italic.css'

/*
function onRory() {
  alert('toot')
}
*/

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
    wordMarkSubheading="Principal UX/UI Designer & Digital Experience Architect"
  />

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
    notice="Based in Western Massachusetts (EST) • Open to US Remote Roles • Client and employer work shown for portfolio purposes; all trademarks belong to their respective owners."
  />
</template>

<style scoped lang="scss">
@use '@/assets/_variables.scss' as vars;
@use '@/assets/_mixins.scss' as mixins;

#app-content {
  min-height: 70vh;
}

.content {
  padding: 0 0 vars.$gapL 0;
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
</style>
