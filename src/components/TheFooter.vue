<script setup lang="ts">
import BaseLogo from './BaseLogo.vue'
defineProps<{
  notice: string
}>()
</script>

<template>
  <footer>
    <div class="footer-inner">
      <div class="notice">
        <a
          class="linkedin"
          href="https://www.linkedin.com/in/roryhurlburt/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="fa-brands fa-linkedin" aria-hidden="true"></i>
          LinkedIn
        </a>
        {{ notice }}
      </div>
      <div class="watermark"><BaseLogo /></div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
@use '@/assets/_variables.scss' as vars;
@use '@/assets/_grid.scss' as gridvars;
@use '@/assets/_mixins.scss' as mixins;

footer {
  background-color: vars.$green-darker;
  color: vars.$white;
  padding: vars.$gapL 0;

  .footer-inner {
    @include mixins.outer-wrap;
    padding: 0 vars.$gapL;
    display: flex;
    flex-direction: row;
    align-items: flex-end;
    align-content: center;
    justify-content: center;
    gap: vars.$gapL;

    @media screen and (max-width: gridvars.$lg-breakpoint) {
      flex-direction: column;
      align-items: flex-start;
      align-content: flex-start;
      justify-content: flex-start;
      gap: vars.$gapM;
      padding: 0 vars.$gapM;
    }

    @media screen and (max-width: gridvars.$md-breakpoint) {
      flex-direction: column;
      align-items: flex-start;
      align-content: flex-start;
      justify-content: flex-start;
      gap: vars.$gapM;
      padding: 0 vars.$gapS;
    }

    .notice {
      flex: 0 0 50%;
      @media screen and (max-width: gridvars.$lg-breakpoint) {
        flex: 0 0 100%;
        order: 1;
      }
    }

    a.linkedin {
      display: flex;
      width: fit-content;
      align-items: center;
      gap: 8px;
      margin-bottom: vars.$gapS;
      font-family: vars.$font-rubik;
      font-size: 14px;
      letter-spacing: 0.08em;
      text-transform: uppercase;

      i {
        font-size: 18px;
      }
    }

    .watermark {
      flex: 0 0 64px;
      margin-left: auto;
      @media screen and (max-width: gridvars.$lg-breakpoint) {
        margin-left: 0;
        flex: 0 0 100%;
        width: 60px;
        order: 0;
      }
    }
  }
}
</style>
