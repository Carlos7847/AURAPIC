<script setup lang="ts">
definePageMeta({
  layout: 'auth'
})

useSeoMeta({
  title: 'Crear Cuenta',
  description: 'Regístrate gratis en AuraPic y empieza a transformar tus fotos de producto con IA.'
})

const { t } = useI18n()
const localePath = useLocalePath()

// Form state
const form = reactive({
  fullName: '',
  email: '',
  password: '',
  acceptTerms: false
})

const isLoading = ref(false)
const errorMessage = ref('')

// Password strength indicator
const passwordStrength = computed(() => {
  const pwd = form.password
  if (!pwd) return { score: 0, label: '', color: 'bg-zinc-700', percentage: 0 }

  let score = 0
  if (pwd.length >= 8) score++
  if (pwd.length >= 12) score++
  if (/[A-Z]/.test(pwd)) score++
  if (/[a-z]/.test(pwd)) score++
  if (/[0-9]/.test(pwd)) score++
  if (/[^A-Za-z0-9]/.test(pwd)) score++

  if (score <= 2) return { score: 1, label: 'Débil', color: 'bg-red-500', percentage: 33 }
  if (score <= 4) return { score: 2, label: 'Media', color: 'bg-amber-500', percentage: 66 }
  return { score: 3, label: 'Fuerte', color: 'bg-green-500', percentage: 100 }
})

async function onSubmit() {
  if (!form.acceptTerms) {
    errorMessage.value = 'Debes aceptar los términos y condiciones'
    return
  }

  isLoading.value = true
  errorMessage.value = ''

  try {
    // TODO: Implement actual registration with useAuth composable
    console.log('Register attempt:', form.email)

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Redirect to verify email page
    navigateTo(localePath('/auth/verify-email'))
  } catch (error: any) {
    errorMessage.value = error.message || 'Error al crear cuenta'
  } finally {
    isLoading.value = false
  }
}

async function registerWithGoogle() {
  // TODO: Implement Google OAuth
  console.log('Google register')
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-bold text-white mb-2 text-center">
      Crea tu cuenta gratis
    </h1>
    <p class="text-zinc-400 mb-8 text-center text-sm">
      Obtén 10 créditos gratis para empezar
    </p>

    <!-- Error Alert -->
    <div v-if="errorMessage" class="mb-6 p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-3">
      <UIcon name="i-lucide-alert-circle" class="w-5 h-5 text-red-500" />
      <p class="text-red-400 text-sm">{{ errorMessage }}</p>
    </div>

    <!-- Google Register -->
    <button
      class="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-colors font-medium text-sm mb-6"
      @click="registerWithGoogle"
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
          o regístrate con email
        </span>
      </div>
    </div>

    <!-- Register Form -->
    <form class="space-y-5" @submit.prevent="onSubmit">
      <div class="space-y-1.5">
        <label class="text-xs font-medium text-zinc-300 ml-1">Nombre completo</label>
        <div class="relative">
          <input
            v-model="form.fullName"
            type="text"
            placeholder="Juan Pérez"
            class="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 pl-10 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors text-sm"
            autocomplete="name"
            required
          />
          <UIcon name="i-lucide-user" class="absolute left-3 top-3.5 w-4 h-4 text-zinc-500" />
        </div>
      </div>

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
            placeholder="Mínimo 8 caracteres"
            class="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 pl-10 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors text-sm"
            autocomplete="new-password"
            required
            minlength="8"
          />
          <UIcon name="i-lucide-lock" class="absolute left-3 top-3.5 w-4 h-4 text-zinc-500" />
        </div>
        
        <!-- Password strength indicator -->
        <div v-if="form.password" class="pt-2 flex items-center gap-3">
          <div class="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <div
              class="h-full transition-all duration-300"
              :class="passwordStrength.color"
              :style="{ width: `${passwordStrength.percentage}%` }"
            />
          </div>
          <span class="text-xs font-medium text-zinc-400 w-12 text-right">
            {{ passwordStrength.label }}
          </span>
        </div>
      </div>

      <div class="flex items-start gap-3 pt-1">
        <div class="flex h-5 items-center">
          <input
            id="terms"
            v-model="form.acceptTerms"
            type="checkbox"
            required
            class="h-4 w-4 rounded border-zinc-700 bg-zinc-800 text-indigo-500 focus:ring-indigo-500/20"
          >
        </div>
        <label for="terms" class="text-xs text-zinc-400">
          Acepto los
          <NuxtLink
            :to="localePath('/terms')"
            target="_blank"
            class="text-indigo-400 hover:text-indigo-300 transition-colors underline decoration-indigo-500/30"
          >
            Términos de Uso
          </NuxtLink>
          y la
          <NuxtLink
            :to="localePath('/privacy')"
            target="_blank"
            class="text-indigo-400 hover:text-indigo-300 transition-colors underline decoration-indigo-500/30"
          >
            Política de Privacidad
          </NuxtLink>
        </label>
      </div>

      <button
        type="submit"
        class="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 hover:shadow-lg hover:shadow-indigo-500/20 text-white font-medium transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2"
        :disabled="isLoading || !form.acceptTerms"
        :class="(!form.acceptTerms || isLoading) ? 'opacity-50 cursor-not-allowed' : ''"
      >
        <UIcon v-if="isLoading" name="i-lucide-loader-2" class="w-4 h-4 animate-spin" />
        {{ isLoading ? 'Creando cuenta...' : 'Crear Cuenta Gratis' }}
      </button>
    </form>

    <!-- Login link -->
    <p class="mt-8 text-center text-sm text-zinc-500">
      ¿Ya tienes cuenta?
      <NuxtLink
        :to="localePath('/auth/login')"
        class="font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
      >
        Inicia sesión
      </NuxtLink>
    </p>
  </div>
</template>
