import type { SwipeCoachLanguage, SwipeCoachPage } from '~/data/swipecoach'
import { swipeCoachConfig, swipeCoachLanguages, swipeCoachPath } from '~/data/swipecoach'

const site = 'https://www.hillger.net'

export function useSwipeCoachHead(
  language: Ref<SwipeCoachLanguage> | ComputedRef<SwipeCoachLanguage>,
  page: SwipeCoachPage,
  meta: ComputedRef<{ title: string; description: string }>,
) {
  const canonicalUrl = computed(() => `${site}${swipeCoachPath(language.value, page)}`)
  const locale = computed(() => swipeCoachLanguages.find(item => item.code === language.value)?.locale ?? 'de-DE')
  const imageUrl = computed(() => `${site}/swipecoach/${language.value}/share.jpg`)

  useSeoMeta({
    title: () => meta.value.title,
    description: () => meta.value.description,
    ogType: 'website',
    ogTitle: () => meta.value.title,
    ogDescription: () => meta.value.description,
    ogUrl: () => canonicalUrl.value,
    ogImage: () => imageUrl.value,
    ogSiteName: 'Marco Hillger',
    ogLocale: () => locale.value.replace('-', '_'),
    twitterCard: 'summary_large_image',
    twitterTitle: () => meta.value.title,
    twitterDescription: () => meta.value.description,
    twitterImage: () => imageUrl.value,
  })

  useHead(() => ({
    htmlAttrs: { lang: locale.value },
    meta: [{ name: 'theme-color', content: '#007a91' }],
    link: [
      { rel: 'canonical', href: canonicalUrl.value },
      ...swipeCoachLanguages.map(item => ({
        rel: 'alternate',
        hreflang: item.locale,
        href: `${site}${swipeCoachPath(item.code, page)}`,
      })),
      { rel: 'alternate', hreflang: 'x-default', href: `${site}${swipeCoachPath('en', page)}` },
    ],
    script: page === 'product'
      ? [{
          key: 'swipecoach-software-application',
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: swipeCoachConfig.name,
            applicationCategory: 'EducationalApplication',
            operatingSystem: 'iOS 18+, iPadOS 18+',
            description: meta.value.description,
            url: canonicalUrl.value,
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
            author: { '@type': 'Person', name: swipeCoachConfig.owner },
            inLanguage: swipeCoachLanguages.map(item => item.locale),
          }),
        }]
      : [],
  }))
}
