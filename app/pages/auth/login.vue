<script setup lang="ts">
import { mapErrorToUserMessage } from "~/utils/errorMapper";
import { ERROR_MESSAGES } from "~/constants";

definePageMeta({
  layout: "auth",
});

useSeoMeta({
  title: "Iniciar Sesión — AuraPic",
  description:
    "Accede a tu cuenta de AuraPic para gestionar tus fotos de producto.",
});

const localePath = useLocalePath();
const { login, loading, error: authError } = useAuth();

// Form state
const route = useRoute();
const form = reactive({
  email: (route.query.email as string) || "",
  password: "",
  remember: false,
});

const errorMessage = ref("");
const fieldErrors = ref<Record<string, string>>({});

function validateFieldLocal(field: "email" | "password") {
  const error = validateField(loginSchema, field, form[field]);
  if (error) {
    fieldErrors.value[field] = error;
  } else {
    const { [field]: _, ...rest } = fieldErrors.value;
    fieldErrors.value = rest;
  }
}

async function onSubmit() {
  const result = validate(loginSchema, form);

  if (!result.success) {
    fieldErrors.value = result.errors;
    return;
  }

  errorMessage.value = "";
  fieldErrors.value = {};

  try {
    await login({
      email: form.email,
      password: form.password,
    });
    // Success - useAuth handles redirect
  } catch (err: unknown) {
    errorMessage.value = mapErrorToUserMessage(err, ERROR_MESSAGES.LOGIN);
  }
}

async function loginWithGoogle() {
  // AOI TODO: Implement Google OAuth
  errorMessage.value = "Google OAuth no implementado aún";
}

// Watch for auth errors
watch(authError, (newError) => {
  if (newError) {
    errorMessage.value = newError;
  }
});
</script>

<template>
  <div>
    <h1 class="text-3xl font-black text-black mb-2 uppercase tracking-tighter">
      Bienvenido
    </h1>
    <p class="text-gray-600 mb-8 text-sm font-medium">
      Ingresa tus credenciales para acceder
    </p>

    <!-- Error Alert -->
    <div
      v-if="errorMessage"
      class="mb-6 p-4 bg-red-50 border-2 border-red-500 flex items-start gap-3"
    >
      <UiIcon name="error" size="sm" class="text-red-500 mt-0.5" />
      <p class="text-red-700 text-sm font-medium">
        {{ errorMessage }}
      </p>
    </div>

    <!-- Google Login -->
    <button
      class="w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-black bg-white hover:bg-black hover:text-white text-black transition-all font-bold uppercase text-xs tracking-widest mb-6"
      @click="loginWithGoogle"
    >
      <UiIcon name="login" size="sm" />
      Continuar con Google
    </button>

    <!-- Divider -->
    <div class="relative mb-6">
      <div class="absolute inset-0 flex items-center">
        <div class="w-full border-t-2 border-black" />
      </div>
      <div class="relative flex justify-center text-xs uppercase">
        <span
          class="px-3 bg-white text-gray-500 font-mono font-bold tracking-widest"
        >
          O CONTINÚA CON EMAIL
        </span>
      </div>
    </div>

    <!-- Login Form -->
    <form class="space-y-5" @submit.prevent="onSubmit">
      <div class="space-y-2">
        <label
          class="text-[10px] font-mono font-bold tracking-widest uppercase text-black"
        >
          Email
        </label>
        <input
          v-model="form.email"
          type="email"
          placeholder="tu@email.com"
          class="w-full bg-white border-2 border-black px-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-black/10 transition-all font-medium"
          :class="{ 'border-red-500 bg-red-50': fieldErrors.email }"
          autocomplete="email"
          maxlength="255"
          required
          aria-label="Correo electrónico"
          :aria-invalid="!!fieldErrors.email"
          aria-describedby="email-error"
          @blur="validateFieldLocal('email')"
          @input="fieldErrors.email = ''"
        />
        <span
          v-if="fieldErrors.email"
          id="email-error"
          class="text-xs text-red-600 font-bold tracking-wide mt-1 block"
        >
          {{ fieldErrors.email }}
        </span>
      </div>

      <div class="space-y-2">
        <label
          class="text-[10px] font-mono font-bold tracking-widest uppercase text-black"
        >
          Contraseña
        </label>
        <input
          v-model="form.password"
          type="password"
          placeholder="••••••••"
          class="w-full bg-white border-2 border-black px-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-black/10 transition-all font-medium"
          :class="{ 'border-red-500 bg-red-50': fieldErrors.password }"
          autocomplete="current-password"
          minlength="8"
          maxlength="128"
          required
          aria-label="Contraseña"
          :aria-invalid="!!fieldErrors.password"
          aria-describedby="password-error"
          @blur="validateFieldLocal('password')"
          @input="fieldErrors.password = ''"
        />
        <span
          v-if="fieldErrors.password"
          id="password-error"
          class="text-xs text-red-600 font-bold tracking-wide mt-1 block"
        >
          {{ fieldErrors.password }}
        </span>
      </div>

      <div class="flex items-center justify-between">
        <label class="flex items-center gap-2 cursor-pointer group">
          <input
            v-model="form.remember"
            type="checkbox"
            class="h-5 w-5 border-2 border-black bg-white checked:bg-black checked:border-black focus:ring-2 focus:ring-black/20 cursor-pointer"
          />
          <span
            class="text-xs text-gray-600 group-hover:text-black font-medium transition-colors"
          >
            Recordarme
          </span>
        </label>

        <NuxtLink
          :to="localePath('/auth/forgot-password')"
          class="text-xs text-gray-600 hover:text-black font-bold underline decoration-2 transition-colors"
        >
          ¿Olvidaste tu contraseña?
        </NuxtLink>
      </div>

      <UiButton
        type="submit"
        variant="solid"
        size="lg"
        block
        :shadow="true"
        :disabled="loading"
      >
        <UiIcon v-if="loading" name="refresh" size="sm" class="animate-spin" />
        {{ loading ? "INICIANDO SESIÓN..." : "INICIAR SESIÓN" }}
      </UiButton>
    </form>

    <!-- Register link -->
    <p class="mt-8 text-center text-sm text-gray-600 font-medium">
      ¿No tienes cuenta?
      <NuxtLink
        :to="localePath('/auth/register')"
        class="font-black text-black underline decoration-2 hover:bg-black hover:text-white transition-colors px-1"
      >
        Regístrate gratis
      </NuxtLink>
    </p>
  </div>
</template>
