<script setup lang="ts">
const sliderRef = ref<HTMLElement | null>(null)
useSlider(sliderRef)

const beforeImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDW6K63PqxfletxBx9GXl0raEI8DEnIOq-30YtJNXRBw-iHY6C4V-DWdfyjRxX0Gzpk87b48Weg6vGyhJ3-yBOwfeUecjfX6SBGN0jsevBFszLmPsWStpd0ps1HqsMtkNNMV4xrGb_AU44cbDpe2KkaU_ru6JQKzSxD2TEG6hgBP4YiWuF0xuJ_qwU4haOYySA7zBzXWf-81UKRIG83l_mPA-f-iiTikn--Ej7AXyb34AYi-Vp3LX68qMNY16uu-5qq62MVxui3pA'
const afterImage = 'https://lh3.googleusercontent.com/aida-public/AB6AXuApmePe_iTz2Obvk_7aA_9c9LTHMEvKDFUbqLPx9CcBuvOX6MN2Z1bdaoRHvC0MQBMpqGvFHNtQpvagv2qk__Oa2wjczSN-nVKfMlfOQGL_QrtlYK317dTgs8cIaRZhKsU1jZ_CNlUVLLUWd7IaBziD-bYRsSTLlZBpGdZ-yaZJvPCn0gihB0g38cHYVd-PoT_K7TYsu8d6ZrUPlHA7bz4hGEGR0mWLzVoRaKWJz4eUktClBIpuMGdonIfPyXvHsIOVeFOqTO5cNSA'
</script>

<template>
  <section class="border-b border-black bg-white w-full">
    <div class="w-full h-[60vh] md:h-[800px] relative group overflow-hidden">
      <div ref="sliderRef" class="interactive-slider bg-gray-100">
        <!-- Before Image -->
        <img 
          :src="beforeImage" 
          alt="Original" 
          class="slider-image slider-before"
        />
        
        <!-- After Image -->
        <img 
          :src="afterImage" 
          alt="Enhanced" 
          class="slider-image slider-after"
        />
        
        <!-- Handle -->
        <div class="slider-handle" />
        
        <!-- Labels -->
        <div class="absolute top-8 left-8 z-30 pointer-events-none">
          <UiBadge variant="default" size="md">
            RAW INPUT source.jpg
          </UiBadge>
        </div>
        <div class="absolute bottom-8 right-8 z-30 pointer-events-none">
          <UiBadge variant="solid" size="md">
            RENDER OUTPUT_4K.png
          </UiBadge>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.interactive-slider {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #fff;
}

.slider-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.slider-before {
  clip-path: polygon(0 0, 50% 0, 50% 100%, 0 100%);
  z-index: 10;
  filter: grayscale(100%);
}

.slider-handle {
  position: absolute;
  top: 0;
  left: 50%;
  width: 1px;
  height: 100%;
  background: #ffffff;
  cursor: ew-resize;
  transform: translateX(-50%);
  z-index: 20;
  box-shadow: 0 0 20px rgba(0,0,0,0.5);
}

.slider-handle::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 16px;
  height: 16px;
  background: #000;
  border: 2px solid #fff;
  border-radius: 50%;
  transform: translate(-50%, -50%);
}
</style>
