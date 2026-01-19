<script setup lang="ts">
interface Props {
  variant?: 'default' | 'elevated' | 'interactive'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  border?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  padding: 'md',
  border: true
})

const variantClasses = computed(() => {
  const variants = {
    default: 'bg-white',
    elevated: 'bg-white shadow-md',
    interactive: 'bg-white hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:-translate-x-1 hover:border-black transition-all duration-300'
  }
  return variants[props.variant]
})

const paddingClasses = computed(() => {
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-8',
    lg: 'p-12'
  }
  return paddings[props.padding]
})

const borderClasses = computed(() => {
  return props.border ? 'border border-black/10' : ''
})
</script>

<template>
  <div
    :class="[
      variantClasses,
      paddingClasses,
      borderClasses,
      'relative'
    ]"
  >
    <slot />
  </div>
</template>
