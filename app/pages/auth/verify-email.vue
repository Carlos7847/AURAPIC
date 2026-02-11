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
const toast = useToast();

const token = computed(() => route.query.token as string | undefined);
const isVerifying = ref(false);
const isVerified = ref(false);
const errorMessage = ref("");

onMounted(async () => {
  if (token.value) {
    await verifyEmail(token.value);
  }
});

async function verifyEmail(_verificationToken: string) {
  isVerifying.value = true;
  errorMessage.value = "";

  try {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    isVerified.value = true;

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
  toast.add({
    title: "Email reenviado",
    description: "Revisa tu bandeja de entrada en unos momentos.",
    icon: "i-lucide-mail",
    color: "neutral",
  });
}
</script>

<template>
  <div class="text-center">
    <!-- Verifying state -->
    <template v-if="isVerifying">
      <div
        class="w-16 h-16 mx-auto mb-8 border-2 border-black bg-white flex items-center justify-center shadow-[4px_4px_0px_0px_#000]"
      >
        <UIcon
          name="i-lucide-loader-2"
          class="w-8 h-8 text-black animate-spin"
        />
      </div>
      <h1 class="text-2xl font-black text-black mb-2 uppercase">
        Verificando...
      </h1>
      <p class="text-gray-600 font-medium">Por favor espera un momento</p>
    </template>

    <!-- Success state -->
    <template v-else-if="isVerified">
      <div
        class="w-20 h-20 mx-auto mb-8 bg-green-50 border-2 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000]"
      >
        <UIcon name="i-lucide-check-circle" class="w-10 h-10 text-black" />
      </div>
      <h1 class="text-2xl font-black text-black mb-4 uppercase">
        ¡Email Verificado!
      </h1>
      <p class="text-gray-600 mb-8 font-medium">
        Tu cuenta ha sido activada correctamente.<br />Redirigiendo al panel...
      </p>
      <NuxtLink :to="localePath('/app')">
        <UiButton variant="solid" block> Ir al Panel </UiButton>
      </NuxtLink>
    </template>

    <!-- Error state -->
    <template v-else-if="errorMessage">
      <div
        class="w-16 h-16 mx-auto mb-6 bg-red-100 border-2 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000]"
      >
        <UIcon name="i-lucide-x-circle" class="w-8 h-8 text-black" />
      </div>
      <h1 class="text-2xl font-black text-black mb-2 uppercase">Error</h1>
      <p class="text-gray-600 mb-8 font-medium">
        {{ errorMessage }}
      </p>
      <UiButton variant="outline" @click="resendEmail">
        Reenviar validación
      </UiButton>
    </template>

    <!-- Waiting for verification (no token) -->
    <template v-else>
      <div
        class="w-20 h-20 mx-auto mb-8 border-2 border-black bg-white flex items-center justify-center shadow-[4px_4px_0px_0px_#000]"
      >
        <UiIcon name="i-lucide-mail" class="w-10 h-10 text-black" />
      </div>
      <h1
        class="text-3xl font-black text-black mb-4 uppercase tracking-tighter"
      >
        Verifica tu <span class="font-mono">Email</span>
      </h1>
      <p class="text-gray-600 mb-2 font-medium">
        Hemos enviado un enlace a tu correo.
      </p>
      <p class="text-sm text-gray-500 mb-8 font-medium">
        Si no lo ves, revisa tu carpeta de spam.
      </p>

      <div class="space-y-4">
        <UiButton variant="outline" block @click="resendEmail">
          <UiIcon name="refresh" size="sm" class="mr-2" />
          Reenviar email
        </UiButton>

        <NuxtLink
          :to="localePath('/auth/login')"
          class="block text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors"
        >
          Volver al login
        </NuxtLink>
      </div>
    </template>
  </div>
</template>
