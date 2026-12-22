<script setup lang="ts">
import type { SwipeCoachLanguage } from '~/data/swipecoach'
import { swipeCoachConfig, swipeCoachPath, swipeCoachPrivacyCopy, swipeCoachSharedCopy } from '~/data/swipecoach'

const props = defineProps<{ language: SwipeCoachLanguage }>()
const language = toRef(props, 'language')
const copy = computed(() => swipeCoachPrivacyCopy[language.value])
const shared = computed(() => swipeCoachSharedCopy[language.value])

useSwipeCoachHead(language, 'privacy', computed(() => copy.value.meta))
</script>

<template>
  <div class="swipecoach-page">
    <a class="sc-skip" href="#swipecoach-main">{{ shared.skipLabel }}</a>
    <SwipeCoachHeader :language="language" page="privacy" />

    <main id="swipecoach-main">
      <section class="sc-hero sc-hero--text">
        <div class="sc-shell sc-text">
          <NuxtLink :to="swipeCoachPath(language)" class="sc-back"><Icon name="heroicons:arrow-left" aria-hidden="true" />{{ copy.back }}</NuxtLink>
          <h1>{{ copy.title }}</h1>
          <p class="sc-hero__lead">{{ copy.intro }}</p>
          <p class="sc-hero__facts">{{ copy.updated }}</p>
        </div>
      </section>

      <section class="sc-section">
        <div class="sc-shell sc-text sc-policy">
          <article v-for="section in copy.sections" :key="section.title">
            <h2>{{ section.title }}</h2>
            <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
          </article>
          <div class="sc-contact">
            <h2>{{ copy.contactTitle }}</h2>
            <p>{{ copy.contactText }}</p>
            <a class="sc-link" :href="`mailto:${swipeCoachConfig.contact}`">{{ swipeCoachConfig.contact }}</a>
          </div>
        </div>
      </section>
    </main>

    <SwipeCoachFooter :language="language" />
  </div>
</template>
