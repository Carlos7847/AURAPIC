<script setup lang="ts">
import { mapErrorToUserMessage } from "~/utils/errorMapper";
import { ERROR_MESSAGES } from "~/constants";

definePageMeta({
  layout: "auth",
});

useSeoMeta({
  title: "Crear Cuenta — AuraPic",
  description:
    "Regístrate gratis en AuraPic y empieza a transformar tus fotos de producto con IA.",
});

const localePath = useLocalePath();
const { register, loading, error: authError } = useAuth();

// Form state
const form = reactive({
  fullName: "",
  email: "",
  password: "",
  acceptTerms: false,
});

const errorMessage = ref("");
const fieldErrors = ref<Record<string, string>>({});

function validateFieldLocal(
  field: "fullName" | "email" | "password" | "acceptTerms",
) {
  const error = validateField(registerSchema, field, form[field]);
  if (error) {
    fieldErrors.value[field] = error;
  } else {
    const { [field]: _, ...rest } = fieldErrors.value;
    fieldErrors.value = rest;
  }
}

// Password strength indicator
const passwordStrength = computed(() => {
  const pwd = form.password;
  if (!pwd) return { score: 0, label: "", color: "bg-gray-200", percentage: 0 };

  let score = 0;
  if (pwd.length >= 8) score++;
  if (pwd.length >= 12) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;

  if (score <= 2)
    return { score: 1, label: "Débil", color: "bg-red-500", percentage: 33 };
  if (score <= 4)
    return { score: 2, label: "Media", color: "bg-amber-500", percentage: 66 };
  return { score: 3, label: "Fuerte", color: "bg-green-500", percentage: 100 };
});

const isSuccess = ref(false);
const redirectTimeout = ref<NodeJS.Timeout | null>(null);

async function onSubmit() {
  const result = validate(registerSchema, form);

  if (!result.success) {
    fieldErrors.value = result.errors;
    errorMessage.value = "Por favor corrige los errores";
    return;
  }

  errorMessage.value = "";
  fieldErrors.value = {};

  try {
    await register({
      fullName: form.fullName,
      email: form.email,
      password: form.password,
    });

    const registeredEmail = form.email;
    form.fullName = "";
    form.email = "";
    form.password = "";
    isSuccess.value = true;

    redirectTimeout.value = setTimeout(() => {
      navigateTo({
        path: localePath("/auth/login"),
        query: { email: registeredEmail },
      });
    }, 2000);
  } catch (err: unknown) {
    errorMessage.value = mapErrorToUserMessage(err, ERROR_MESSAGES.REGISTER);
  }
}

async function registerWithGoogle() {
  // TODO: Implement Google OAuth
  errorMessage.value = "Google OAuth no implementado aún";
}

watch(authError, (newError) => {
  if (newError) errorMessage.value = newError;
});

onBeforeUnmount(() => {
  if (redirectTimeout.value) clearTimeout(redirectTimeout.value);
});
</script>

