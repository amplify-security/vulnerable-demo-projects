<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PriceTag from './PriceTag.vue'
import type { Product } from '@/stores/products'

defineProps<{ product: Product }>()
</script>

<template>
  <RouterLink
    :to="{ name: 'product-detail', params: { slug: product.slug } }"
    class="block rounded-lg border border-juice-100 bg-white p-4 shadow-sm transition hover:shadow-md"
  >
    <div class="aspect-square w-full rounded bg-juice-100 mb-3 flex items-center justify-center text-juice-500 text-3xl">
      🧃
    </div>
    <h3 class="font-semibold text-lg text-juice-700">{{ product.name }}</h3>
    <p class="text-sm text-gray-600 line-clamp-2 mb-2">{{ product.description }}</p>
    <PriceTag :price-cents="product.priceCents" />
  </RouterLink>
</template>
