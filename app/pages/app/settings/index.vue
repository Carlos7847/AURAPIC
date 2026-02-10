<script setup lang="ts">
definePageMeta({
  layout: "dashboard",
});

useSeoMeta({
  title: "Ajustes",
  robots: "noindex",
});

const isPasswordModalOpen = ref(false);
</script>

<template>
  <div>
    <div class="max-w-2xl">
      <h1 class="text-2xl font-bold text-white mb-8">
        Configuración de la Cuenta
      </h1>

      <!-- Profile Section -->
      <SettingsProfileForm />

      <!-- Security Section -->
      <SettingsSecuritySection @change-password="isPasswordModalOpen = true" />

      <!-- Active Sessions Section -->
      <SettingsSessionsList />

      <!-- Danger Zone -->
      <SettingsDangerZone />
    </div>

    <!-- Change Password Modal -->
    <SettingsChangePasswordModal v-model="isPasswordModalOpen" />
  </div>
</template>
