<script setup lang="ts">
import type { WorkCard } from '@/types/customTypes'
import BaseButton from './BaseButton.vue'

defineProps<{
  card: WorkCard
}>()
</script>

<template>
  <Transition name="slide">
    <div v-if="card.title != ''" class="column-3 column-md-2 card-wrap">
      <div :class="'card' + ' ' + card.color">
        <div class="card-thumb">
          <picture>
            <!-- Large devices (≥992px) -->
            <source :srcset="card.image.srcset.large" media="(min-width: 992px)" />
            <!-- Medium devices (≥577px and <992px) -->
            <source :srcset="card.image.srcset.medium" media="(min-width: 577px)" />
            <!-- Small devices (<577px) -->
            <source :srcset="card.image.srcset.small" media="(max-width: 576px)" />
            <!-- Default image if none of the above media queries match -->
            <img :src="card.image.src" :alt="card.image.alt" />
          </picture>
          <RouterLink :to="card.link" class="card-thumb-link" :title="card.title"></RouterLink>
        </div>
        <div class="card-content">
          <div class="card-content-inner">
            <div class="card-title">
              <h3>{{ card.title }}</h3>
            </div>
            <div class="card-desc">
              <p>
                {{ card.description }}
              </p>
            </div>
            <div class="card-action">
              <BaseButton title="Learn More" :path="card.link" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
@use '@/assets/_variables.scss' as vars;
@use '@/assets/_grid.scss' as gridvars;

.card-wrap {
  .card {
    position: relative;
    .card-thumb {
      position: relative;
      transition: all 0.32s ease-in-out;

      picture {
        display: block;
        border-radius: 32px;
        margin-bottom: 8px;
        overflow: hidden;
        width: 100%;
        height: auto;
        position: relative;
        img {
          display: block;
          width: 100%;
          height: auto;
        }
      }
      a.card-thumb-link {
        display: block;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
      }
    }

    &.card-deep {
      .card-thumb:before {
        background-color: vars.$green-darker;
      }
    }

    .card-content {
      position: relative;
      transform: skewY(0deg);
      transition: all 1.24s ease-in-out;

      .card-content-inner {
        position: relative;
        background-color: vars.$green-darker;
        padding: vars.$gapM;
        border-radius: 32px;
        z-index: 1;
      }

      .card-title {
        position: relative;
      }

      .card-desc {
        position: relative;
      }

      .card-action {
        position: relative;
      }

      &:after {
        content: ' ';
        display: block;
        z-index: 1;
        position: absolute;
        top: -32px;
        left: 32px;
        width: 224px;
        height: 64px;
        border-radius: 32px;
        background-color: vars.$green-darker;
        @media screen and (max-width: gridvars.$lg-breakpoint) {
          width: 164px;
        }
        @media screen and (max-width: gridvars.$sm-breakpoint) {
          width: 124px;
        }
      }
      &:before {
        content: ' ';
        z-index: -4;
        position: absolute;
        display: block;
        width: 100%;
        height: 100%;
        background-color: vars.$green-lighter;
        bottom: 0px;
        left: 0px;
        border-radius: 32px;
        transform: skewY(-0deg) translateY(-0px);
        transition: all 1.24s ease-in-out;
        transition-delay: 0.24s;
      }
    }
    /* Hover Effects */
    .card-thumb {
      transform: translateY(64px) rotate(0deg);
      z-index: -1;
    }
    &:hover {
      z-index: 1;
      .card-thumb {
        transform: translateY(-16px) rotate(-1deg);
      }
      .card-content {
        transform: skewY(0deg);
      }
      .card-content:before {
        width: 96%;
        transform: skewY(-3deg) translateY(-16px);
      }
    }
  }
}
</style>
