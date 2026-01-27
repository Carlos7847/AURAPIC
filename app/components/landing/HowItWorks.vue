<script setup lang="ts">
const steps = [
  {
    number: "01",
    icon: "upload_file",
    title: "UPLOAD RAW",
    description:
      "Drag & drop raw pipeline assets. Supports ARW, CR2, and uncompressed TIFF.",
    hasConnector: true,
  },
  {
    number: "02",
    icon: "tune",
    title: "CONFIGURE",
    description:
      "Set neural parameters for lighting mood, environment type, and composition.",
    hasConnector: true,
  },
  {
    number: "03",
    icon: "download",
    title: "EXPORT",
    description:
      "Deploy assets to CDN or download locally in optimized production formats.",
    hasConnector: false,
  },
];
</script>

<template>
  <section id="how-it-works" class="border-b border-black bg-[#FAFAFA]">
    <!-- Section Header -->
    <UiSectionHeader number="02" label="PIPELINE" title="SYSTEM PROCESS">
      <template #tags>
        <UiBadge variant="default" size="md"> ARCH: LINEAR </UiBadge>
        <UiBadge variant="default" size="md"> OPS: AUTOMATED </UiBadge>
      </template>
    </UiSectionHeader>

    <!-- Steps Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 bg-white relative">
      <div
        v-for="(step, index) in steps"
        :key="step.number"
        :class="[
          'p-16 hover:bg-gray-50 transition-colors group relative',
          index < steps.length - 1
            ? 'border-b md:border-b-0 md:border-r border-black'
            : '',
        ]"
      >
        <!-- Step Number -->
        <span
          class="font-mono text-gray-400 group-hover:text-black transition-colors block mb-12 text-xs uppercase tracking-widest"
        >
          STEP {{ step.number }}
        </span>

        <!-- Icon Box -->
        <div
          class="mb-10 w-20 h-20 border-2 border-black flex items-center justify-center bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
        >
          <UiIcon :name="step.icon" size="xl" :filled="true" :weight="700" />
        </div>

        <!-- Content -->
        <h3
          class="text-2xl font-black uppercase mb-4 tracking-tighter text-black"
        >
          {{ step.title }}
        </h3>
        <p class="text-gray-600 text-sm font-medium leading-relaxed max-w-xs">
          {{ step.description }}
        </p>

        <!-- Connector Arrow (Desktop Only) -->
        <div
          v-if="step.hasConnector"
          class="hidden md:flex absolute top-1/2 -right-6 z-10 w-12 h-12 bg-white border-2 border-black rounded-full items-center justify-center translate-x-1/2 -translate-y-1/2 shadow-md"
        >
          <UiIcon name="arrow_forward" size="sm" :filled="true" :weight="700" />
        </div>
      </div>
    </div>
  </section>
</template>
