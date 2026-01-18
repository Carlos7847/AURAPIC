<script setup lang="ts">
useSeoMeta({
  title: 'Precios y Planes',
  description: 'Descubre los planes de AuraPic. Empieza gratis y escala según tus necesidades de edición de fotos con IA.'
})
</script>

<template>
  <div class="py-12 lg:py-20">
    <UContainer>
      <div class="text-center mb-12">
        <h1 class="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Planes y Precios
        </h1>
        <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Elige el plan que mejor se adapte a tus necesidades. Todos incluyen acceso a nuestra tecnología de IA.
        </p>
      </div>
    </UContainer>

    <!-- Reuse pricing section from landing -->
    <LandingPricingSection />

    <!-- FAQ Section -->
    <UContainer class="py-16">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
        Preguntas Frecuentes
      </h2>

      <div class="max-w-3xl mx-auto">
        <UAccordion
          :items="[
            {
              label: '¿Qué son los créditos?',
              content: 'Cada crédito te permite procesar una imagen. Los créditos se renuevan cada mes según tu plan.'
            },
            {
              label: '¿Puedo cambiar de plan?',
              content: 'Sí, puedes actualizar o bajar tu plan en cualquier momento. Los cambios se aplican en tu próximo ciclo de facturación.'
            },
            {
              label: '¿Hay un período de prueba?',
              content: 'El plan gratuito incluye 10 créditos mensuales para que pruebes el servicio sin compromiso.'
            },
            {
              label: '¿Qué métodos de pago aceptan?',
              content: 'Aceptamos tarjetas de crédito/débito y Mercado Pago para mayor comodidad en Latinoamérica.'
            },
            {
              label: '¿Puedo cancelar cuando quiera?',
              content: 'Sí, no hay contratos. Puedes cancelar tu suscripción en cualquier momento desde tu panel de control.'
            }
          ]"
        />
      </div>
    </UContainer>
  </div>
</template>
