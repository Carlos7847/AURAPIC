<script setup lang="ts">
definePageMeta({
  layout: "auth",
});

useSeoMeta({
  title: "Verificar Email",
  robots: "noindex",
});

const localePath = useLocalePath();
const route = useRoute();

// Check if there's a token in the URL (from email link)
const token = computed(() => route.query.token as string | undefined);
const isVerifying = ref(false);
const isVerified = ref(false);
const errorMessage = ref("");

// If token exists, verify automatically
onMounted(async () => {
  if (token.value) {
    await verifyEmail(token.value);
  }
});

async function verifyEmail(verificationToken: string) {
  isVerifying.value = true;
  errorMessage.value = "";

  try {
    // TODO: Implement actual email verification
    console.log("Verifying token:", verificationToken);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    isVerified.value = true;

    // Redirect to dashboard after a delay
    setTimeout(() => {
      navigateTo(localePath("/app"));
    }, 2000);
  } catch (err: unknown) {
    const errorObj = err as { message?: string };
    errorMessage.value = errorObj.message || "Error al verificar el email";
  } finally {
    isVerifying.value = false;
  }
}

async function resendEmail() {
  // TODO: Implement resend verification email
  console.log("Resending verification email");
}
</script>

<template>
  <div class="text-center">
    <!-- Verifying state -->
    <template v-if="isVerifying">
      <div
        class="w-16 h-16 mx-auto mb-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center"
      >
        <UIcon
          name="i-lucide-loader-2"
          class="w-8 h-8 text-blue-600 animate-spin"
        />
      </div>
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Verificando tu email...
      </h1>
      <p class="text-gray-600 dark:text-gray-400">
        Por favor espera un momento
      </p>
    </template>

    <!-- Success state -->
    <template v-else-if="isVerified">
      <div
        class="w-16 h-16 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center"
      >
        <UIcon name="i-lucide-check-circle" class="w-8 h-8 text-green-600" />
      </div>
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        ¡Email verificado!
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mb-6">
        Tu cuenta ha sido activada. Redirigiendo al panel...
      </p>
      <UButton :to="localePath('/app')"> Ir al Panel </UButton>
    </template>

    <!-- Error state -->
    <template v-else-if="errorMessage">
      <div
        class="w-16 h-16 mx-auto mb-6 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center"
      >
        <UIcon name="i-lucide-x-circle" class="w-8 h-8 text-red-600" />
      </div>
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Error de verificación
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mb-6">
        {{ errorMessage }}
      </p>
      <UButton @click="resendEmail"> Reenviar email de verificación </UButton>
    </template>

    <!-- Waiting for verification (no token) -->
    <template v-else>
      <div
        class="w-16 h-16 mx-auto mb-6 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center"
      >
        <UIcon name="i-lucide-mail" class="w-8 h-8 text-blue-600" />
      </div>
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Revisa tu bandeja de entrada
      </h1>
      <p class="text-gray-600 dark:text-gray-400 mb-2">
        Hemos enviado un enlace de verificación a tu email.
      </p>
      <p class="text-sm text-gray-500 dark:text-gray-500 mb-8">
        Si no lo ves, revisa tu carpeta de spam.
      </p>

      <div class="space-y-4">
        <UButton color="neutral" variant="outline" block @click="resendEmail">
          <UIcon name="i-lucide-refresh-cw" class="w-4 h-4 mr-2" />
          Reenviar email
        </UButton>

        <NuxtLink
          :to="localePath('/auth/login')"
          class="block text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600"
        >
          ← Volver al inicio de sesión
        </NuxtLink>
      </div>
    </template>
  </div>
</template>
