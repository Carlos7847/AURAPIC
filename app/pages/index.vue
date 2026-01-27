<script setup lang="ts">
/**
 * Landing Page - AuraPic
 *
 * Esta página compone las secciones de landing usando componentes modulares.
 * Toda la lógica y estilos están encapsulados en sus respectivos componentes.
 */

definePageMeta({
  layout: "landing",
});

useHead({
  title: "AuraPic — Industrial AI Photography",
});

useSeoMeta({
  description:
    "Transform product photos instantly with high-precision neural rendering. Engineered for solid results.",
  ogTitle: "AuraPic — Industrial AI Photography",
  ogDescription:
    "Eliminate studio friction. Process thousands of SKUs in minutes.",
  ogImage: "/og-image.png",
  twitterCard: "summary_large_image",
});
</script>

<template>
  <div>
    <LandingHero />
    <LandingSlider />
    <LandingFeatures />
    <LandingHowItWorks />
    <LandingPricing />
    <LandingCta />
  </div>
</template>
