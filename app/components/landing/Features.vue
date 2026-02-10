<script setup lang="ts">
import { LANDING_FEATURES as features } from "~/constants/features";
</script>

<template>
  <section
    id="features"
    class="border-b border-black bg-[#FAFAFA] relative z-20"
  >
    <!-- Section Header -->
    <UiSectionHeader number="01" label="CAPABILITIES" title="CORE ENGINE" />

    <!-- Features Grid -->
    <div
      class="grid grid-cols-1 lg:grid-cols-3 w-full bg-black gap-px border-b border-black"
    >
      <!-- Feature 1: Image Bottom -->
      <div class="bg-white group relative flex flex-col min-h-[500px]">
        <div
          class="flex-grow relative overflow-hidden bg-gray-50 p-8 flex items-center justify-center"
        >
          <img
            :src="features[0].image"
            class="max-h-[80%] max-w-[80%] object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
            alt="Bag"
          />
          <span
            class="absolute top-6 left-6 font-mono bg-white px-3 py-1 border border-black/10 text-[10px] uppercase tracking-widest"
          >
            {{ features[0].tag }}
          </span>
        </div>
        <div class="p-8 border-t border-black bg-white">
          <h3 class="text-xl font-bold uppercase text-black mb-3">
            {{ features[0].title }}
          </h3>
          <p class="text-base text-gray-800 font-medium leading-relaxed">
            {{ features[0].description }}
          </p>
        </div>
      </div>

      <!-- Feature 2: Full Image -->
      <div class="bg-white group relative overflow-hidden min-h-[500px]">
        <div
          class="absolute top-6 left-6 z-20 font-mono bg-white px-3 py-1 border border-black/10 text-[10px] uppercase tracking-widest"
        >
          {{ features[1].tag }}
        </div>
        <img
          :src="features[1].image"
          class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 mixture-multiply"
          alt="Camera"
        />
        <div
          class="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-white via-white/95 to-transparent"
        >
          <h3 class="text-xl font-bold uppercase text-black">
            {{ features[1].title }}
          </h3>
        </div>
      </div>

      <!-- Feature 3: Highlight (FOCAL POINT) -->
      <UiCard
        variant="interactive"
        padding="lg"
        class="min-h-[500px] flex flex-col justify-center"
      >
        <h3 class="text-4xl font-black uppercase text-black mb-6 leading-tight">
          INDUSTRIAL <br />PERFORMANCE
        </h3>
        <p
          class="text-lg text-gray-900 font-medium leading-relaxed mb-12 max-w-sm"
        >
          {{ features[2].description }}
        </p>
        <div
          class="mt-auto grid grid-cols-2 gap-8 border-t border-black/20 pt-8"
        >
          <div v-for="stat in features[2].stats" :key="stat.label">
            <span class="text-5xl font-black block text-black">{{
              stat.value
            }}</span>
            <span
              class="font-mono text-gray-600 mt-2 font-bold text-xs uppercase tracking-widest"
              >{{ stat.label }}</span
            >
          </div>
        </div>
      </UiCard>

      <!-- Feature 4: Text with Chips -->
      <div class="bg-white p-12 flex flex-col justify-center min-h-[500px]">
        <span
          class="font-mono text-gray-500 mb-2 font-bold text-xs uppercase tracking-widest"
          >{{ features[3].tag }}</span
        >
        <h3 class="text-3xl font-black uppercase text-black mb-6">
          {{ features[3].title }}
        </h3>
        <p class="text-base text-gray-800 font-medium leading-relaxed mb-10">
          {{ features[3].description }}
        </p>
        <div class="mt-auto flex flex-wrap gap-3">
          <span
            v-for="chip in features[3].chips"
            :key="chip"
            class="border border-black px-3 py-1.5 text-[10px] font-bold uppercase hover:bg-black hover:text-white transition-colors cursor-default"
          >
            {{ chip }}
          </span>
        </div>
      </div>

      <!-- Feature 5: Full Image Bottom Label -->
      <div class="bg-white group relative overflow-hidden min-h-[500px]">
        <img
          :src="features[4].image"
          class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          alt="Bottles"
        />
        <div class="absolute bottom-8 left-8 z-20">
          <h3
            class="text-xl font-bold uppercase text-black bg-white/95 px-4 py-2 inline-block backdrop-blur-sm border border-black/10"
          >
            {{ features[4].title }}
          </h3>
        </div>
      </div>

      <!-- Feature 6: Image Top -->
      <div class="bg-white group relative min-h-[500px] flex flex-col">
        <div
          class="flex-grow h-2/3 relative overflow-hidden bg-gray-50 border-b border-black"
        >
          <img
            :src="features[5].image"
            class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
            alt="Decor"
          />
        </div>
        <div class="p-10 bg-white h-1/3 flex flex-col justify-center">
          <span
            class="font-mono text-gray-500 mb-1 font-bold text-xs uppercase tracking-widest"
            >{{ features[5].tag }}</span
          >
          <h3 class="text-xl font-bold uppercase text-black">
            {{ features[5].title }}
          </h3>
          <p class="text-base text-gray-800 font-medium mt-2">
            {{ features[5].description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
