<script setup lang="ts">
import type { SwipeCoachLanguage } from '~/data/swipecoach'
import { swipeCoachConfig, swipeCoachProductCopy, swipeCoachSharedCopy } from '~/data/swipecoach'

const props = defineProps<{ language: SwipeCoachLanguage }>()
const language = toRef(props, 'language')
const copy = computed(() => swipeCoachProductCopy[language.value])
const shared = computed(() => swipeCoachSharedCopy[language.value])
const pictures = ['trace', 'recall', 'miss']
const picture = (name: string) => `/swipecoach/${language.value}/${name}.webp`

useSwipeCoachHead(language, 'product', computed(() => copy.value.meta))
</script>

<template>
  <div class="swipecoach-page">
    <a class="sc-skip" href="#swipecoach-main">{{ shared.skipLabel }}</a>
    <SwipeCoachHeader :language="language" page="product" />

    <main id="swipecoach-main">
      <section class="sc-hero">
        <svg class="sc-hero__line" viewBox="0 0 1440 760" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
          <path d="M-60 690C240 770 420 560 640 610S900 740 1080 470 1290 130 1500 210" />
        </svg>
        <div class="sc-shell sc-hero__grid">
          <div>
            <h1>{{ copy.hero.title[0] }}<br><em>{{ copy.hero.title[1] }}</em></h1>
            <p class="sc-hero__lead">{{ copy.hero.lead }}</p>
            <a v-if="swipeCoachConfig.appStoreAvailable" class="sc-button" :href="swipeCoachConfig.appStoreUrl">
              <Icon name="simple-icons:apple" aria-hidden="true" />{{ copy.hero.store }}
            </a>
            <span v-else class="sc-button"><Icon name="simple-icons:apple" aria-hidden="true" />{{ copy.hero.comingSoon }}</span>
            <p class="sc-hero__facts">{{ copy.hero.facts }}</p>
          </div>
          <figure class="sc-phone">
            <img :src="picture('trace')" :alt="copy.hero.imageAlt" width="660" height="1434" fetchpriority="high">
          </figure>
        </div>
      </section>

      <section class="sc-section">
        <div class="sc-shell">
          <h2>{{ copy.steps.title }}</h2>
          <ol class="sc-steps">
            <li v-for="(step, index) in copy.steps.items" :key="step.title">
              <figure class="sc-phone sc-phone--cropped">
                <img :src="picture(pictures[index]!)" :alt="copy.steps.imageAlts[index]" width="660" height="1434" loading="lazy">
              </figure>
              <h3>{{ step.title }}</h3>
              <p>{{ step.text }}</p>
            </li>
          </ol>
        </div>
      </section>

      <section class="sc-section sc-section--honey">
        <div class="sc-shell">
          <h2>{{ copy.facts.title }}</h2>
          <dl class="sc-facts">
            <div v-for="fact in copy.facts.items" :key="fact.title">
              <dt>{{ fact.title }}</dt>
              <dd>{{ fact.text }}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section class="sc-section sc-section--mist">
        <div class="sc-shell sc-keyboard">
          <img src="/swipecoach/typewhisper.webp" alt="" width="120" height="120" loading="lazy">
          <div>
            <h2>{{ copy.keyboard.title }}</h2>
            <p v-for="paragraph in copy.keyboard.paragraphs" :key="paragraph">{{ paragraph }}</p>
            <a class="sc-link" :href="swipeCoachConfig.typeWhisperUrl">{{ copy.keyboard.link }}</a>
          </div>
        </div>
      </section>

      <section id="support" class="sc-section">
        <div class="sc-shell sc-support">
          <h2>{{ copy.support.title }}</h2>
          <div>
            <article v-for="item in copy.support.items" :key="item.title">
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </article>
            <div class="sc-contact">
              <h3>{{ copy.support.contactTitle }}</h3>
              <p>{{ copy.support.contactText }}</p>
              <a class="sc-link" :href="`mailto:${swipeCoachConfig.contact}`">{{ swipeCoachConfig.contact }}</a>
            </div>
          </div>
        </div>
      </section>
    </main>

    <SwipeCoachFooter :language="language" />
  </div>
</template>
