<script setup lang="ts">
import BaseButton from '@/components/BaseButton.vue'
</script>

<template>
  <div class="container">
    <div class="row">
      <div class="column-6 column-md-6">
        <h1>Page not found</h1>
        <p>This address isn’t a page on this site.</p>
        <BaseButton title="Back to work" path="/work" />
      </div>
    </div>
  </div>
</template>
