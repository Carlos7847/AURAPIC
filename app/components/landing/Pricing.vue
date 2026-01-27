<script setup lang="ts">
const localePath = useLocalePath();

interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  isPopular: boolean;
}

const pricingPlans: PricingPlan[] = [
  {
    name: "STARTER",
    price: "0",
    description: "Perfect for testing the engine.",
    features: [
      "10 Credits / mo",
      "Standard HD Export",
      "1 User Seat",
      "Community Support",
    ],
    cta: "Start Free",
    isPopular: false,
  },
  {
    name: "PRO",
    price: "29",
    description: "For professional sellers.",
    features: [
      "500 Credits / mo",
      "4K Ultra-Res Export",
      "Batch Processing",
      "Priority Support",
      "API Access",
    ],
    cta: "Get Pro",
    isPopular: true,
  },
  {
    name: "BUSINESS",
    price: "99",
    description: "High volume operations.",
    features: [
      "Unlimited Credits*",
      "Custom Models",
      "Dedicated Server",
      "SLA Agreement",
      "White Label",
    ],
    cta: "Contact Sales",
    isPopular: false,
  },
];
</script>

<template>
  <section id="pricing" class="border-b border-black bg-[#FAFAFA]">
    <!-- Section Header -->
    <UiSectionHeader number="03" label="INVESTMENT" title="PRICING" />

    <!-- Pricing Cards Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 w-full bg-black gap-px">
      <div
        v-for="plan in pricingPlans"
        :key="plan.name"
        :class="[
          'p-12 flex flex-col relative group transition-all duration-300',
          plan.isPopular
            ? 'bg-black text-white ring-4 ring-black ring-offset-4 ring-offset-white scale-[1.02] z-10'
            : 'bg-white hover:bg-gray-50',
        ]"
      >
        <!-- Popular Badge -->
        <div
          v-if="plan.isPopular"
          class="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-yellow-500 text-black text-[10px] font-bold px-6 py-2 uppercase font-mono tracking-widest rounded-full shadow-lg"
        >
          ⭐ Recommended
        </div>

        <!-- Plan Name -->
        <h3
          :class="[
            'text-lg font-bold uppercase mb-2',
            plan.isPopular ? 'text-white/80' : 'text-black',
          ]"
        >
          {{ plan.name }}
        </h3>

        <!-- Price -->
        <div class="flex items-baseline gap-1 mb-8">
          <span
            :class="[
              'text-5xl font-black tracking-tighter',
              plan.isPopular ? 'text-white' : 'text-black',
            ]"
          >
            ${{ plan.price }}
          </span>
          <span
            :class="[
              'text-sm font-medium',
              plan.isPopular ? 'text-white/60' : 'text-gray-500',
            ]"
          >
            / mo
          </span>
        </div>

        <!-- Description -->
        <p
          :class="[
            'text-sm mb-8 border-b pb-8 min-h-[60px]',
            plan.isPopular
              ? 'text-white/70 border-white/20'
              : 'text-gray-500 border-gray-100',
          ]"
        >
          {{ plan.description }}
        </p>

        <!-- Features List -->
        <ul class="flex-grow space-y-4 mb-12">
          <li
            v-for="feature in plan.features"
            :key="feature"
            :class="[
              'flex items-start gap-3 text-sm font-medium',
              plan.isPopular ? 'text-white/90' : 'text-gray-700',
            ]"
          >
            <UiIcon
              name="check_circle"
              size="xs"
              :filled="true"
              :weight="700"
              :class="plan.isPopular ? 'text-amber-400' : 'text-black'"
            />
            {{ feature }}
          </li>
        </ul>

        <!-- CTA Button -->
        <NuxtLink :to="localePath('/auth/register')">
          <UiButton
            v-if="!plan.isPopular"
            variant="outline"
            :shadow="false"
            rounded="none"
            block
            class="py-4"
          >
            {{ plan.cta }}
          </UiButton>
          <button
            v-else
            class="w-full py-4 font-bold tracking-widest uppercase transition-all duration-300 bg-white text-black border-2 border-white hover:bg-amber-400 hover:border-amber-400"
          >
            {{ plan.cta }}
          </button>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