<template>
  <div>
    <h1 class="text-4xl font-black text-black mb-2 uppercase tracking-tighter">
      Crear <span class="font-mono">Cuenta</span>
    </h1>
    <p class="text-gray-600 mb-8 text-sm font-medium">
      10 créditos gratis para empezar tu viaje.
    </p>

    <!-- Success Alert -->
    <div
      v-if="isSuccess"
      class="mb-6 p-4 bg-green-50 border-2 border-black flex items-start gap-4 shadow-[4px_4px_0px_0px_#000]"
    >
      <div
        class="w-6 h-6 bg-green-500 text-white flex items-center justify-center border border-black"
      >
        <UiIcon name="check" size="xs" />
      </div>
      <div>
        <p class="text-black text-sm font-black uppercase tracking-wide">
          ¡Cuenta creada exitosamente!
        </p>
        <p class="text-gray-600 text-xs mt-1 font-medium font-mono">
          Redireccionando al login...
        </p>
      </div>
    </div>

    <!-- Error Alert -->
    <div
      v-if="errorMessage && !isSuccess"
      class="mb-6 p-4 bg-red-50 border-2 border-black flex items-start gap-3 shadow-[4px_4px_0px_0px_#000]"
    >
      <UiIcon name="error" size="sm" class="text-black mt-0.5" />
      <p class="text-black text-sm font-bold">
        {{ errorMessage }}
      </p>
    </div>

    <div v-if="!isSuccess">
      <!-- Google Register -->
      <button
        class="w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-black bg-white hover:bg-gray-50 text-black transition-all font-bold uppercase text-xs tracking-widest mb-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
        @click="registerWithGoogle"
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
            O regístrate con email
          </span>
        </div>
      </div>

      <!-- Register Form -->
      <form class="space-y-6" @submit.prevent="onSubmit">
        <div class="space-y-2">
          <label
            for="fullName"
            class="text-[10px] font-mono font-bold tracking-widest uppercase text-black block"
          >
            Nombre Completo
          </label>
          <input
            id="fullName"
            v-model="form.fullName"
            type="text"
            placeholder="Juan Pérez"
            class="w-full bg-white border-2 border-black px-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all font-medium"
            :class="{ 'border-red-500': fieldErrors.fullName }"
            autocomplete="name"
            minlength="2"
            maxlength="100"
            required
            aria-label="Nombre completo"
            :aria-invalid="!!fieldErrors.fullName"
            aria-describedby="fullName-error"
            @blur="validateFieldLocal('fullName')"
            @input="fieldErrors.fullName = ''"
          />
          <span
            v-if="fieldErrors.fullName"
            id="fullName-error"
            class="text-xs text-red-600 font-bold tracking-wide mt-1 block"
          >
            {{ fieldErrors.fullName }}
          </span>
        </div>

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
          <label
            for="password"
            class="text-[10px] font-mono font-bold tracking-widest uppercase text-black block"
          >
            Contraseña
          </label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            placeholder="Mínimo 8 caracteres"
            class="w-full bg-white border-2 border-black px-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all font-medium"
            :class="{ 'border-red-500': fieldErrors.password }"
            autocomplete="new-password"
            required
            minlength="8"
            maxlength="128"
            aria-label="Contraseña"
            :aria-invalid="!!fieldErrors.password"
            aria-describedby="password-error"
            @blur="validateFieldLocal('password')"
            @input="fieldErrors.password = ''"
          />

          <!-- Password strength indicator -->
          <div v-if="form.password" class="pt-2 flex items-center gap-3">
            <div
              class="flex-1 h-3 bg-gray-100 border border-black p-0.5 flex gap-0.5"
            >
              <div
                class="h-full bg-black transition-all duration-300"
                :style="{ width: `${passwordStrength.percentage}%` }"
              />
            </div>
            <span
              class="text-[10px] font-mono font-bold text-black w-14 text-right uppercase"
            >
              {{ passwordStrength.label }}
            </span>
          </div>

          <span
            v-if="fieldErrors.password"
            class="text-xs text-red-600 font-bold tracking-wide mt-1 block"
          >
            {{ fieldErrors.password }}
          </span>
        </div>

        <div class="flex items-start gap-3 pt-2">
          <label
            class="flex items-start gap-3 cursor-pointer group select-none"
          >
            <div class="relative mt-0.5">
              <input
                id="terms"
                v-model="form.acceptTerms"
                type="checkbox"
                required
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
            <span class="text-xs text-gray-600 font-medium leading-relaxed">
              Acepto los
              <NuxtLink
                :to="localePath('/terms')"
                target="_blank"
                class="text-black font-bold underline decoration-2 hover:bg-black hover:text-white transition-colors px-0.5"
                >Términos de Uso</NuxtLink
              >
              y la
              <NuxtLink
                :to="localePath('/privacy')"
                target="_blank"
                class="text-black font-bold underline decoration-2 hover:bg-black hover:text-white transition-colors px-0.5"
                >Política de Privacidad</NuxtLink
              >
            </span>
          </label>
        </div>

        <UiButton
          type="submit"
          variant="solid"
          size="lg"
          block
          :shadow="true"
          :disabled="loading || !form.acceptTerms"
          class="w-full"
          :class="
            !form.acceptTerms || loading ? 'opacity-50 cursor-not-allowed' : ''
          "
        >
          <UiIcon
            v-if="loading"
            name="refresh"
            size="sm"
            class="animate-spin"
          />
          {{ loading ? "CREANDO..." : "CREAR CUENTA GRATIS" }}
        </UiButton>
      </form>
    </div>

    <div class="mt-8 pt-6 border-t-2 border-black">
      <p class="text-center text-sm text-gray-600 font-medium">
        ¿Ya tienes cuenta?
        <NuxtLink
          :to="localePath('/auth/login')"
          class="font-black text-black underline decoration-2 hover:bg-black hover:text-white transition-colors px-1"
        >
          Inicia sesión
        </NuxtLink>
      </p>
    </div>
  </div>
</template>
