<script setup lang="ts">
import type { SwipeCoachLanguage } from '~/data/swipecoach'
import { swipeCoachConfig, swipeCoachPath, swipeCoachSharedCopy } from '~/data/swipecoach'

const props = defineProps<{ language: SwipeCoachLanguage }>()
const copy = computed(() => swipeCoachSharedCopy[props.language])
</script>

<template>
  <footer class="sc-footer">
    <div class="sc-shell sc-footer__grid">
      <div>
        <strong>SwipeCoach</strong>
        <span>{{ swipeCoachConfig.copyright }}</span>
        <NuxtLink to="/" :aria-label="copy.homeLabel">hillger.net</NuxtLink>
      </div>
      <nav aria-label="SwipeCoach">
        <NuxtLink :to="swipeCoachPath(language)">{{ copy.nav.product }}</NuxtLink>
        <a :href="`${swipeCoachPath(language)}#support`">{{ copy.nav.support }}</a>
        <NuxtLink :to="swipeCoachPath(language, 'privacy')">{{ copy.nav.privacy }}</NuxtLink>
      </nav>
      <div>
        <span>{{ copy.legal }}</span>
        <strong>{{ swipeCoachConfig.owner }}</strong>
        <a :href="`mailto:${swipeCoachConfig.contact}`">{{ swipeCoachConfig.contact }}</a>
      </div>
    </div>
  </footer>
</template>
