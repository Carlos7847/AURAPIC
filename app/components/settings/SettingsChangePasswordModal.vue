<script setup lang="ts">
const api = useApi();

// Modal state
const isOpen = defineModel<boolean>({ default: false });

// Form state
const formState = reactive({
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
});

const isLoading = ref(false);
const errorMessage = ref("");
const successMessage = ref("");

function resetForm() {
  formState.currentPassword = "";
  formState.newPassword = "";
  formState.confirmPassword = "";
  errorMessage.value = "";
  successMessage.value = "";
}

function closeModal() {
  isOpen.value = false;
}

// Reset form when modal opens
watch(isOpen, (open) => {
  if (open) {
    resetForm();
  }
});

async function handleSubmit() {
  errorMessage.value = "";
  successMessage.value = "";

  if (formState.newPassword !== formState.confirmPassword) {
    errorMessage.value = "Las contraseñas no coinciden.";
    return;
  }

  if (formState.newPassword.length < 8) {
    errorMessage.value =
      "La nueva contraseña debe tener al menos 8 caracteres.";
    return;
  }

  isLoading.value = true;

  try {
    await api.request("/auth/change-password", {
      method: "POST",
      body: {
        currentPassword: formState.currentPassword,
        newPassword: formState.newPassword,
      },
    });

    successMessage.value = "Contraseña actualizada exitosamente.";
    setTimeout(() => {
      closeModal();
    }, 1500);
  } catch (err: unknown) {
    const errorObj = err as { message?: string };
    errorMessage.value = errorObj.message || "Error al cambiar la contraseña.";
  } finally {
    isLoading.value = false;
  }
}
</script>

<template>
  <UModal v-model:open="isOpen">
    <template #content>
      <div class="p-6 space-y-6 bg-zinc-900">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-semibold text-white">Cambiar Contraseña</h3>
          <button class="text-zinc-400 hover:text-white" @click="closeModal">
            <UIcon name="i-lucide-x" class="w-5 h-5" />
          </button>
        </div>

        <div
          v-if="successMessage"
          class="p-4 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center gap-3"
        >
          <UIcon name="i-lucide-check-circle" class="w-5 h-5 text-green-500" />
          <p class="text-green-400 text-sm">{{ successMessage }}</p>
        </div>

        <div
          v-if="errorMessage"
          class="p-4 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-3"
        >
          <UIcon name="i-lucide-alert-circle" class="w-5 h-5 text-red-500" />
          <p class="text-red-400 text-sm">{{ errorMessage }}</p>
        </div>

        <form class="space-y-4" @submit.prevent="handleSubmit">
          <div class="space-y-2">
            <label class="text-sm font-medium text-zinc-300"
              >Contraseña actual</label
            >
            <input
              v-model="formState.currentPassword"
              type="password"
              class="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              placeholder="Tu contraseña actual"
              required
            />
          </div>

          <div class="space-y-2">
            <label class="text-sm font-medium text-zinc-300"
              >Nueva contraseña</label
            >
            <input
              v-model="formState.newPassword"
              type="password"
              class="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              placeholder="Mínimo 8 caracteres"
              required
              minlength="8"
            />
          </div>

          <div class="space-y-2">
            <label class="text-sm font-medium text-zinc-300"
              >Confirmar nueva contraseña</label
            >
            <input
              v-model="formState.confirmPassword"
              type="password"
              class="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              placeholder="Repite la nueva contraseña"
              required
            />
          </div>

          <div class="flex gap-3 pt-4">
            <button
              type="button"
              class="flex-1 px-4 py-2.5 rounded-lg border border-white/10 text-zinc-300 hover:text-white hover:bg-white/5 transition-colors font-medium"
              @click="closeModal"
            >
              Cancelar
            </button>
            <button
              type="submit"
              class="flex-1 btn-primary"
              :disabled="isLoading"
            >
              <UIcon
                v-if="isLoading"
                name="i-lucide-loader-2"
                class="w-4 h-4 animate-spin"
              />
              {{ isLoading ? "Guardando..." : "Cambiar Contraseña" }}
            </button>
          </div>
        </form>
      </div>
    </template>
  </UModal>
</template>
