<script setup lang="ts">
// Fonts are now handled globally by @nuxt/fonts
</script>

<template>
  <div class="font-inter antialiased bg-[#FAFAFA] text-[#050505] selection:bg-black selection:text-white overflow-x-hidden">
    <div class="w-full min-h-screen relative z-10 bg-[#FAFAFA]">
      <!-- Header -->
      <LayoutHeader />
      
      <!-- Main Content -->
      <main>
        <slot />
      </main>
      
      <!-- Footer -->
      <LayoutFooter />
    </div>
  </div>
</template>
