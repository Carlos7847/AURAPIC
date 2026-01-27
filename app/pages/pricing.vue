<script setup lang="ts">
import type { CreditPackage } from "~/composables/usePayments";

useSeoMeta({
  title: "Precios y Planes",
  description:
    "Descubre los planes de AuraPic. Empieza gratis y escala según tus necesidades de edición de fotos con IA.",
});

const { packages, fetchPackages, createPaymentPreference, loading, error } =
  usePayments();
// const localePath = useLocalePath();
const processingPackageId = ref<string | null>(null);

onMounted(async () => {
  await fetchPackages();
});

async function handleBuyClick(pkg: CreditPackage) {
  if (processingPackageId.value) return; // Prevent double-click

  processingPackageId.value = pkg.id;

  try {
    const { initPoint } = await createPaymentPreference({
      packageId: pkg.id,
    });

    // Redirect to Mercado Pago checkout
    window.location.href = initPoint;
  } catch (err) {
    console.error("Failed to create payment preference:", err);
    processingPackageId.value = null;
  }
}

// Helper to format currency
function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: currency || "USD",
  }).format(price);
}

// Helper to calculate price per credit
function pricePerCredit(pkg: CreditPackage) {
  return (pkg.price / pkg.credits).toFixed(2);
}
</script>

<template>
  <div class="py-12 lg:py-20">
    <UContainer>
      <div class="text-center mb-12">
        <h1
          class="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4"
        >
          Planes y Precios
        </h1>
        <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Compra créditos para procesar tus imágenes con IA. Sin suscripciones,
          paga solo por lo que uses.
        </p>
      </div>

      <!-- Loading State -->
      <div
        v-if="loading && packages.length === 0"
        class="flex justify-center py-12"
      >
        <UIcon
          name="i-lucide-loader-2"
          class="w-8 h-8 animate-spin text-indigo-500"
        />
      </div>

      <!-- Error State -->
      <UAlert
        v-else-if="error"
        color="error"
        variant="subtle"
        icon="i-lucide-alert-circle"
        :title="error"
        class="mb-8"
      />

      <!-- Packages Grid -->
      <div
        v-else
        class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16"
      >
        <div
          v-for="pkg in packages"
          :key="pkg.id"
          class="relative glass-panel p-8 hover:shadow-xl transition-all"
          :class="pkg.metadata?.popular && 'ring-2 ring-indigo-500'"
        >
          <!-- Popular Badge -->
          <div
            v-if="pkg.metadata?.popular"
            class="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-indigo-500 text-white text-xs font-bold uppercase"
          >
            {{ pkg.metadata.badge || "Más Popular" }}
          </div>

          <!-- Package Info -->
          <div class="text-center mb-6">
            <h3 class="text-2xl font-bold text-white mb-2">
              {{ pkg.name }}
            </h3>
            <div class="flex items-baseline justify-center gap-1">
              <span class="text-4xl font-black text-white">{{
                pkg.credits
              }}</span>
              <span class="text-zinc-400">créditos</span>
            </div>
          </div>

          <!-- Price -->
          <div class="text-center mb-6 pb-6 border-b border-white/10">
            <div class="text-3xl font-bold text-white mb-1">
              {{ formatPrice(pkg.price, pkg.currency) }}
            </div>
            <div class="text-sm text-zinc-400">
              {{ formatPrice(Number(pricePerCredit(pkg)), pkg.currency) }} por
              crédito
            </div>
            <div
              v-if="pkg.metadata?.discount"
              class="text-xs text-green-400 font-medium mt-2"
            >
              Ahorra {{ Math.round(pkg.metadata.discount * 100) }}%
            </div>
          </div>

          <!-- Features -->
          <ul class="space-y-3 mb-8">
            <li class="flex items-center gap-2 text-sm text-zinc-300">
              <UIcon
                name="i-lucide-check"
                class="w-4 h-4 text-green-500 shrink-0"
              />
              <span>Procesamiento de alta calidad</span>
            </li>
            <li class="flex items-center gap-2 text-sm text-zinc-300">
              <UIcon
                name="i-lucide-check"
                class="w-4 h-4 text-green-500 shrink-0"
              />
              <span>Modo E-commerce Pro</span>
            </li>
            <li class="flex items-center gap-2 text-sm text-zinc-300">
              <UIcon
                name="i-lucide-check"
                class="w-4 h-4 text-green-500 shrink-0"
              />
              <span>Sin fecha de expiración</span>
            </li>
            <li class="flex items-center gap-2 text-sm text-zinc-300">
              <UIcon
                name="i-lucide-check"
                class="w-4 h-4 text-green-500 shrink-0"
              />
              <span>Soporte prioritario</span>
            </li>
          </ul>

          <!-- Buy Button -->
          <button
            :disabled="processingPackageId === pkg.id"
            class="w-full px-6 py-3 rounded-xl font-medium transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            :class="
              pkg.metadata?.popular
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'
            "
            @click="handleBuyClick(pkg)"
          >
            <UIcon
              :name="
                processingPackageId === pkg.id
                  ? 'i-lucide-loader-2'
                  : 'i-lucide-shopping-cart'
              "
              class="w-5 h-5"
              :class="processingPackageId === pkg.id && 'animate-spin'"
            />
            {{
              processingPackageId === pkg.id ? "Procesando..." : "Comprar Ahora"
            }}
          </button>
        </div>
      </div>

      <!-- FAQ Section -->
      <h2
        class="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center"
      >
        Preguntas Frecuentes
      </h2>

      <div class="max-w-3xl mx-auto">
        <UAccordion
          :items="[
            {
              label: '¿Qué son los créditos?',
              content:
                'Cada crédito te permite procesar una imagen con IA. Los créditos no expiran y puedes usarlos cuando quieras.',
            },
            {
              label: '¿Cómo funciona el pago?',
              content:
                'Procesamos pagos de forma segura a través de Mercado Pago. Aceptamos tarjetas de crédito/débito, transferencias bancarias y pagos en efectivo.',
            },
            {
              label: '¿Cuándo recibo mis créditos?',
              content:
                'Los créditos se agregan automáticamente a tu cuenta en cuanto se confirma el pago. Para pagos con tarjeta, esto sucede al instante. Para transferencias o efectivo, puede tomar 1-2 días hábiles.',
            },
            {
              label: '¿Puedo obtener un reembolso?',
              content:
                'Los créditos no son reembolsables una vez comprados. Sin embargo, nunca expiran, así que puedes usarlos en cualquier momento.',
            },
            {
              label: '¿Necesito una suscripción?',
              content:
                'No, AuraPic funciona con un sistema de créditos prepagos. Compras solo los créditos que necesitas, sin compromisos mensuales.',
            },
            {
              label: '¿Hay descuentos por volumen?',
              content:
                'Sí, cuantos más créditos compres, menor es el precio por crédito. Consulta los paquetes disponibles arriba.',
            },
          ]"
        />
      </div>

      <!-- CTA Section -->
      <div
        class="mt-16 text-center bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 rounded-2xl p-8"
      >
        <h3 class="text-2xl font-bold text-white mb-2">
          ¿Tienes un proyecto grande?
        </h3>
        <p class="text-zinc-400 mb-6 max-w-xl mx-auto">
          Si necesitas procesar más de 500 imágenes al mes, contáctanos para
          planes empresariales personalizados.
        </p>
        <a
          href="mailto:sales@aurapic.com"
          class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium transition-colors border border-white/10"
        >
          <UIcon name="i-lucide-mail" class="w-5 h-5" />
          Contactar Ventas
        </a>
      </div>
    </UContainer>
  </div>
</template>
