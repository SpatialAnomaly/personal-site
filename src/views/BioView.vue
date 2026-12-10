<script setup lang="ts">
import portraitSrc from '@/assets/bio-portrait.webp'

const portrait = {
  src: portraitSrc,
  alt: 'Portrait of Rory Hurlburt'
}
</script>

<template>
  <div class="container bio">
    <section class="row intro">
      <div class="column-2 column-md-2">
        <figure class="portrait">
          <img :src="portrait.src" :alt="portrait.alt" width="840" height="840" />
        </figure>
      </div>
      <div class="column-4 column-md-2 intro-copy">
        <h1>Hey, I’m Rory.</h1>
        <p class="lede">
          I’ve been building and designing user experiences for digital products for well over 15
          years.
        </p>
      </div>
    </section>

    <section>
      <div class="row">
        <div class="column-6 column-md-4">
          <h2>In my work…</h2>
        </div>
      </div>
      <div class="row">
        <article class="column-2 column-md-4 principle">
          <h3>Brand and UX visual design should be an interwoven experience.</h3>
          <p>
            Users who see a brand cohesively blend into an excellent experience will have a
            positive, memorable impression of who they are doing business with and will come back,
            refer, and recommend.
          </p>
        </article>
        <article class="column-2 column-md-4 principle">
          <h3>Accessibility is not optional.</h3>
          <p>The best designed products are designed for all people to use.</p>
        </article>
        <article class="column-2 column-md-4 principle">
          <h3>User experience does not end with the external end-user.</h3>
          <p>
            Great products are built just as thoughtfully on the inside as they are on the outside.
            Making life easier for the internal teams who manage them matters just as much as the
            external user experience.
          </p>
        </article>
      </div>
    </section>

    <section>
      <div class="row">
        <div class="column-6 column-md-4 story">
          <h2>The story…</h2>
        </div>
      </div>
      <div class="row">
        <div class="column-4 column-md-4 story">
          <p>
            I used to run an independent web agency where I shipped 100+ platforms for B2B, B2C,
            non-profit and beyond. I co-created a multi-tenant K-12 SaaS platform (RediSite). More
            recently I’ve been leading web architecture and executed multi-brand design systems for
            large mission-driven organizations. Balancing hands-on craft with real-world business
            constraints is how I execute my best work.
          </p>
          <p>
            Beyond hands-on architecture, I enjoy mentoring junior designers and content teams. I
            build clear component guardrails, run constructive design critiques with actionable
            feedback, and help teams ship cleaner, more consistent work across the board.
          </p>
        </div>
      </div>
    </section>

    <section>
      <div class="row">
        <div class="column-6 column-md-4">
          <h2>Looking for my checklist?</h2>
          <p class="kicker">No problemo…</p>
        </div>
      </div>
      <div class="row">
        <div class="column-3 column-md-3">
          <h3>UX &amp; Systems</h3>
          <ul>
            <li>Design Systems</li>
            <li>Design Mentorship &amp; Governance</li>
            <li>Information Architecture</li>
            <li>Conditional Logic Flows</li>
            <li>Wireframing &amp; Prototyping</li>
            <li>WCAG Accessibility</li>
            <li>UX Research & Testing</li>
          </ul>
        </div>
        <div class="column-3 column-md-3">
          <h3>Visual &amp; Brand Craft</h3>
          <ul>
            <li>UI Design</li>
            <li>Typographic Systems</li>
            <li>Custom Iconography &amp; Vector Illustration</li>
            <li>Brand-to-UI Translation</li>
          </ul>
        </div>
        <div class="column-3 column-md-3">
          <h3>Tools &amp; Stack</h3>
          <ul>
            <li>Figma (Auto-Layout, Variables/Tokens)</li>
            <li>HTML/CSS</li>
            <li>Modern CMS Architecture</li>
            <li>Cross-Functional Product Delivery</li>
          </ul>
        </div>
        <div class="column-3 column-md-3">
          <h3>AI-Assisted Workflow</h3>
          <ul>
            <li>Rapid Interactive Prototyping</li>
            <li>Design System Iteration, Governance & Cleanup</li>
            <li>Spec & Requirements Generation and Documentation</li>
            <li>UX Research & Testing</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="row">
      <div class="column-4 column-md-4 story">
        <h2>But wait! There’s more…</h2>
        <p>
          I have also worked as a full stack developer for many years, although I've always had the
          heart of a creative which has kept me user-first in my approach. This has given me
          valuable insight and perspective into designing fantastic products for external and
          internal end-users.
        </p>
        <p>
          Outside of my professional UX work, you can find me hiking on trails around Western
          Massachusetts, cooking, illustrating fantasy art, DMing D&amp;D campaigns, listening to
          music (the heavier, the better), or lately… surviving and rebuilding in the video game
          <em>Enshrouded</em>.
        </p>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
@use '@/assets/_variables.scss' as vars;
@use '@/assets/_grid.scss' as gridvars;

.bio {
  section + section {
    margin-top: vars.$gapX;

    @media screen and (max-width: gridvars.$lg-breakpoint) {
      margin-top: vars.$gapL;
    }

    @media screen and (max-width: gridvars.$sm-breakpoint) {
      margin-top: vars.$gapM;
    }
  }

  h2 {
    margin-bottom: vars.$gapS;
  }

  .row + .row {
    margin-top: vars.$gapM;
  }
}

.intro-copy {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;

  h1 {
    margin-bottom: vars.$gapS;
  }
}

.lede {
  font-family: vars.$font-platypi;
  font-size: vars.$font-size-h5;
  line-height: 1.4;
  margin-bottom: 0;
  max-width: 18em;
}

.portrait {
  margin: 0;

  img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 12px;
    background-color: vars.$green-darker;
  }

  @media screen and (max-width: gridvars.$sm-breakpoint) {
    max-width: 240px;
  }
}

.principle {
  background-color: vars.$green-darker;
  border-radius: 12px;
  padding: vars.$gapM;

  h3 {
    font-size: vars.$font-size-h5;
    line-height: 1.35;
    margin-bottom: vars.$gapS;
  }

  p {
    margin-bottom: 0;
  }
}

.kicker {
  font-family: vars.$font-platypi;
  font-size: vars.$font-size-h5;
  line-height: 1.3;
  color: vars.$green-warm;
  margin-bottom: 0;
}

.story p:last-child {
  margin-bottom: 0;
}

ul {
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;

  li {
    position: relative;
    padding-left: 18px;
    line-height: 1.45;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0.55em;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background-color: vars.$green-warm;
    }
  }
}
</style>
