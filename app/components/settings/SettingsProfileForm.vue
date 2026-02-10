<script setup lang="ts">
const { user: authUser, fetchUserProfile } = useAuth();
const api = useApi();

// Local state for form editing
const user = reactive({
  fullName: authUser.value?.fullName || "",
  email: authUser.value?.email || "",
});

// Sync with auth user when loaded
watch(
  () => authUser.value,
  (newUser) => {
    if (newUser) {
      user.fullName = newUser.fullName || "";
      user.email = newUser.email;
    }
  },
  { immediate: true },
);

const isLoading = ref(false);
const successMessage = ref("");
const errorMessage = ref("");

async function handleSubmit() {
  isLoading.value = true;
  successMessage.value = "";
  errorMessage.value = "";

  try {
    await api.request("/auth/profile", {
      method: "PATCH",
      body: { fullName: user.fullName },
    });

    // Refresh global state
    await fetchUserProfile();

    successMessage.value = "Perfil actualizado correctamente";
  } catch (err: unknown) {
    const errorObj = err as { message?: string };
    console.error("Error updating profile:", err);
    errorMessage.value = errorObj.message || "Error al actualizar perfil";
  } finally {
    isLoading.value = false;
  }
}
</script>

<template>
  <div class="glass-panel p-6 mb-6">
    <h2 class="text-lg font-semibold text-white mb-6 flex items-center gap-2">
      <UIcon name="i-lucide-user-circle" class="w-5 h-5 text-indigo-400" />
      Información Personal
    </h2>

    <div
      v-if="successMessage"
      class="mb-6 p-4 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center gap-3"
    >
      <UIcon name="i-lucide-check-circle" class="w-5 h-5 text-green-500" />
      <p class="text-green-400 text-sm font-medium">
        {{ successMessage }}
      </p>
    </div>

    <div
      v-if="errorMessage"
      class="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-3"
    >
      <UIcon name="i-lucide-alert-circle" class="w-5 h-5 text-red-500" />
      <p class="text-red-400 text-sm font-medium">
        {{ errorMessage }}
      </p>
    </div>

    <form class="space-y-6" @submit.prevent="handleSubmit">
      <div class="space-y-2">
        <label class="text-sm font-medium text-zinc-300">Nombre completo</label>
        <div class="relative">
          <input
            v-model="user.fullName"
            type="text"
            class="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2.5 pl-10 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            placeholder="Tu nombre"
          />
          <UIcon
            name="i-lucide-user"
            class="absolute left-3 top-3 w-4 h-4 text-zinc-500"
          />
        </div>
      </div>

      <div class="space-y-2">
        <label class="text-sm font-medium text-zinc-300">Email</label>
        <div class="relative">
          <input
            v-model="user.email"
            type="email"
            disabled
            class="w-full bg-white/5 border border-white/5 rounded-lg px-4 py-2.5 pl-10 text-zinc-400 cursor-not-allowed"
          />
          <UIcon
            name="i-lucide-mail"
            class="absolute left-3 top-3 w-4 h-4 text-zinc-600"
          />
        </div>
        <p class="text-xs text-zinc-600">
          El email no se puede cambiar por seguridad.
        </p>
      </div>

      <div class="pt-2">
        <button type="submit" class="btn-primary" :disabled="isLoading">
          <UIcon
            v-if="isLoading"
            name="i-lucide-loader-2"
            class="w-4 h-4 animate-spin"
          />
          {{ isLoading ? "Guardando..." : "Guardar Cambios" }}
        </button>
      </div>
    </form>
  </div>
</template>
