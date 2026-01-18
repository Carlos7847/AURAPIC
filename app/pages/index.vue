<script setup lang="ts">
const { t } = useI18n()

// SEO Meta Tags
useSeoMeta({
  title: t('meta.title'),
  description: t('meta.description'),
  ogTitle: t('meta.title'),
  ogDescription: t('meta.description'),
  ogImage: '/og-image.jpg',
  ogType: 'website',
  twitterCard: 'summary_large_image'
})

// JSON-LD structured data
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'AuraPic',
      applicationCategory: 'PhotographyApplication',
      operatingSystem: 'Web',
      description: 'AI-powered product photo enhancement for e-commerce',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.8',
        ratingCount: '1520'
      }
    })
  }]
})
</script>

<template>
  <div>
    <!-- Hero Section -->
    <LandingHeroSection />

    <!-- Features Section -->
    <LandingFeaturesSection />

    <!-- How It Works Section -->
    <LandingHowItWorksSection />

    <!-- Pricing Section -->
    <LandingPricingSection />

    <!-- CTA Section -->
    <LandingCtaSection />
  </div>
</template>
