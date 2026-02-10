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
  if (!pwd) return { score: 0, label: "", color: "neutral" };

  let score = 0;
  if (pwd.length >= 8) score++;
  if (pwd.length >= 12) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;

  if (score <= 2) return { score: 1, label: "Débil", color: "error" as const };
  if (score <= 4)
    return { score: 2, label: "Media", color: "warning" as const };
  return { score: 3, label: "Fuerte", color: "success" as const };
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

// Watch for auth errors
watch(authError, (newError) => {
  if (newError) {
    errorMessage.value = newError;
  }
});
</script>

<template>
  <div>
    <!-- No token error -->
    <template v-if="!token">
      <div class="text-center">
        <div
          class="w-16 h-16 mx-auto mb-6 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center"
        >
          <UIcon name="i-lucide-alert-triangle" class="w-8 h-8 text-red-600" />
        </div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Enlace inválido
        </h1>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Este enlace de restablecimiento no es válido o ha expirado.
        </p>
        <UButton :to="localePath('/auth/forgot-password')">
          Solicitar nuevo enlace
        </UButton>
      </div>
    </template>

    <!-- Success state -->
    <template v-else-if="isSuccess">
      <div class="text-center">
        <div
          class="w-16 h-16 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center"
        >
          <UIcon name="i-lucide-check-circle" class="w-8 h-8 text-green-600" />
        </div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          ¡Contraseña actualizada!
        </h1>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Tu contraseña ha sido restablecida exitosamente. Redirigiendo al
          inicio de sesión...
        </p>
        <UButton :to="localePath('/auth/login')"> Iniciar Sesión </UButton>
      </div>
    </template>

    <!-- Form state -->
    <template v-else>
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Crea una nueva contraseña
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mb-8">
        Ingresa tu nueva contraseña a continuación.
      </p>

      <!-- Error Alert -->
      <UAlert
        v-if="errorMessage"
        color="error"
        variant="subtle"
        icon="i-lucide-alert-circle"
        :title="errorMessage"
        class="mb-6"
        :close-button="{ icon: 'i-lucide-x', color: 'error', variant: 'link' }"
        @close="errorMessage = ''"
      />

      <form class="space-y-4" @submit.prevent="onSubmit">
        <UFormField label="Nueva contraseña" required>
          <UInput
            v-model="form.password"
            type="password"
            placeholder="Mínimo 8 caracteres"
            icon="i-lucide-lock"
            size="lg"
            autocomplete="new-password"
          />
          <!-- Password strength indicator -->
          <div v-if="form.password" class="mt-2 flex items-center gap-2">
            <div
              class="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"
            >
              <div
                class="h-full transition-all duration-300"
                :class="{
                  'w-1/3 bg-red-500': passwordStrength.score === 1,
                  'w-2/3 bg-amber-500': passwordStrength.score === 2,
                  'w-full bg-green-500': passwordStrength.score === 3,
                }"
              />
            </div>
            <span
              class="text-xs font-medium"
              :class="{
                'text-red-500': passwordStrength.score === 1,
                'text-amber-500': passwordStrength.score === 2,
                'text-green-500': passwordStrength.score === 3,
              }"
            >
              {{ passwordStrength.label }}
            </span>
          </div>
        </UFormField>

        <UFormField label="Confirmar contraseña" required>
          <UInput
            v-model="form.confirmPassword"
            type="password"
            placeholder="Repite tu contraseña"
            icon="i-lucide-lock"
            size="lg"
            autocomplete="new-password"
            :color="
              form.confirmPassword && !passwordsMatch ? 'error' : undefined
            "
          />
          <p
            v-if="form.confirmPassword && !passwordsMatch"
            class="mt-1 text-sm text-red-500"
          >
            Las contraseñas no coinciden
          </p>
        </UFormField>

        <UButton
          type="submit"
          size="lg"
          block
          :loading="loading"
          :disabled="!form.password || !form.confirmPassword || !passwordsMatch"
        >
          Restablecer Contraseña
        </UButton>
      </form>
    </template>
  </div>
</template>
