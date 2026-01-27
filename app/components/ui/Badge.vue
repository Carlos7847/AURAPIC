<script setup lang="ts">
interface Props {
  variant?: "default" | "outline" | "solid" | "status";
  size?: "sm" | "md";
}

const props = withDefaults(defineProps<Props>(), {
  variant: "default",
  size: "sm",
});

const variantClasses = computed(() => {
  const variants = {
    default: "bg-white border border-black/10 text-gray-500",
    outline: "bg-transparent border border-black text-black",
    solid: "bg-black text-white border border-black",
    status: "bg-white border border-black/10 text-gray-500",
  };
  return variants[props.variant];
});

const sizeClasses = computed(() => {
  const sizes = {
    sm: "px-3 py-1 text-[10px]",
    md: "px-4 py-1.5 text-xs",
  };
  return sizes[props.size];
});
</script>

<template>
  <span
    :class="[
      'inline-flex items-center gap-2 font-mono font-bold uppercase tracking-widest',
      variantClasses,
      sizeClasses,
    ]"
  >
    <slot name="icon" />
    <slot />
  </span>
</template>
