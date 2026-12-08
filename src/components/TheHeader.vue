<script setup lang="ts">
import BaseLogo from './BaseLogo.vue'
import TheNavbar from './TheNavbar.vue'

defineProps<{
  altTxt: string
  wordMarkHeading: string
  wordMarkSubheading: string
}>()

//console.log('hello')

//const showPeople = ref(false)

//const emit = defineEmits(['rory'])
/*
function handleClick() {
  showPeople.value = !showPeople.value
  emit('rory')
} */
</script>

<template>
  <header>
    <RouterLink to="/work" class="logo">
      <div class="glyph" aria-hidden="true"><BaseLogo /></div>
      <div class="wordmarks">
        <div class="wordmark-heading">{{ wordMarkHeading }}</div>
        <div class="wordmark-subheading">{{ wordMarkSubheading }}</div>
      </div>
    </RouterLink>
    <TheNavbar />
    <!--
      <div v-if="showPeople">
        <p class="lead" v-for="person in people" :key="person">
          {{ person }}
        </p>
      </div>

      <p><a href="#" class="button" @click="handleClick()">Toggle</a></p>
      -->
  </header>
</template>

<style scoped lang="scss">
@use '@/assets/_variables.scss' as vars;
@use '@/assets/_grid.scss' as gridvars;
@use '@/assets/_mixins.scss' as mixins;

header {
  position: relative;
  padding: vars.$gapL;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  align-content: center;
  justify-content: space-between;
  gap: vars.$gapM;
  @include mixins.outer-wrap;

  @media screen and (max-width: gridvars.$lg-breakpoint) {
    padding: vars.$gapM;
  }

  @media screen and (max-width: gridvars.$sm-breakpoint) {
    padding: vars.$gapS;
  }

  a.logo {
    color: inherit;
    font-weight: inherit;
    text-decoration: none;

    &:hover,
    &:active {
      color: inherit;
    }
  }

  .logo {
    flex: 1 1 280px;
    max-width: 360px;
    min-width: 0;
    display: flex;
    flex-direction: row;
    align-items: center;
    align-content: center;
    justify-content: flex-start;
    gap: vars.$gapS;

    .glyph {
      flex: 0 0 84px;
      picture {
        display: block;
        img {
          display: block;
        }
      }
    }

    .wordmarks {
      flex: 0 1 100%;
      .wordmark-heading {
        font-size: 28px;
        line-height: 36px;
        font-family: vars.$font-platypi;
      }
      .wordmark-subheading {
        font-size: 12px;
        line-height: 16px;
        text-transform: uppercase;
        font-weight: 700;
        font-family: vars.$font-rubik;
        letter-spacing: 0.3em;
      }
    }
  }

  @media screen and (max-width: gridvars.$sm-breakpoint) {
    .logo {
      flex: 1 1 100%;
      max-width: none;
      padding-right: calc(48px + vars.$gapS);
    }
  }

  @media screen and (max-width: vars.$screensS) {
    .logo {
      .glyph {
        flex-basis: calc(84px * 0.855);
        min-width: 0;

        svg {
          display: block;
          width: 100%;
          height: auto;
        }
      }

      .wordmarks .wordmark-heading {
        font-size: calc(28px * 0.855);
        line-height: calc(36px * 0.855);
      }

      .wordmarks .wordmark-subheading {
        font-size: calc(12px * 0.855);
        line-height: calc(16px * 0.855);
      }
    }
  }

  @media screen and (max-width: vars.$screensXS) {
    .logo {
      flex-direction: column;
      align-items: flex-start;

      .glyph {
        flex: 0 0 auto;
        width: calc(84px * 0.855 * 0.9);
      }

      .wordmarks {
        flex: 0 1 auto;
        width: 100%;
      }
    }
  }
}
</style>
