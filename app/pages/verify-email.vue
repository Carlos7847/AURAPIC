<script setup lang="ts">
definePageMeta({
  layout: 'auth'
})

useSeoMeta({
  title: 'Verificar Email — AuraPic',
  robots: 'noindex'
})

const route = useRoute()
const localePath = useLocalePath()
const { verifyEmail, loading, error } = useAuth()

const isSuccess = ref(false)
const initialized = ref(false)

onMounted(async () => {
  const token = route.query.token as string

  if (!token) {
    initialized.value = true
    return
  }
  
  // Wait a bit for dramatic effect so user sees the "Verifying" state
  await new Promise(resolve => setTimeout(resolve, 1000))

  try {
    await verifyEmail(token)
    isSuccess.value = true
  } catch (e) {
    // Error is handled by useAuth
  } finally {
    initialized.value = true
  }
})
</script>

<template>
  <div class="text-center">
    <div class="mb-8 flex justify-center">
      <div v-if="loading" class="w-16 h-16 border-4 border-gray-200 border-t-black rounded-full animate-spin"></div>
      
      <div v-else-if="isSuccess" class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center border-2 border-green-500">
        <span class="material-symbols-outlined text-3xl text-green-600">check_circle</span>
      </div>
      
      <div v-else class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center border-2 border-red-500">
        <span class="material-symbols-outlined text-3xl text-red-600">error</span>
      </div>
    </div>
    
    <h1 class="text-3xl font-black text-black mb-4 uppercase tracking-tighter">
      <span v-if="loading">Verificando...</span>
      <span v-else-if="isSuccess">Email Verificado</span>
      <span v-else>Verificación Fallida</span>
    </h1>

    <div v-if="loading" class="text-gray-600 font-medium">
      Estamos validando tu enlace de confirmación.
    </div>

    <div v-else-if="isSuccess" class="space-y-6">
      <p class="text-gray-600 font-medium">
        Tu cuenta ha sido activada correctamente. Ahora puedes iniciar sesión y empezar a crear.
      </p>
      
      <NuxtLink :to="localePath('/auth/login')">
        <UiButton variant="solid" block size="lg" :shadow="true">
          INICIAR SESIÓN
        </UiButton>
      </NuxtLink>
    </div>

    <div v-else class="space-y-6">
      <p class="text-red-600 font-medium">
        {{ error || 'El enlace de verificación es inválido o ha expirado.' }}
      </p>
      
      <NuxtLink :to="localePath('/auth/login')">
        <UiButton variant="outline" block size="lg">
          VOLVER AL LOGIN
        </UiButton>
      </NuxtLink>
    </div>
  </div>
</template>
