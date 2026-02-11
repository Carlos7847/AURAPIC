<script setup lang="ts">
import { mapErrorToUserMessage } from "~/utils/errorMapper";
import { ERROR_MESSAGES } from "~/constants";

definePageMeta({
  layout: "auth",
});

useSeoMeta({
  title: "Restablecer Contraseña — AuraPic",
  description: "Crea una nueva contraseña para tu cuenta.",
  robots: "noindex",
});

const localePath = useLocalePath();
const route = useRoute();
const { resetPassword, loading, error: authError } = useAuth();

const token = computed(() => route.query.token as string | undefined);

const form = reactive({
  password: "",
  confirmPassword: "",
});

const isSuccess = ref(false);
const errorMessage = ref("");

// Password strength indicator
const passwordStrength = computed(() => {
  const pwd = form.password;
  if (!pwd) return { score: 0, label: "", percentage: 0 };

  let score = 0;
  if (pwd.length >= 8) score++;
  if (pwd.length >= 12) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;

  if (score <= 2) return { score: 1, label: "Débil", percentage: 33 };
  if (score <= 4) return { score: 2, label: "Media", percentage: 66 };
  return { score: 3, label: "Fuerte", percentage: 100 };
});

const passwordsMatch = computed(() => {
  return (
    form.password &&
    form.confirmPassword &&
    form.password === form.confirmPassword
  );
});

async function onSubmit() {
  if (!token.value) {
    errorMessage.value = "Token inválido";
    return;
  }

  if (form.password !== form.confirmPassword) {
    errorMessage.value = "Las contraseñas no coinciden";
    return;
  }

  errorMessage.value = "";

  try {
    await resetPassword({
      token: token.value,
      newPassword: form.password,
    });

    isSuccess.value = true;

    // Redirect to login after delay
    setTimeout(() => {
      navigateTo(localePath("/auth/login"));
    }, 3000);
  } catch (err) {
    errorMessage.value = mapErrorToUserMessage(
      err,
      ERROR_MESSAGES.RESET_PASSWORD,
    );
  }
}

watch(authError, (newError) => {
  if (newError) errorMessage.value = newError;
});
</script>

<template>
  <div>
    <!-- No token error -->
    <template v-if="!token">
      <div class="text-center">
        <div
          class="w-16 h-16 mx-auto mb-6 bg-red-100 border-2 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000]"
        >
          <UIcon name="i-lucide-alert-triangle" class="w-8 h-8 text-black" />
        </div>
        <h1 class="text-2xl font-black text-black mb-2 uppercase">
          Enlace inválido
        </h1>
        <p class="text-gray-600 mb-8 font-medium">
          Este enlace de restablecimiento ha expirado.
        </p>
        <NuxtLink :to="localePath('/auth/forgot-password')">
          <UiButton variant="solid" block> Solicitar nuevo enlace </UiButton>
        </NuxtLink>
      </div>
    </template>

    <!-- Success state -->
    <template v-else-if="isSuccess">
      <div class="text-center">
        <div
          class="w-20 h-20 mx-auto mb-8 bg-green-50 border-2 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000]"
        >
          <UIcon name="i-lucide-check-circle" class="w-10 h-10 text-black" />
        </div>
        <h1 class="text-2xl font-black text-black mb-4 uppercase">
          ¡Contraseña Actualizada!
        </h1>
        <p class="text-gray-600 mb-8 font-medium">
          Tu contraseña ha sido restablecida.<br />Redirigiendo al login...
        </p>
        <NuxtLink :to="localePath('/auth/login')">
          <UiButton variant="solid" block> Iniciar Sesión </UiButton>
        </NuxtLink>
      </div>
    </template>

    <!-- Form state -->
    <template v-else>
      <h1
        class="text-3xl font-black text-black mb-2 uppercase tracking-tighter"
      >
        Nueva <span class="font-mono">Contraseña</span>
      </h1>
      <p class="text-gray-600 mb-8 text-sm font-medium">
        Crea una contraseña segura para tu cuenta.
      </p>

      <!-- Error Alert -->
      <div
        v-if="errorMessage"
        class="mb-6 p-4 bg-red-50 border-2 border-black flex items-start gap-3 shadow-[4px_4px_0px_0px_#000]"
      >
        <UiIcon name="error" size="sm" class="text-black mt-0.5" />
        <p class="text-black text-sm font-bold">
          {{ errorMessage }}
        </p>
      </div>

      <form class="space-y-6" @submit.prevent="onSubmit">
        <div class="space-y-2">
          <label
            for="password"
            class="text-[10px] font-mono font-bold tracking-widest uppercase text-black block"
          >
            Nueva contraseña
          </label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            placeholder="Mínimo 8 caracteres"
            class="w-full bg-white border-2 border-black px-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all font-medium"
            autocomplete="new-password"
            required
            minlength="8"
            maxlength="128"
          />

          <!-- Password strength -->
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
        </div>

        <div class="space-y-2">
          <label
            for="confirmPassword"
            class="text-[10px] font-mono font-bold tracking-widest uppercase text-black block"
          >
            Confirmar contraseña
          </label>
          <input
            id="confirmPassword"
            v-model="form.confirmPassword"
            type="password"
            placeholder="Repite tu contraseña"
            class="w-full bg-white border-2 border-black px-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all font-medium"
            :class="{
              'border-red-500 bg-red-50':
                form.confirmPassword && !passwordsMatch,
            }"
            autocomplete="new-password"
            required
            aria-label="Confirmar contraseña"
            :aria-invalid="!!(form.confirmPassword && !passwordsMatch)"
            aria-describedby="confirm-password-error"
          />
          <p
            v-if="form.confirmPassword && !passwordsMatch"
            id="confirm-password-error"
            class="text-xs text-red-600 font-bold tracking-wide mt-1"
          >
            Las contraseñas no coinciden
          </p>
        </div>

        <UiButton
          type="submit"
          variant="solid"
          size="lg"
          block
          :shadow="true"
          :loading="loading"
          :disabled="!form.password || !form.confirmPassword || !passwordsMatch"
        >
          Restablecer Contraseña
        </UiButton>
      </form>
    </template>
  </div>
</template>
