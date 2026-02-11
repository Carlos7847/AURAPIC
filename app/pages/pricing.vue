<script setup lang="ts">
import type { CreditPackage } from "~/composables/usePayments";
import { PRICING_FAQ } from "~/constants/faq";

definePageMeta({
  layout: "landing",
});

useSeoMeta({
  title: "Precios — AuraPic",
  description:
    "Compra créditos para procesar tus imágenes con IA. Sin suscripciones, paga solo por lo que uses.",
});

const { packages, fetchPackages, createPaymentPreference, loading, error } =
  usePayments();
const { isAuthenticated } = useAuth();
const router = useRouter();
const localePath = useLocalePath();

const processingPackageId = ref<string | null>(null);
const showAuthModal = ref(false);

onMounted(async () => {
  await fetchPackages();
});

async function handleBuyClick(pkg: CreditPackage) {
  if (!isAuthenticated.value) {
    showAuthModal.value = true;
    return;
  }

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

function goToLogin() {
  showAuthModal.value = false;
  router.push(localePath("/auth/login"));
}

function goToRegister() {
  showAuthModal.value = false;
  router.push(localePath("/auth/register"));
}
</script>

<template>
  <div class="min-h-screen bg-[#FAFAFA] flex flex-col">
    <!-- 1. HEADER SECTION -->
    <div class="w-full border-b border-black bg-white">
      <div class="max-w-7xl mx-auto">
        <UiSectionHeader number="01" label="COMPRAR" title="CRÉDITOS" />
      </div>
    </div>

    <!-- 2. PRICING GRID -->
    <section class="w-full border-b border-black bg-[#FAFAFA]">
      <div class="max-w-7xl mx-auto px-6 lg:px-12 py-16">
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
          <PricingPricingCard
            v-for="pkg in packages"
            :key="pkg.id"
            :pkg="pkg"
            :processing="processingPackageId === pkg.id"
            @buy="handleBuyClick"
          />
        </div>
      </div>
    </section>

    <!-- 3. FAQ SECTION -->
    <section class="w-full border-b border-black bg-white">
      <div class="max-w-7xl mx-auto border-x border-black/5">
        <UiSectionHeader number="02" label="DUDAS" title="FAQ" />

        <div class="px-6 lg:px-12 py-16">
          <div class="max-w-4xl mx-auto">
            <div class="divide-y divide-black/10">
              <details
                v-for="(faq, index) in PRICING_FAQ"
                :key="index"
                class="group py-6"
              >
                <summary
                  class="flex items-center justify-between cursor-pointer list-none select-none"
                >
                  <span class="font-bold text-lg uppercase tracking-wide">
                    {{ faq.question }}
                  </span>
                  <UiIcon
                    name="i-lucide-plus"
                    size="md"
                    class="group-open:rotate-45 transition-transform duration-300"
                  />
                </summary>
                <div
                  class="grid grid-rows-[0fr] group-open:grid-rows-[1fr] transition-all duration-300 ease-in-out"
                >
                  <div class="overflow-hidden">
                    <p class="mt-4 text-gray-600 leading-relaxed max-w-2xl">
                      {{ faq.answer }}
                    </p>
                  </div>
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. ENTERPRISE CTA -->
    <section class="bg-black text-white w-full">
      <div class="max-w-7xl mx-auto border-x border-white/10">
        <div
          class="px-6 lg:px-12 py-24 flex flex-col md:flex-row items-center justify-between gap-12"
        >
          <div class="max-w-xl">
            <span
              class="font-mono text-gray-500 text-xs uppercase tracking-widest mb-4 block"
            >
              03 / ENTERPRISE
            </span>
            <h2
              class="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-6"
            >
              ¿Proyecto Grande?
            </h2>
            <p class="text-gray-400 text-lg leading-relaxed">
              Si necesitas procesar más de 500 imágenes al mes, contáctanos para
              planes empresariales personalizados.
            </p>
          </div>
          <a
            href="mailto:sales@aurapic.com"
            class="px-10 py-5 bg-white text-black font-bold tracking-widest uppercase text-sm hover:bg-amber-400 transition-colors flex items-center gap-3 rounded-xl"
          >
            <UiIcon name="i-lucide-mail" size="md" />
            Contactar Ventas
          </a>
        </div>
      </div>
    </section>

    <!-- Auth Modal -->
    <UiAuthPromptModal
      v-model:open="showAuthModal"
      @login="goToLogin"
      @register="goToRegister"
    />
  </div>
</template>
