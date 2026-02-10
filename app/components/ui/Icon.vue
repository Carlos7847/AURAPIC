<script setup lang="ts">
/**
 * Icon component wrapper around Nuxt UI's UIcon
 * Standardizes sizes and styling
 */
interface Props {
  name: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  // Legacy props kept for compatibility (ignored in Lucide)
  filled?: boolean;
  weight?: number;
}

const props = withDefaults(defineProps<Props>(), {
  size: "md",
  filled: false,
  weight: 400,
});

const sizeClasses = computed(() => {
  const sizes = {
    xs: "w-4 h-4",
    sm: "w-5 h-5",
    md: "w-6 h-6",
    lg: "w-8 h-8",
    xl: "w-10 h-10",
  };
  return sizes[props.size] || sizes.md;
});
</script>

<template>
  <UIcon :name="name" :class="[sizeClasses, 'shrink-0']" />
</template>
