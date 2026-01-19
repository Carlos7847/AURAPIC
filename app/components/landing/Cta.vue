<script setup lang="ts">
const localePath = useLocalePath()
</script>

<template>
  <section class="py-32 px-6 text-center border-b border-black bg-white flex flex-col items-center justify-center">
    <h2 class="text-[clamp(3rem,8vw,6rem)] font-black tracking-tighter uppercase mb-6 leading-none">
      START CREATING <br>TODAY
    </h2>
    
    <p class="text-gray-500 max-w-lg mb-12 font-medium text-lg text-center">
      Join 5,000+ sellers automating their photography pipeline.
    </p>
    
    <NuxtLink :to="localePath('/auth/register')">
      <UiButton size="lg" :shadow="true">
        Get Started Free
      </UiButton>
    </NuxtLink>
  </section>
</template>
