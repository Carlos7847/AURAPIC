<script setup lang="ts">
interface Props {
  name: string;
  filled?: boolean;
  weight?: 100 | 200 | 300 | 400 | 500 | 600 | 700;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
}

const props = withDefaults(defineProps<Props>(), {
  filled: false,
  weight: 400,
  size: "md",
});

const sizeClasses = computed(() => {
  const sizes = {
    xs: "text-sm",
    sm: "text-base",
    md: "text-xl",
    lg: "text-3xl",
    xl: "text-4xl",
  };
  return sizes[props.size];
});

const fontVariation = computed(() => {
  return `font-variation-settings: 'FILL' ${props.filled ? 1 : 0}, 'wght' ${props.weight}`;
});
</script>

<template>
  <span
    class="material-symbols-outlined"
    :class="sizeClasses"
    :style="fontVariation"
  >
    {{ name }}
  </span>
</template>
