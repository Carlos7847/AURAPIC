<script setup lang="ts">
const localePath = useLocalePath();

const productLinks = [
  { label: "Engine", action: () => scrollToSection("hero") },
  { label: "Pricing", action: () => scrollToSection("pricing") },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];
</script>

<template>
  <footer class="p-10 md:p-20 bg-white">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
      <!-- Brand -->
      <div class="col-span-1">
        <div class="flex items-center gap-2 mb-6">
          <div class="w-6 h-6 bg-black flex items-center justify-center">
            <div class="w-2 h-2 bg-white" />
          </div>
          <span class="text-lg font-bold uppercase tracking-widest text-black"
            >AURAPIC</span
          >
        </div>
        <p class="text-gray-500 text-xs leading-relaxed max-w-[200px]">
          Redefining the standard of digital photography.
        </p>
      </div>

      <!-- Product Links -->
      <div class="flex flex-col gap-4">
        <span
          class="font-mono text-black/40 mb-2 font-bold text-xs uppercase tracking-widest"
          >PRODUCT</span
        >
        <button
          v-for="link in productLinks"
          :key="link.label"
          class="text-left text-xs uppercase font-bold tracking-widest text-gray-500 hover:text-black transition-colors"
          @click="link.action"
        >
          {{ link.label }}
        </button>
        <NuxtLink
          :to="localePath('/auth/login')"
          class="text-xs uppercase font-bold tracking-widest text-gray-500 hover:text-black transition-colors"
        >
          Login
        </NuxtLink>
      </div>

      <!-- Legal Links -->
      <div class="flex flex-col gap-4">
        <span
          class="font-mono text-black/40 mb-2 font-bold text-xs uppercase tracking-widest"
          >LEGAL</span
        >
        <a
          v-for="link in legalLinks"
          :key="link.label"
          :href="link.href"
          class="text-xs uppercase font-bold tracking-widest text-gray-500 hover:text-black transition-colors"
        >
          {{ link.label }}
        </a>
      </div>
    </div>

    <!-- Bottom Bar -->
    <!-- <div class="pt-8 border-t border-black/10 flex flex-col md:flex-row justify-between items-center gap-4">
      <span class="font-mono text-gray-400 text-xs uppercase tracking-widest">© 2026 AURAPIC INC.</span>
      <div class="flex items-center gap-2">
        <span class="w-2 h-2 rounded-full bg-green-500" />
        <span class="font-mono text-gray-400 text-xs uppercase tracking-widest">OPERATIONAL</span>
      </div>
    </div> -->
  </footer>
</template>
