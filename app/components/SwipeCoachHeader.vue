<script setup lang="ts">
import type { SwipeCoachLanguage, SwipeCoachPage } from '~/data/swipecoach'
import { swipeCoachLanguages, swipeCoachPath, swipeCoachSharedCopy } from '~/data/swipecoach'

const props = defineProps<{ language: SwipeCoachLanguage; page: SwipeCoachPage }>()
const copy = computed(() => swipeCoachSharedCopy[props.language])
</script>

<template>
  <header class="sc-header">
    <div class="sc-shell sc-header__inner">
      <NuxtLink :to="swipeCoachPath(language)" class="sc-brand">
        <img src="/swipecoach/icon.webp" alt="" width="44" height="44">
        <span>SwipeCoach</span>
      </NuxtLink>

      <nav class="sc-nav" aria-label="SwipeCoach">
        <a :href="`${swipeCoachPath(language)}#support`">{{ copy.nav.support }}</a>
        <NuxtLink :to="swipeCoachPath(language, 'privacy')" :aria-current="page === 'privacy' ? 'page' : undefined">{{ copy.nav.privacy }}</NuxtLink>
      </nav>

      <nav class="sc-languages" :aria-label="copy.languageLabel">
        <NuxtLink
          v-for="item in swipeCoachLanguages"
          :key="item.code"
          :to="swipeCoachPath(item.code, page)"
          :lang="item.locale"
          :hreflang="item.locale"
          :aria-current="item.code === language ? 'page' : undefined"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>
    </div>
  </header>
</template>
