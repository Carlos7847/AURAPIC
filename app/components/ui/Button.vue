<script setup lang="ts">
interface Props {
  variant?: "solid" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  rounded?: "none" | "md" | "full";
  shadow?: boolean;
  block?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: "solid",
  size: "md",
  rounded: "full",
  shadow: true,
  block: false,
});

const variantClasses = computed(() => {
  const variants = {
    solid:
      "bg-black text-white border-2 border-black hover:bg-white hover:text-black",
    outline:
      "bg-transparent text-black border border-black hover:bg-black hover:text-white",
    ghost: "bg-transparent text-black hover:bg-black/5",
  };
  return variants[props.variant];
});

const sizeClasses = computed(() => {
  const sizes = {
    sm: "px-4 py-2 text-[10px]",
    md: "px-6 py-3 text-xs",
    lg: "px-10 py-5 text-sm",
  };
  return sizes[props.size];
});

const roundedClasses = computed(() => {
  const roundings = {
    none: "rounded-none",
    md: "rounded-md",
    full: "rounded-full",
  };
  return roundings[props.rounded];
});

const shadowClasses = computed(() => {
  if (!props.shadow) return "";
  return "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]";
});
</script>

<template>
  <button
    :class="[
      'font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer',
      'inline-flex items-center justify-center gap-2',
      variantClasses,
      sizeClasses,
      roundedClasses,
      shadowClasses,
      { 'w-full': block },
    ]"
  >
    <slot />
  </button>
</template>
