<script lang="ts">
type NarrowCard = {
  el: HTMLElement
  setActive: (active: boolean) => void
}

const NARROW_QUERY = '(max-width: 576px)'
const ENTER_DELAY_MS = 120

const narrowCards = new Set<NarrowCard>()
let activeCard: NarrowCard | null = null
let pendingCard: NarrowCard | null = null
let enterTimer: number | null = null
let narrowMedia: MediaQueryList | null = null
let cardObserver: IntersectionObserver | null = null
let loadScrollY = 0
let openedWithScroll = false

function clearEnterTimer() {
  if (enterTimer === null) return
  window.clearTimeout(enterTimer)
  enterTimer = null
}

function isFullyInView(el: HTMLElement) {
  const rect = el.getBoundingClientRect()
  if (rect.width <= 0 || rect.height <= 0) return false

  return (
    rect.top >= -1 &&
    rect.left >= -1 &&
    rect.bottom <= window.innerHeight + 1 &&
    rect.right <= window.innerWidth + 1
  )
}

function topmostCard(requireFullView: boolean) {
  let winner: NarrowCard | null = null
  let winnerTop = Infinity

  for (const card of narrowCards) {
    if (requireFullView && !isFullyInView(card.el)) continue
    const top = card.el.getBoundingClientRect().top
    if (top < winnerTop) {
      winner = card
      winnerTop = top
    }
  }

  return winner
}

function loadCandidate() {
  let winner: NarrowCard | null = null
  let winnerTop = Infinity

  for (const card of narrowCards) {
    const rect = card.el.getBoundingClientRect()
    const onScreen = rect.bottom > 0 && rect.top < window.innerHeight
    if (!onScreen || rect.top >= winnerTop) continue
    winner = card
    winnerTop = rect.top
  }

  return winner
}

function currentCandidate() {
  // On load the first visible card plays even if its bottom sits just past the fold.
  // After the viewer scrolls, only a fully visible card can hold the effect.
  if (!openedWithScroll) return loadCandidate()
  return topmostCard(true)
}

function deactivateCard() {
  activeCard?.setActive(false)
  activeCard = null
}

function syncNarrowCards() {
  if (!narrowMedia?.matches) {
    clearEnterTimer()
    pendingCard = null
    deactivateCard()
    return
  }

  const next = currentCandidate()

  if (next === activeCard) {
    clearEnterTimer()
    pendingCard = null
    return
  }

  if (next && next === pendingCard && enterTimer !== null) return

  clearEnterTimer()
  deactivateCard()
  pendingCard = next
  if (!next) return

  enterTimer = window.setTimeout(() => {
    enterTimer = null
    if (!narrowMedia?.matches || currentCandidate() !== pendingCard || !pendingCard) {
      pendingCard = null
      syncNarrowCards()
      return
    }

    pendingCard.setActive(true)
    activeCard = pendingCard
    pendingCard = null
  }, ENTER_DELAY_MS)
}

function onScroll() {
  if (!openedWithScroll && Math.abs(window.scrollY - loadScrollY) > 2) openedWithScroll = true
  syncNarrowCards()
}

function watchNarrowCards() {
  if (cardObserver) return

  loadScrollY = window.scrollY
  narrowMedia = window.matchMedia(NARROW_QUERY)
  cardObserver = new IntersectionObserver(syncNarrowCards, { threshold: [0, 1] })
  narrowMedia.addEventListener('change', syncNarrowCards)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', syncNarrowCards)
}

function registerNarrowCard(card: NarrowCard) {
  narrowCards.add(card)
  watchNarrowCards()
  cardObserver?.observe(card.el)
  syncNarrowCards()
}

function unregisterNarrowCard(card: NarrowCard) {
  cardObserver?.unobserve(card.el)
  narrowCards.delete(card)
  if (activeCard === card) {
    card.setActive(false)
    activeCard = null
  }
  if (pendingCard === card) {
    clearEnterTimer()
    pendingCard = null
  }
  syncNarrowCards()
}
</script>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { WorkCard } from '@/types/customTypes'
import BaseButton from './BaseButton.vue'

defineProps<{
  card: WorkCard
}>()

const cardEl = ref<HTMLElement | null>(null)
const isInview = ref(false)

let registration: NarrowCard | null = null

onMounted(() => {
  const el = cardEl.value
  if (!el) return

  registration = {
    el,
    setActive(active) {
      isInview.value = active
    }
  }
  registerNarrowCard(registration)
})

onBeforeUnmount(() => {
  if (!registration) return
  unregisterNarrowCard(registration)
  registration = null
})
</script>

<template>
  <Transition name="slide">
    <div v-if="card.title != ''" class="column-3 column-md-2 card-wrap">
      <div ref="cardEl" :class="['card', card.color, { 'is-inview': isInview }]">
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
        width: 96%;
        left: 2%;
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

      &:before {
        content: ' ';
        display: block;
        z-index: -1;
        position: absolute;
        top: -32px;
        left: 32px;
        width: 184px;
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

      &:after {
        content: ' ';
        display: block;
        z-index: -1;
        position: absolute;
        bottom: 0;
        left: 0;
        width: 92%;
        height: 92%;
        background-color: vars.$green-lighter;
        border-radius: 32px;
        transform: skewX(-0deg) translateX(-0px);
        transition: all 0.32s ease-in-out;
      }
    }
    /* Hover Effects */
    .card-thumb {
      transform: translateY(64px) rotate(0deg);
      z-index: -1;
    }

    @mixin card-active {
      z-index: 1;
      .card-thumb {
        transform: translateY(-8px) rotate(-1deg);
      }
      .card-content:after {
        height: 86%;
        width: 50%;
        transform: skewX(6deg) translateX(-8px);
      }
    }

    &:hover,
    &.is-inview {
      @include card-active;
    }
  }
}
</style>
