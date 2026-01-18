<script setup lang="ts">
definePageMeta({
  layout: 'auth'
})

useSeoMeta({
  title: 'Iniciar Sesión',
  description: 'Accede a tu cuenta de AuraPic para gestionar tus fotos de producto.'
})

const { t } = useI18n()
const localePath = useLocalePath()

// Form state
const form = reactive({
  email: '',
  password: ''
})

const isLoading = ref(false)
const errorMessage = ref('')

async function onSubmit() {
  isLoading.value = true
  errorMessage.value = ''

  try {
    // TODO: Implement actual login with useAuth composable
    console.log('Login attempt:', form.email)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Redirect to dashboard on success
    navigateTo(localePath('/app'))
  } catch (error: any) {
    errorMessage.value = error.message || 'Error al iniciar sesión'
  } finally {
    isLoading.value = false
  }
}

async function loginWithGoogle() {
  // TODO: Implement Google OAuth
  console.log('Google login')
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-white mb-2 text-center">
      Bienvenido de nuevo
    </h1>
    <p class="text-zinc-400 mb-8 text-center text-sm">
      Ingresa tus credenciales para acceder a tu cuenta
    </p>

    <!-- Error Alert -->
    <div v-if="errorMessage" class="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-3">
      <UIcon name="i-lucide-alert-circle" class="w-5 h-5 text-red-400" />
      <p class="text-red-400 text-sm">{{ errorMessage }}</p>
    </div>

    <!-- Google Login -->
    <button
      class="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-colors font-medium text-sm mb-6"
      @click="loginWithGoogle"
    >
      <UIcon name="i-simple-icons-google" class="w-4 h-4" />
      Continuar con Google
    </button>

    <!-- Divider -->
    <div class="relative mb-6">
      <div class="absolute inset-0 flex items-center">
        <div class="w-full border-t border-white/10" />
      </div>
      <div class="relative flex justify-center text-xs uppercase">
        <span class="px-2 bg-[#121214] text-zinc-500">
          o continúa con email
        </span>
      </div>
    </div>

    <!-- Login Form -->
    <form class="space-y-5" @submit.prevent="onSubmit">
      <div class="space-y-1.5">
        <label class="text-xs font-medium text-zinc-300 ml-1">Email</label>
        <div class="relative">
          <input
            v-model="form.email"
            type="email"
            placeholder="tu@email.com"
            class="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 pl-10 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors text-sm"
            autocomplete="email"
            required
          />
          <UIcon name="i-lucide-mail" class="absolute left-3 top-3.5 w-4 h-4 text-zinc-500" />
        </div>
      </div>

      <div class="space-y-1.5">
        <label class="text-xs font-medium text-zinc-300 ml-1">Contraseña</label>
        <div class="relative">
          <input
            v-model="form.password"
            type="password"
            placeholder="••••••••"
             class="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 pl-10 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors text-sm"
            autocomplete="current-password"
            required
          />
          <UIcon name="i-lucide-lock" class="absolute left-3 top-3.5 w-4 h-4 text-zinc-500" />
        </div>
      </div>

      <div class="flex items-center justify-between text-sm">
        <label class="flex items-center gap-2 cursor-pointer group">
          <input type="checkbox" class="rounded border-zinc-700 bg-zinc-800 text-indigo-500 focus:ring-indigo-500/20">
          <span class="text-zinc-400 group-hover:text-zinc-300 transition-colors">Recordarme</span>
        </label>
        
        <NuxtLink
          :to="localePath('/auth/forgot-password')"
          class="text-indigo-400 hover:text-indigo-300 transition-colors text-xs"
        >
          ¿Olvidaste tu contraseña?
        </NuxtLink>
      </div>

      <button
        type="submit"
        class="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 hover:shadow-lg hover:shadow-indigo-500/20 text-white font-medium transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2"
        :disabled="isLoading"
      >
        <UIcon v-if="isLoading" name="i-lucide-loader-2" class="w-4 h-4 animate-spin" />
        {{ isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión' }}
      </button>
    </form>

    <!-- Register link -->
    <p class="mt-8 text-center text-sm text-zinc-500">
      ¿No tienes cuenta?
      <NuxtLink
        :to="localePath('/auth/register')"
        class="font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
      >
        Regístrate gratis
      </NuxtLink>
    </p>
  </div>
</template>
