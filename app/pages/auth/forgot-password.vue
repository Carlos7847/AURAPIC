<script setup lang="ts">
import { mapErrorToUserMessage } from "~/utils/errorMapper";
import { ERROR_MESSAGES } from "~/constants";

definePageMeta({
  layout: "auth",
});

useSeoMeta({
  title: "Recuperar Contraseña — AuraPic",
  description: "Solicita restablecer tu contraseña.",
  robots: "noindex",
});

const localePath = useLocalePath();
const { forgotPassword, loading, error: authError } = useAuth();

const email = ref("");
const isEmailSent = ref(false);
const errorMessage = ref("");

async function onSubmit() {
  if (!email.value) return;

  errorMessage.value = "";

  try {
    await forgotPassword({ email: email.value });
    isEmailSent.value = true;
  } catch (err: unknown) {
    errorMessage.value = mapErrorToUserMessage(
      err,
      ERROR_MESSAGES.FORGOT_PASSWORD,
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
    <!-- Success state -->
    <template v-if="isEmailSent">
      <div class="text-center">
        <div
          class="w-16 h-16 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center"
        >
          <UIcon name="i-lucide-mail-check" class="w-8 h-8 text-green-600" />
        </div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Revisa tu email
        </h1>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          Hemos enviado instrucciones para restablecer tu contraseña a
          <strong class="text-gray-900 dark:text-white">{{ email }}</strong>
        </p>
        <p class="text-sm text-gray-500 mb-8">
          Si no lo ves, revisa tu carpeta de spam.
        </p>

        <NuxtLink
          :to="localePath('/auth/login')"
          class="text-sm text-blue-600 hover:text-blue-700"
        >
          ← Volver al inicio de sesión
        </NuxtLink>
      </div>
    </template>

    <!-- Form state -->
    <template v-else>
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        ¿Olvidaste tu contraseña?
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mb-8">
        Ingresa tu email y te enviaremos instrucciones para restablecerla.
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
        <UFormField label="Email" required>
          <UInput
            v-model="email"
            type="email"
            placeholder="tu@email.com"
            icon="i-lucide-mail"
            size="lg"
            autocomplete="email"
          />
        </UFormField>

        <UButton
          type="submit"
          size="lg"
          block
          :loading="loading"
          :disabled="!email"
        >
          Enviar Instrucciones
        </UButton>
      </form>

      <p class="mt-8 text-center">
        <NuxtLink
          :to="localePath('/auth/login')"
          class="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600"
        >
          ← Volver al inicio de sesión
        </NuxtLink>
      </p>
    </template>
  </div>
</template>
