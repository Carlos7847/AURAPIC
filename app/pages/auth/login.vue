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
const route = useRoute();

// Form state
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
  } catch (err: unknown) {
    errorMessage.value = mapErrorToUserMessage(err, ERROR_MESSAGES.LOGIN);
  }
}

async function loginWithGoogle() {
  // AOI TODO: Implement Google OAuth
  errorMessage.value = "Google OAuth no implementado aún";
}

watch(authError, (newError) => {
  if (newError) errorMessage.value = newError;
});
</script>

<template>
  <div>
    <h1 class="text-4xl font-black text-black mb-2 uppercase tracking-tighter">
      Bienvenido
    </h1>
    <p class="text-gray-600 mb-8 text-sm font-medium">
      Ingresa tus credenciales para acceder al sistema.
    </p>

    <!-- Error Alert -->
    <div
      v-if="errorMessage"
      class="mb-6 p-4 bg-red-50 border-2 border-black flex items-start gap-3 shadow-[4px_4px_0px_0px_rgba(220,38,38,1)]"
    >
      <UiIcon name="error" size="sm" class="text-black mt-0.5" />
      <p class="text-black text-sm font-bold">
        {{ errorMessage }}
      </p>
    </div>

    <!-- Google Login -->
    <button
      class="w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-black bg-white hover:bg-gray-50 text-black transition-all font-bold uppercase text-xs tracking-widest mb-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
      @click="loginWithGoogle"
    >
      <UiIcon name="i-logos-google-icon" size="sm" />
      Continuar con Google
    </button>

    <!-- Divider -->
    <div class="relative mb-8">
      <div class="absolute inset-0 flex items-center">
        <div class="w-full border-t-2 border-dashed border-gray-300" />
      </div>
      <div class="relative flex justify-center text-xs uppercase">
        <span
          class="px-3 bg-white text-gray-500 font-mono font-bold tracking-widest"
        >
          O continúa con email
        </span>
      </div>
    </div>

    <!-- Login Form -->
    <form class="space-y-6" @submit.prevent="onSubmit">
      <div class="space-y-2">
        <label
          for="email"
          class="text-[10px] font-mono font-bold tracking-widest uppercase text-black block"
        >
          Email
        </label>
        <input
          id="email"
          v-model="form.email"
          type="email"
          placeholder="tu@email.com"
          class="w-full bg-white border-2 border-black px-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all font-medium"
          :class="{ 'border-red-500': fieldErrors.email }"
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
        <div class="flex items-center justify-between">
          <label
            for="password"
            class="text-[10px] font-mono font-bold tracking-widest uppercase text-black block"
          >
            Contraseña
          </label>
        </div>
        <input
          id="password"
          v-model="form.password"
          type="password"
          placeholder="••••••••"
          class="w-full bg-white border-2 border-black px-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all font-medium"
          :class="{ 'border-red-500': fieldErrors.password }"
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

      <div class="flex items-center justify-between pt-2">
        <label class="flex items-center gap-2 cursor-pointer group select-none">
          <div class="relative">
            <input
              v-model="form.remember"
              type="checkbox"
              class="peer sr-only"
            />
            <div
              class="w-5 h-5 border-2 border-black bg-white peer-checked:bg-black transition-all"
            />
            <div
              class="absolute inset-0 flex items-center justify-center text-white opacity-0 peer-checked:opacity-100 pointer-events-none"
            >
              <UiIcon name="check" size="xs" />
            </div>
          </div>
          <span
            class="text-xs text-gray-600 group-hover:text-black font-bold uppercase tracking-wide transition-colors"
          >
            Recordarme
          </span>
        </label>

        <NuxtLink
          :to="localePath('/auth/forgot-password')"
          class="text-xs text-black font-bold underline decoration-2 hover:bg-black hover:text-white transition-all px-1"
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
        class="w-full"
      >
        <UiIcon v-if="loading" name="refresh" size="sm" class="animate-spin" />
        {{ loading ? "VERIFICANDO..." : "INICIAR SESIÓN" }}
      </UiButton>
    </form>

    <div class="mt-8 pt-6 border-t-2 border-black">
      <p class="text-center text-sm text-gray-600 font-medium">
        ¿No tienes cuenta?
        <NuxtLink
          :to="localePath('/auth/register')"
          class="font-black text-black underline decoration-2 hover:bg-black hover:text-white transition-colors px-1"
        >
          Regístrate ahora
        </NuxtLink>
      </p>
    </div>
  </div>
</template>
