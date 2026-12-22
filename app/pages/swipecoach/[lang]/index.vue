<script setup lang="ts">
import { isSwipeCoachLanguage } from '~/data/swipecoach'

defineI18nRoute(false)

const route = useRoute()
const language = computed(() => {
  const value = Array.isArray(route.params.lang) ? route.params.lang[0] : route.params.lang
  if (!isSwipeCoachLanguage(value) || value === 'de') {
    throw createError({ statusCode: 404, statusMessage: 'Page not found' })
  }
  return value
})
</script>

<template>
  <SwipeCoachProductPage :language="language" />
</template>
