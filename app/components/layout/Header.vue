<script setup lang="ts">
const localePath = useLocalePath()
const { scrollToSection } = useSmoothScroll()

const navItems = [
  { label: 'Engine', section: 'features' },
  { label: 'Process', section: 'how-it-works' },
  { label: 'Pricing', section: 'pricing' }
]
</script>

<template>
  <header class="flex items-center justify-between px-6 lg:px-12 py-5 sticky top-0 bg-[#FAFAFA]/95 backdrop-blur-md z-50 border-b border-black">
    <!-- Logo -->
    <NuxtLink 
      :to="localePath('/')" 
      class="flex items-center gap-3 group cursor-pointer" 
      @click="scrollToSection('hero')"
    >
      <div class="w-8 h-8 bg-black flex items-center justify-center transition-transform group-hover:rotate-180 duration-500">
        <div class="w-2 h-2 bg-white" />
      </div>
      <span class="text-xl font-black tracking-widest uppercase text-black font-mono">AuraPic</span>
    </NuxtLink>
    
    <!-- Navigation -->
    <nav class="hidden md:flex items-center gap-1 bg-white px-2 py-1 border border-black rounded-full shadow-sm">
      <button 
        v-for="item in navItems" 
        :key="item.section"
        class="text-xs font-bold tracking-widest text-black nav-link uppercase px-6 py-2 hover:bg-black hover:text-white rounded-full transition-all duration-300"
        @click="scrollToSection(item.section)"
      >
        {{ item.label }}
      </button>
    </nav>
    
    <!-- Actions -->
    <div class="flex items-center gap-6">
      <NuxtLink 
        :to="localePath('/auth/login')" 
        class="hidden sm:block text-xs font-bold tracking-widest uppercase hover:underline"
      >
        Login
      </NuxtLink>
      <NuxtLink :to="localePath('/auth/register')">
        <UiButton class="hidden md:block" size="md" :shadow="true">
          Start Free
        </UiButton>
      </NuxtLink>
    </div>
  </header>
</template>
