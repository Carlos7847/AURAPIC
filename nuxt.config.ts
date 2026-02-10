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
    "@nuxt/fonts",
  ],

  devtools: {
    enabled: true,
  },

  css: ["~/assets/css/main.css"],

  // SEO configuration
  site: {
    url: "https://aurapic.com",
    name: "AuraPic",
    description:
      "Transforma tus fotos de producto con IA. Resultados profesionales en segundos para e-commerce.",
    defaultLocale: "es",
  },

  // Runtime config for API integration
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || "/api/v1",
      wsUrl: process.env.NUXT_PUBLIC_WS_URL || "ws://localhost:3001",
    },
  },

  // Route rules for SSR/prerendering
  routeRules: {
    // Global security headers
    "/**": {
      headers: {
        "X-Frame-Options": "DENY", // Prevent Clickjacking
        "X-Content-Type-Options": "nosniff", // Prevent MIME sniffing
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Strict-Transport-Security": "max-age=31536000; includeSubDomains", // Force HTTPS
      },
    },
    // Public pages - prerender for maximum SEO
    "/": { prerender: true },
    "/pricing": { prerender: true },
    "/terms": { prerender: true },
    "/privacy": { prerender: true },
    // Auth pages - SSR
    "/auth/**": { ssr: true },
    // App pages - SPA mode, no indexing
    "/app/**": { ssr: false },
    // Proxy API requests to backend (fixes mixed content when using ngrok)
    "/api/v1/**": { proxy: "http://localhost:3001/api/v1/**" },
  },

  future: {
    compatibilityVersion: 4,
  },

  // Nuxt 4 compatibility
  compatibilityDate: "2025-01-15",

  // Strip console logs in production
  vite: {
    server: {
      allowedHosts: ["unjestingly-acknowledgeable-jacquelin.ngrok-free.dev"],
    },
    esbuild: {
      drop:
        process.env.NODE_ENV === "production" ? ["console", "debugger"] : [],
    },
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

  // Fonts configuration - Local hosting via @nuxt/fonts
  fonts: {
    families: [
      {
        name: "Inter",
        provider: "google",
        weights: [300, 400, 500, 600, 700, 800, 900],
      },
      {
        name: "Roboto Mono",
        provider: "google",
        weights: [400, 500, 700],
      },
      {
        name: "Material Symbols Outlined",
        provider: "googleicons",
      },
    ],
    defaults: {
      weights: [400],
      styles: ["normal"],
    },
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
});
