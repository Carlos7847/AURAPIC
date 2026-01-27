<script setup lang="ts">
const { t, locale, locales, setLocale } = useI18n();
const localePath = useLocalePath();
const { isAuthenticated } = useAuth();

// Available languages
const availableLocales = computed(() => {
  return locales.value.filter((l) => typeof l !== "string");
});

function switchLocale(code: string) {
  setLocale(code as "es" | "en");
}

// Navigation links
const navLinks = [
  { label: "nav.features", href: "/#features" },
  { label: "nav.howItWorks", href: "/#how-it-works" },
  { label: "nav.pricing", href: "/#pricing" },
];

// Mobile menu
const isMobileMenuOpen = ref(false);
</script>

<template>
  <div
    class="min-h-screen text-[var(--text-primary)] relative bg-[var(--bg-app)]"
  >
    <!-- Skip Link -->
    <a href="#main-content" class="skip-link">
      {{ t("accessibility.skipToContent") }}
    </a>

    <!-- Header -->
    <header
      class="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-[var(--border-subtle)] bg-[var(--bg-panel-transparent)] transition-colors duration-300"
    >
      <div class="mx-auto max-w-7xl px-6">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <NuxtLink :to="localePath('/')" class="flex items-center gap-3 group">
            <div
              class="relative w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-shadow"
            >
              <UIcon name="i-lucide-sparkles" class="w-5 h-5 text-white" />
            </div>
            <span class="text-xl font-semibold tracking-tight">
              <span class="text-[var(--text-primary)]">Aura</span
              ><span class="text-gradient">Pic</span>
            </span>
          </NuxtLink>

          <!-- Desktop Navigation -->
          <nav class="hidden md:flex items-center gap-1">
            <NuxtLink
              v-for="link in navLinks"
              :key="link.href"
              :to="link.href"
              class="px-4 py-2 text-sm transition-colors rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-app)] hover:text-[var(--text-primary)]"
            >
              {{ t(link.label) }}
            </NuxtLink>
          </nav>

          <!-- Right side actions -->
          <div class="flex items-center gap-4">
            <!-- Color Mode -->
            <UColorModeButton />

            <!-- Language Switcher -->
            <UPopover>
              <UButton
                color="neutral"
                variant="ghost"
                size="sm"
                icon="i-lucide-globe"
              />
              <template #content>
                <div
                  class="p-2 min-w-32 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-panel)] shadow-lg"
                >
                  <button
                    v-for="loc in availableLocales"
                    :key="loc.code"
                    class="w-full px-3 py-2 text-sm text-left rounded-lg transition-colors"
                    :class="
                      locale === loc.code
                        ? 'bg-[var(--bg-app)] text-[var(--text-primary)]'
                        : 'hover:bg-[var(--bg-app)] text-[var(--text-secondary)]'
                    "
                    @click="switchLocale(loc.code)"
                  >
                    {{ loc.name }}
                  </button>
                </div>
              </template>
            </UPopover>

            <!-- Auth buttons -->
            <template v-if="!isAuthenticated">
              <NuxtLink :to="localePath('/auth/login')" class="hidden sm:block">
                <button
                  class="px-4 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  {{ t("nav.login") }}
                </button>
              </NuxtLink>
              <NuxtLink :to="localePath('/auth/register')">
                <button
                  class="px-4 py-2 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-indigo-500 to-indigo-600 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all"
                >
                  {{ t("nav.getStarted") }}
                </button>
              </NuxtLink>
            </template>
            <template v-else>
              <NuxtLink :to="localePath('/app')">
                <button
                  class="px-4 py-2 text-sm font-medium text-white rounded-lg bg-gradient-to-r from-indigo-500 to-indigo-600"
                >
                  {{ t("nav.dashboard") }}
                </button>
              </NuxtLink>
            </template>

            <!-- Mobile menu button -->
            <button
              class="md:hidden p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              @click="isMobileMenuOpen = !isMobileMenuOpen"
            >
              <UIcon
                :name="isMobileMenuOpen ? 'i-lucide-x' : 'i-lucide-menu'"
                class="w-5 h-5"
              />
            </button>
          </div>
        </div>

        <!-- Mobile Menu -->
        <Transition
          enter-active-class="transition duration-200 ease-out"
          enter-from-class="opacity-0 -translate-y-2"
          enter-to-class="opacity-100 translate-y-0"
          leave-active-class="transition duration-150 ease-in"
          leave-from-class="opacity-100 translate-y-0"
          leave-to-class="opacity-0 -translate-y-2"
        >
          <div
            v-if="isMobileMenuOpen"
            class="md:hidden py-4 backdrop-blur-xl border-b border-[var(--border-subtle)] bg-[var(--bg-panel-transparent)]"
          >
            <nav class="flex flex-col gap-1">
              <a
                v-for="link in navLinks"
                :key="link.href"
                :href="link.href"
                class="px-4 py-3 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-app)] rounded-lg transition-colors"
                @click="isMobileMenuOpen = false"
              >
                {{ t(link.label) }}
              </a>
            </nav>
          </div>
        </Transition>
      </div>
    </header>

    <!-- Main Content -->
    <main id="main-content" class="pt-16">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="border-t border-[var(--border-subtle)] bg-[var(--bg-panel)]">
      <div class="mx-auto max-w-7xl px-6 py-16">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <!-- Brand -->
          <div class="col-span-2 md:col-span-1">
            <NuxtLink
              :to="localePath('/')"
              class="flex items-center gap-2 mb-4"
            >
              <div
                class="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center"
              >
                <UIcon name="i-lucide-sparkles" class="w-4 h-4 text-white" />
              </div>
              <span class="text-lg font-semibold">
                <span class="text-[var(--text-primary)]">Aura</span
                ><span class="text-gradient">Pic</span>
              </span>
            </NuxtLink>
            <p class="text-sm max-w-xs text-[var(--text-tertiary)]">
              {{ t("footer.description") }}
            </p>
          </div>

          <!-- Product -->
          <div>
            <h4 class="text-sm font-semibold text-[var(--text-primary)] mb-4">
              {{ t("footer.product") }}
            </h4>
            <ul class="space-y-3">
              <li>
                <NuxtLink
                  :to="localePath('/pricing')"
                  class="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  {{ t("footer.pricing") }}
                </NuxtLink>
              </li>
              <li>
                <a
                  href="#features"
                  class="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  {{ t("footer.features") }}
                </a>
              </li>
            </ul>
          </div>

          <!-- Company -->
          <div>
            <h4 class="text-sm font-semibold text-[var(--text-primary)] mb-4">
              {{ t("footer.company") }}
            </h4>
            <ul class="space-y-3">
              <li>
                <a
                  href="#"
                  class="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  {{ t("footer.about") }}
                </a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  {{ t("footer.contact") }}
                </a>
              </li>
            </ul>
          </div>

          <!-- Legal -->
          <div>
            <h4 class="text-sm font-semibold text-[var(--text-primary)] mb-4">
              {{ t("footer.legal") }}
            </h4>
            <ul class="space-y-3">
              <li>
                <NuxtLink
                  :to="localePath('/privacy')"
                  class="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  {{ t("footer.privacy") }}
                </NuxtLink>
              </li>
              <li>
                <NuxtLink
                  :to="localePath('/terms')"
                  class="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  {{ t("footer.terms") }}
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>

        <!-- Bottom -->
        <div
          class="pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p class="text-sm text-[var(--text-tertiary)]">
            © {{ new Date().getFullYear() }} AuraPic. {{ t("footer.rights") }}
          </p>
          <div class="flex items-center gap-4">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener"
              class="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <UIcon name="i-simple-icons-x" class="w-4 h-4" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener"
              class="text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <UIcon name="i-simple-icons-github" class="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>
