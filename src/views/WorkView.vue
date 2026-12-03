<script setup lang="ts">
import BaseCard from '../components/BaseCard.vue'
import { workCards } from '@/data/work'
</script>

<template>
  <div class="container">
    <div class="row">
      <div class="column-6 column-md-6">
        <h1>Work</h1>
      </div>
    </div>
    <div class="row">
      <BaseCard v-for="card in workCards" :key="card.slug" :card="card" />
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
