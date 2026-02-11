<script setup lang="ts">
useDashboardInit();
</script>

<template>
  <div class="flex min-h-screen">
    <LayoutDashboardSidebar />

    <main class="flex-1 flex flex-col bg-white min-w-0">
      <LayoutDashboardHeader>
        <slot name="title">Dashboard</slot>
      </LayoutDashboardHeader>

      <div class="p-8 space-y-8">
        <slot />
      </div>
    </main>
  </div>
</template>
