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

function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("es-PE", {
    style: "currency",
    currency: currency || "PEN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

function pricePerCredit(pkg: CreditPackage) {
  return (pkg.price / pkg.credits).toFixed(2);
}
</script>

<template>
  <div class="min-h-screen bg-[#FAFAFA] flex flex-col">
    <!-- 1. HEADER SECTION (Centrado) -->
    <div class="w-full border-b border-black bg-white">
      <div class="max-w-7xl mx-auto">
        <UiSectionHeader number="01" label="COMPRAR" title="CRÉDITOS" />
      </div>
    </div>

    <!-- 2. PRICING GRID (Centrado) -->
    <section class="w-full border-b border-black bg-[#FAFAFA]">
      <div class="max-w-7xl mx-auto bg-black border-x border-black">
        <!-- Loading State -->
        <div
          v-if="loading && packages.length === 0"
          class="grid grid-cols-1 md:grid-cols-3 w-full gap-px"
        >
          <div
            v-for="i in 3"
            :key="i"
            class="p-8 lg:p-12 flex flex-col bg-white animate-pulse"
          >
            <div class="h-6 w-24 bg-gray-200 mb-4" />
            <div class="h-12 w-32 bg-gray-200 mb-8" />
            <div class="h-16 w-full bg-gray-100 mb-8" />
            <div class="space-y-4 flex-grow mb-12">
              <div class="h-4 w-full bg-gray-100" />
              <div class="h-4 w-3/4 bg-gray-100" />
              <div class="h-4 w-5/6 bg-gray-100" />
            </div>
            <div class="h-14 w-full bg-gray-200" />
          </div>
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="p-12 bg-white text-center">
          <UiIcon
            name="i-lucide-alert-circle"
            size="xl"
            class="text-red-500 mb-4"
          />
          <p class="text-gray-700 font-medium">{{ error }}</p>
          <button
            class="mt-6 px-6 py-3 bg-black text-white font-bold tracking-widest uppercase text-xs hover:bg-gray-800 transition-colors"
            @click="fetchPackages()"
          >
            Reintentar
          </button>
        </div>

        <!-- Packages Grid -->
        <div v-else class="grid grid-cols-1 md:grid-cols-3 w-full gap-px">
          <div
            v-for="pkg in packages"
            :key="pkg.id"
            :class="[
              'p-8 lg:p-12 flex flex-col relative group transition-all duration-300',
              pkg.metadata?.popular
                ? 'bg-black text-white md:scale-[1.02] z-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)]'
                : 'bg-white hover:bg-gray-50',
            ]"
          >
            <!-- Popular Badge -->
            <div
              v-if="pkg.metadata?.popular"
              class="absolute -top-4 left-1/2 -translate-x-1/2 bg-amber-400 text-black text-[10px] font-bold px-4 py-1.5 uppercase font-mono tracking-widest border-2 border-black shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]"
            >
              ⭐ Recomendado
            </div>

            <!-- Plan Name -->
            <h3
              :class="[
                'text-lg font-bold uppercase mb-2 font-mono tracking-widest',
                pkg.metadata?.popular ? 'text-white/80' : 'text-black',
              ]"
            >
              {{ pkg.name }}
            </h3>

            <!-- Credits -->
            <div class="flex items-baseline gap-2 mb-2">
              <span
                :class="[
                  'text-5xl font-black tracking-tighter',
                  pkg.metadata?.popular ? 'text-white' : 'text-black',
                ]"
              >
                {{ pkg.credits }}
              </span>
              <span
                :class="[
                  'text-sm font-medium uppercase tracking-wider',
                  pkg.metadata?.popular ? 'text-white/60' : 'text-gray-500',
                ]"
              >
                créditos
              </span>
            </div>

            <!-- Price -->
            <div class="flex items-baseline gap-1 mb-8">
              <span
                :class="[
                  'text-3xl font-black tracking-tight',
                  pkg.metadata?.popular ? 'text-white' : 'text-black',
                ]"
              >
                {{ formatPrice(pkg.price, pkg.currency) }}
              </span>
            </div>

            <!-- Price per credit -->
            <p
              :class="[
                'text-sm mb-8 border-b pb-8',
                pkg.metadata?.popular
                  ? 'text-white/70 border-white/20'
                  : 'text-gray-500 border-gray-100',
              ]"
            >
              {{ formatPrice(Number(pricePerCredit(pkg)), pkg.currency) }} por
              crédito
              <span
                v-if="pkg.metadata?.discount"
                class="ml-2 px-2 py-0.5 text-xs font-bold uppercase border"
                :class="
                  pkg.metadata?.popular
                    ? 'border-white/30 text-amber-400'
                    : 'border-black/10 text-green-600'
                "
              >
                -{{ Math.round(pkg.metadata.discount * 100) }}%
              </span>
            </p>

            <!-- Features List -->
            <ul class="flex-grow space-y-4 mb-12">
              <li
                :class="[
                  'flex items-start gap-3 text-sm font-medium',
                  pkg.metadata?.popular ? 'text-white/90' : 'text-gray-700',
                ]"
              >
                <UiIcon
                  name="i-lucide-check-circle"
                  size="xs"
                  :filled="true"
                  :weight="700"
                  :class="
                    pkg.metadata?.popular ? 'text-amber-400' : 'text-black'
                  "
                />
                Procesamiento IA de alta calidad
              </li>
              <li
                :class="[
                  'flex items-start gap-3 text-sm font-medium',
                  pkg.metadata?.popular ? 'text-white/90' : 'text-gray-700',
                ]"
              >
                <UiIcon
                  name="i-lucide-check-circle"
                  size="xs"
                  :filled="true"
                  :weight="700"
                  :class="
                    pkg.metadata?.popular ? 'text-amber-400' : 'text-black'
                  "
                />
                Sin fecha de expiración
              </li>
              <li
                :class="[
                  'flex items-start gap-3 text-sm font-medium',
                  pkg.metadata?.popular ? 'text-white/90' : 'text-gray-700',
                ]"
              >
                <UiIcon
                  name="i-lucide-check-circle"
                  size="xs"
                  :filled="true"
                  :weight="700"
                  :class="
                    pkg.metadata?.popular ? 'text-amber-400' : 'text-black'
                  "
                />
                Uso comercial ilimitado
              </li>
              <li
                :class="[
                  'flex items-start gap-3 text-sm font-medium',
                  pkg.metadata?.popular ? 'text-white/90' : 'text-gray-700',
                ]"
              >
                <UiIcon
                  name="i-lucide-check-circle"
                  size="xs"
                  :filled="true"
                  :weight="700"
                  :class="
                    pkg.metadata?.popular ? 'text-amber-400' : 'text-black'
                  "
                />
                Soporte prioritario
              </li>
            </ul>

            <!-- CTA Button -->
            <button
              :disabled="processingPackageId === pkg.id"
              class="w-full py-4 font-bold tracking-widest uppercase text-xs transition-all duration-300 flex items-center justify-center gap-2 border-2 disabled:opacity-50 disabled:cursor-not-allowed group-hover:translate-x-[-2px] group-hover:translate-y-[-2px] group-hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              :class="
                pkg.metadata?.popular
                  ? 'bg-amber-400 text-black border-amber-400 hover:bg-white hover:border-white hover:text-black group-hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]'
                  : 'bg-transparent text-black border-black hover:bg-black hover:text-white'
              "
              @click="handleBuyClick(pkg)"
            >
              <UiIcon
                v-if="processingPackageId === pkg.id"
                name="i-lucide-loader-2"
                size="xs"
                class="animate-spin"
              />
              {{
                processingPackageId === pkg.id
                  ? "Procesando..."
                  : "Comprar Ahora"
              }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. FAQ SECTION (Centrado) -->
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

    <!-- 4. ENTERPRISE CTA (Centrado) -->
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
            class="px-10 py-5 bg-white text-black font-bold tracking-widest uppercase text-sm hover:bg-amber-400 transition-colors shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:translate-x-[4px] hover:translate-y-[4px] flex items-center gap-3 active:translate-x-[6px] active:translate-y-[6px] active:shadow-none"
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
