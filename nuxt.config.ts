// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    "@nuxt/eslint",
    "@nuxt/ui",
    "@vueuse/nuxt",
    "@pinia/nuxt",
    "@nuxt/image",
    "@nuxtjs/i18n",
    "@nuxtjs/seo",
  ],

  devtools: {
    enabled: true,
  },

  css: ["~/assets/css/main.css"],

  // Runtime config for API integration
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || "http://localhost:3001",
    },
  },

  // SEO configuration
  site: {
    url: "https://aurapic.com",
    name: "AuraPic",
    description:
      "Transforma tus fotos de producto con IA. Resultados profesionales en segundos para e-commerce.",
    defaultLocale: "es",
  },

  // i18n configuration
  i18n: {
    strategy: "prefix_except_default",
    defaultLocale: "es",
    locales: [
      { code: "es", language: "es-ES", name: "Español", file: "es.json" },
      { code: "en", language: "en-US", name: "English", file: "en.json" },
    ],
    langDir: "../i18n/locales",
  },

  // Route rules for SSR/prerendering
  routeRules: {
    // Public pages - prerender for maximum SEO
    "/": { prerender: true },
    "/pricing": { prerender: true },
    "/terms": { prerender: true },
    "/privacy": { prerender: true },
    // Auth pages - SSR
    "/auth/**": { ssr: true },
    // App pages - SPA mode, no indexing
    "/app/**": { ssr: false },
  },

  // Image optimization
  image: {
    quality: 80,
    format: ["webp", "avif", "jpg"],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      "2xl": 1536,
    },
  },

  // Nuxt 4 compatibility
  compatibilityDate: "2025-01-15",

  future: {
    compatibilityVersion: 4,
  },

  // TypeScript
  typescript: {
    strict: true,
  },

  // ESLint
  eslint: {
    config: {
      stylistic: {
        commaDangle: "never",
        braceStyle: "1tbs",
      },
    },
  },
});
