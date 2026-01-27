<script setup lang="ts">
const localePath = useLocalePath();
</script>

<template>
  <section
    id="hero"
    class="relative min-h-[90vh] flex flex-col justify-center items-center text-center px-6 overflow-hidden border-b border-black bg-white"
  >
    <!-- Grid Background -->
    <div class="absolute inset-0 z-0 pointer-events-none grid-bg" />

    <div
      class="relative z-20 w-full max-w-7xl mx-auto flex flex-col items-center py-24"
    >
      <!-- Status Badge -->
      <!-- <div class="flex items-center gap-3 mb-12 border border-black/10 bg-white px-4 py-1.5 rounded-full shadow-sm">
        <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span class="font-mono tracking-[0.2em] text-gray-500 text-[10px] uppercase">ENGINE V2.0 ONLINE</span>
      </div> -->

      <!-- Main Title -->
      <h1
        class="text-[clamp(4rem,15vw,12rem)] font-black leading-[0.85] mb-12 select-none tracking-[-0.06em] uppercase w-full bg-gradient-to-r from-black via-gray-800 to-black bg-clip-text text-transparent"
      >
        AuraPic
      </h1>

      <!-- Functional Input Box -->
      <div class="w-full max-w-xl relative mb-16 group z-30">
        <div
          class="relative bg-white border border-black p-2 pl-6 flex items-center justify-between shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-[4px] group-hover:translate-y-[4px] transition-all duration-200"
        >
          <span class="text-gray-400 font-medium text-lg truncate pr-4"
            >Transform product photos instantly...</span
          >
          <NuxtLink
            :to="localePath('/auth/register')"
            class="w-14 h-14 bg-black text-white flex items-center justify-center cursor-pointer hover:bg-[#222] transition-colors"
          >
            <UiIcon name="arrow_forward" size="md" />
          </NuxtLink>
        </div>
      </div>

      <!-- Subtitle -->
      <p
        class="text-base md:text-lg text-gray-600 max-w-xl font-medium leading-relaxed text-center"
      >
        Eliminate studio friction with high-precision neural rendering.<br
          class="hidden md:block"
        />
        <span class="text-black font-bold">Engineered for solid results.</span>
      </p>
    </div>
  </section>
</template>

<style scoped>
.grid-bg {
  background-image:
    linear-gradient(#00000008 1px, transparent 1px),
    linear-gradient(90deg, #00000008 1px, transparent 1px);
  background-size: 60px 60px;
}
</style>
