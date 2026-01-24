import type { Ref } from "vue";

/**
 * Composable para manejar el slider interactivo de comparación before/after
 * Uses template refs for better encapsulation
 */
export function useSlider(containerRef: Ref<HTMLElement | null>) {
  const isDragging = ref(false);

  const updateSlider = (clientX: number) => {
    const slider = containerRef.value;
    if (!slider) return;

    const handle = slider.querySelector(".slider-handle") as HTMLElement;
    const beforeImage = slider.querySelector(".slider-before") as HTMLElement;

    if (!handle || !beforeImage) return;

    const rect = slider.getBoundingClientRect();
    let x = clientX - rect.left;
    x = Math.max(0, Math.min(x, rect.width));

    const percent = (x / rect.width) * 100;
    handle.style.left = `${percent}%`;
    beforeImage.style.clipPath = `polygon(0 0, ${percent}% 0, ${percent}% 100%, 0 100%)`;
  };

  const initSlider = () => {
    const slider = containerRef.value;
    if (!slider) return;

    const handle = slider.querySelector(".slider-handle") as HTMLElement;
    if (!handle) return;

    const startDrag = () => {
      isDragging.value = true;
    };
    const stopDrag = () => {
      isDragging.value = false;
    };

    // Mouse events
    handle.addEventListener("mousedown", startDrag);
    window.addEventListener("mouseup", stopDrag);
    window.addEventListener("mousemove", (e: MouseEvent) => {
      if (isDragging.value) updateSlider(e.clientX);
    });

    // Touch events
    handle.addEventListener("touchstart", startDrag);
    window.addEventListener("touchend", stopDrag);
    window.addEventListener("touchmove", (e: TouchEvent) => {
      if (isDragging.value && e.touches.length > 0) {
        const touch = e.touches[0];
        if (touch) {
          updateSlider(touch.clientX);
        }
      }
    });
  };

  onMounted(() => {
    initSlider();
  });

  return {
    isDragging,
  };
}
