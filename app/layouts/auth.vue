<script setup lang="ts">
const localePath = useLocalePath();
</script>

<template>
  <div class="min-h-screen flex bg-[#FAFAFA]">
    <!-- Left side - Form -->
    <div
      class="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24"
    >
      <div class="mx-auto w-full max-w-sm">
        <!-- Logo -->
        <NuxtLink
          :to="localePath('/')"
          class="flex items-center gap-3 mb-12 group"
        >
          <div
            class="w-10 h-10 bg-black flex items-center justify-center transition-transform group-hover:rotate-180 duration-500"
          >
            <div class="w-3 h-3 bg-white" />
          </div>
          <span
            class="text-2xl font-black tracking-widest uppercase text-black font-mono"
            >AURAPIC</span
          >
        </NuxtLink>

        <!-- Slot for auth forms -->
        <div
          class="bg-white border-2 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
        >
          <slot />
        </div>
      </div>
    </div>

    <!-- Right side - Decorative (hidden on mobile) -->
    <div
      class="hidden lg:block relative flex-1 bg-white border-l-2 border-black overflow-hidden"
    >
      <!-- Grid Background -->
      <div class="absolute inset-0 grid-bg opacity-50" />

      <!-- Content -->
      <div
        class="relative z-10 flex flex-col justify-center items-center h-full px-12 text-center"
      >
        <div
          class="mb-8 w-20 h-20 border-2 border-black bg-white flex items-center justify-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
        >
          <UiIcon name="bolt" size="xl" :filled="true" :weight="700" />
        </div>

        <h2
          class="text-4xl font-black text-black mb-6 leading-tight uppercase tracking-tighter"
        >
          Industrial<br />
          <span
            class="bg-gradient-to-r from-black via-gray-800 to-black bg-clip-text text-transparent"
            >AI Photography</span
          >
        </h2>

        <p class="text-gray-600 max-w-md text-base mb-12 font-medium">
          Process thousands of SKUs in minutes, not days.
        </p>

        <!-- Stats -->
        <div class="grid grid-cols-2 gap-6 max-w-md">
          <div class="bg-white border border-black p-6">
            <div class="text-4xl font-black text-black mb-2">4K</div>
            <div
              class="text-[10px] font-mono uppercase tracking-widest text-gray-600"
            >
              RESOLUTION
            </div>
          </div>
          <div class="bg-white border border-black p-6">
            <div class="text-4xl font-black text-black mb-2">&lt;2s</div>
            <div
              class="text-[10px] font-mono uppercase tracking-widest text-gray-600"
            >
              LATENCY
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid-bg {
  background-image:
    linear-gradient(#00000008 1px, transparent 1px),
    linear-gradient(90deg, #00000008 1px, transparent 1px);
  background-size: 60px 60px;
}
</style>
