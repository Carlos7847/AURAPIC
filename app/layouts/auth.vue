<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <div class="min-h-screen flex" style="background-color: #09090b;">
    <!-- Left side - Form -->
    <div class="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-20 xl:px-24">
      <div class="mx-auto w-full max-w-sm">
        <!-- Logo -->
        <NuxtLink :to="localePath('/')" class="flex items-center gap-3 mb-10 group">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <UIcon name="i-lucide-sparkles" class="w-5 h-5 text-white" />
          </div>
          <span class="text-2xl font-bold tracking-tight">
            <span class="text-white">Aura</span><span class="text-gradient">Pic</span>
          </span>
        </NuxtLink>

        <!-- Slot for auth forms -->
        <div class="glass-panel p-8">
          <slot />
        </div>
      </div>
    </div>

    <!-- Right side - Decorative (hidden on mobile) -->
    <div class="hidden lg:block relative flex-1 overflow-hidden" style="background-color: #0c0c0e;">
      
      <!-- Gradient Orb -->
      <div class="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] rounded-full blur-[120px]" 
           style="background: radial-gradient(circle, rgba(79, 70, 229, 0.15) 0%, rgba(0, 0, 0, 0) 70%);">
      </div>
      <div class="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full blur-[100px]" 
           style="background: radial-gradient(circle, rgba(124, 58, 237, 0.1) 0%, rgba(0, 0, 0, 0) 70%);">
      </div>

      <!-- Content -->
      <div class="relative z-10 flex flex-col justify-center items-center h-full px-12 text-center">
        <div class="mb-8 w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-xl shadow-2xl">
          <UIcon name="i-lucide-wand-2" class="w-10 h-10 text-indigo-400" />
        </div>
        
        <h2 class="text-4xl font-bold text-white mb-6 leading-tight">
          Crea imágenes profesionales<br>
          <span class="text-gradient">en segundos</span>
        </h2>
        
        <p class="text-zinc-400 max-w-md text-lg mb-12">
          La herramienta de IA definitiva para vendedores de e-commerce y creadores de contenido.
        </p>

        <!-- Testimonial card -->
        <div class="glass-card p-6 max-w-md text-left transform rotate-1 hover:rotate-0 transition-transform duration-500">
          <div class="flex gap-4 mb-4">
             <div class="flex">
               <UIcon v-for="i in 5" :key="i" name="i-lucide-star" class="w-4 h-4 text-amber-400 fill-amber-400" />
             </div>
          </div>
          <p class="text-zinc-300 italic mb-6">
            "AuraPic ha transformado completamente mi flujo de trabajo. Puedo procesar 50 fotos de productos en el tiempo que antes me tomaba hacer una sola."
          </p>
          <div class="flex items-center gap-4 border-t border-white/5 pt-4">
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
              MG
            </div>
            <div>
              <div class="font-medium text-white">María García</div>
              <div class="text-xs text-zinc-500">Top Seller en Mercado Libre</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
