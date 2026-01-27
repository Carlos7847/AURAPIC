<script setup lang="ts">
// Feature types
interface BaseFeature {
  type: string;
  title: string;
  tag?: string;
  description?: string;
  image?: string;
}

interface ImageBottomFeature extends BaseFeature {
  type: "image-bottom";
  tag: string;
  description: string;
  image: string;
}

interface ImageFullFeature extends BaseFeature {
  type: "image-full";
  image: string;
  tag?: string;
}

interface HighlightFeature extends BaseFeature {
  type: "highlight";
  description: string;
  stats: Array<{ value: string; label: string }>;
}

interface TextFeature extends BaseFeature {
  type: "text";
  tag: string;
  description: string;
  chips: string[];
}

interface ImageTopFeature extends BaseFeature {
  type: "image-top";
  tag: string;
  description: string;
  image: string;
}

// type Feature =
//   | ImageBottomFeature
//   | ImageFullFeature
//   | HighlightFeature
//   | TextFeature
//   | ImageTopFeature;

// Feature cards data - typed as const to preserve exact structure
const features: [
  ImageBottomFeature,
  ImageFullFeature,
  HighlightFeature,
  TextFeature,
  ImageFullFeature,
  ImageTopFeature,
] = [
  {
    type: "image-bottom",
    tag: "ISOLATION",
    title: "SMART ISOLATION",
    description:
      "Automatic background removal with sub-pixel precision for complex edges and transparent materials.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDRJ2Gm9JNH_Fo6cuC6Q9gJq_kflKtFxmBlBa2bmrGlZGgxMc4d_y8p82eawdfhZbQlDQPnqxFC5Ba28xvZbvDpeXqBnFIzqC6y2ZPmkdx9ySg7F2pnh6-5D_bZ43yaF0gz3QX4MrlS78pj-J9lt_C3kBLh3dntCGD28GNG5ccYytcqEme5aW-mxK4RBkAdTv5yX01Ugxn88TTTho-HkHxdEJCPio1gckpHzg-Jh6nSoz_xf8OD6ykNulrJm0ePNeNE6TVJWy8rjSg",
  },
  {
    type: "image-full",
    tag: "RELIGHTING",
    title: "VIRTUAL STUDIO",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAsnnz-HrEzKgf-t5dG4EKH6d1qQR4rSzu49j84kwa0AE--5tAk_AoWJX0Uy8aDhyN6KdYQ5Eu8neKlkscwEIH3IS4_2f5V4MGP9EkGr02ROPLvlwdHTRdzf__UVaMQFTIyveTQFBqyvfa1Ag-8PaE482fJQyhqGV4DkbfidoHOwyW-wu8427DwZCKnskDTnSxw0nk3Tc1Ze0FIqnvesNNZWune1i7z1_6aFZQ_1bjZb4W0y7BdVgx66d-vVcQv94SW2IQ2GJ5fQqA",
  },
  {
    type: "highlight",
    title: "INDUSTRIAL PERFORMANCE",
    description:
      "Built for high-volume e-commerce pipelines. Process thousands of SKUs in minutes not days.",
    stats: [
      { value: "4K", label: "RESOLUTION" },
      { value: "<2s", label: "LATENCY" },
    ],
  },
  {
    type: "text",
    tag: "NEURAL MATERIALS",
    title: "SURFACE & TEXTURE",
    description:
      "Accurate reflection mapping for metals, glass, and organic liquids using ray-tracing logic.",
    chips: ["METALS", "GLASS", "FABRICS"],
  },
  {
    type: "image-full",
    title: "SCENE GENERATION",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD6torVh_t42-qoEVFy5yTC5T4vUb4Ko5OV94YSK4HYUkN8ajm9EJD81X56-DZFG6PKbbuORLamVNIiJ26Sla37-Jm991RPs7scxGfSotMs11CprtGhP0apvKbIvGGa_xA-MfzK6o9z80i9GqkOK0WjvMJgeAS3QJ7zCd5eM6eC0qSKPOkZmkslTOK_GGr8dknaRkFB7LduUqQ9w_3cJj8_sL70C7T8Tr2Qu0osWcnYcrATH2jGCI6ZOtQDIaZKBfU9dtjzpHTtg-8",
  },
  {
    type: "image-top",
    tag: "PHYSICS ENGINE",
    title: "CONTACT SHADOWS",
    description: "Realistic grounding of objects in generated 3D space.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBZ8phFWuNmSXDAkBG48En4MyJpQu8DiQ9vXgBqUBrA2cMYvS2sKD1kOCRG4OxokZXGs2CINQaDLL8Rzf_PrNX7yC1XjFZrPn6fm4haAHyQgXD93tHvlkJbPy2jzi07OxaZL9zWuMyaCVKlIjnNcg7hEciBeIMfiJ4hs24Z3QkmdM-tJqyMySBrTpOJxjHezCtO2igeVc0b-d5hbU1KYkJfkSKuy25TD51azGOumkHERY79E7cqbd8RWmEKTKpj_Lt_dnLWBATi9Ko",
  },
] as const;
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
