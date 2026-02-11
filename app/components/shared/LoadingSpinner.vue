<script setup lang="ts">
interface Props {
  size?: "sm" | "md" | "lg";
  color?: string;
}

const props = withDefaults(defineProps<Props>(), {
  size: "md",
  color: "black",
});

const sizeClasses = computed(() => {
  switch (props.size) {
    case "sm":
      return "w-4 h-4";
    case "lg":
      return "w-10 h-10";
    default:
      return "w-8 h-8";
  }
});
</script>

<template>
  <UIcon
    name="i-lucide-loader-2"
    :class="[sizeClasses, `text-${color}`, 'animate-spin']"
  />
</template>
