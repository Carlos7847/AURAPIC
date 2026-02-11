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

watch(authError, (newError) => {
  if (newError) errorMessage.value = newError;
});
</script>

<template>
  <div>
    <!-- Success state -->
    <template v-if="isEmailSent">
      <div class="text-center">
        <div
          class="w-20 h-20 mx-auto mb-8 bg-green-50 border-2 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000]"
        >
          <UIcon name="i-lucide-mail-check" class="w-10 h-10 text-black" />
        </div>
        <h1
          class="text-2xl font-black text-black mb-4 uppercase tracking-tighter"
        >
          Revisa tu email
        </h1>
        <p class="text-gray-600 mb-8 font-medium">
          Hemos enviado instrucciones para restablecer tu contraseña a<br />
          <strong class="text-black bg-yellow-100 px-1 border border-black">{{
            email
          }}</strong>
        </p>
        <div
          class="p-4 bg-gray-50 border-2 border-black text-left mb-8 text-sm text-gray-600"
        >
          <p class="font-bold text-black mb-1">
            <UIcon
              name="i-lucide-info"
              class="w-4 h-4 inline-block mr-1 mb-0.5"
            />
            ¿No lo ves?
          </p>
          Revisa tu carpeta de spam o promociones.
        </div>

        <NuxtLink :to="localePath('/auth/login')">
          <UiButton variant="outline" block>
            Volver al inicio de sesión
          </UiButton>
        </NuxtLink>
      </div>
    </template>

    <!-- Form state -->
    <template v-else>
      <div class="mb-8">
        <NuxtLink
          :to="localePath('/auth/login')"
          class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black mb-6 transition-colors"
        >
          <UIcon name="i-lucide-arrow-left" class="w-4 h-4" />
          Volver
        </NuxtLink>
        <h1
          class="text-3xl font-black text-black mb-2 uppercase tracking-tighter"
        >
          ¿Olvidaste tu <span class="font-mono">Pass?</span>
        </h1>
        <p class="text-gray-600 text-sm font-medium">
          Tranquilo, pasa todo el tiempo. Ingresa tu email.
        </p>
      </div>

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
            for="email"
            class="text-[10px] font-mono font-bold tracking-widest uppercase text-black block"
          >
            Email
          </label>
          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="tu@email.com"
            class="w-full bg-white border-2 border-black px-4 py-3 text-black placeholder-gray-400 focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all font-medium"
            autocomplete="email"
            required
          />
        </div>

        <UiButton
          type="submit"
          variant="solid"
          size="lg"
          block
          :shadow="true"
          :loading="loading"
          :disabled="!email"
        >
          Enviar Instrucciones
        </UiButton>
      </form>
    </template>
  </div>
</template>
