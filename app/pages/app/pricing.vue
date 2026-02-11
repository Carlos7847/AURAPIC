<script setup lang="ts">
import type { CreditPackage } from "~/composables/usePayments";
import { PRICING_FAQ } from "~/constants/faq";

definePageMeta({
  layout: "dashboard",
});

useSeoMeta({
  title: "Comprar Créditos — AuraPic",
  description:
    "Compra créditos para procesar tus imágenes con IA. Sin suscripciones, paga solo por lo que uses.",
});

const { packages, fetchPackages, createPaymentPreference, loading, error } =
  usePayments();

const processingPackageId = ref<string | null>(null);

onMounted(async () => {
  await fetchPackages();
});

async function handleBuyClick(pkg: CreditPackage) {
  if (processingPackageId.value) return;
  processingPackageId.value = pkg.id;

  try {
    const { initPoint } = await createPaymentPreference({
      packageId: pkg.id,
      providerCode: "mercadopago",
    });

    window.location.href = initPoint;
  } catch (err) {
    console.error("Failed to create payment preference:", err);
    processingPackageId.value = null;
  }
}
</script>

<template>
  <div>
    <!-- Pricing Grid -->
    <section>
      <!-- Loading State -->
      <div
        v-if="loading && packages.length === 0"
        class="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <PricingSkeleton v-for="i in 3" :key="i" />
      </div>

      <!-- Error State -->
      <SharedErrorState
        v-else-if="error"
        :error="error"
        :retry-fn="fetchPackages"
        retry-label="Reintentar"
      />

      <!-- Packages Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <PricingCard
          v-for="pkg in packages"
          :key="pkg.id"
          :pkg="pkg"
          :processing="processingPackageId === pkg.id"
          @buy="handleBuyClick"
        />
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="mt-12">
      <h2 class="text-2xl font-black uppercase tracking-tight text-black mb-8">
        Preguntas Frecuentes
      </h2>

      <div
        class="bg-white rounded-2xl border border-gray-200 divide-y divide-gray-100"
      >
        <details v-for="(faq, index) in PRICING_FAQ" :key="index" class="group">
          <summary
            class="flex items-center justify-between cursor-pointer list-none select-none px-6 py-5"
          >
            <span class="font-semibold text-sm text-black pr-4">
              {{ faq.question }}
            </span>
            <UIcon
              name="i-lucide-plus"
              class="w-5 h-5 text-gray-400 group-open:rotate-45 transition-transform duration-300 flex-shrink-0"
            />
          </summary>
          <div class="px-6 pb-5">
            <p class="text-sm text-gray-500 leading-relaxed max-w-2xl">
              {{ faq.answer }}
            </p>
          </div>
        </details>
      </div>
    </section>

    <!-- Enterprise CTA -->
    <section
      class="mt-12 bg-black text-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
    >
      <div class="max-w-lg">
        <h2 class="text-3xl font-black tracking-tight uppercase mb-3">
          ¿Proyecto Grande?
        </h2>
        <p class="text-gray-400 leading-relaxed">
          Si necesitas procesar más de 500 imágenes al mes, contáctanos para
          planes empresariales personalizados.
        </p>
      </div>
      <a
        href="mailto:sales@aurapic.com"
        class="px-8 py-4 bg-white text-black font-bold text-sm uppercase tracking-wider rounded-xl hover:bg-amber-400 transition-colors flex items-center gap-3 flex-shrink-0"
      >
        <UIcon name="i-lucide-mail" class="w-5 h-5" />
        Contactar Ventas
      </a>
    </section>
  </div>
</template>
