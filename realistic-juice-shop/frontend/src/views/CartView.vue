<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import PriceTag from '@/components/PriceTag.vue'

const cart = useCartStore()
const router = useRouter()

onMounted(() => {
  cart.fetch()
})
</script>

<template>
  <section>
    <h1 class="text-2xl font-bold text-juice-700 mb-4">{{ $t('nav.cart') }}</h1>
    <p v-if="cart.items.length === 0" class="text-gray-600">{{ $t('cart.empty') }}</p>
    <div v-else class="bg-white rounded-lg shadow-sm divide-y">
      <div v-for="i in cart.items" :key="i.id" class="p-4 flex items-center gap-4">
        <div class="w-16 h-16 rounded bg-juice-100 flex items-center justify-center text-2xl">🧃</div>
        <div class="flex-1">
          <h3 class="font-semibold">{{ i.product.name }}</h3>
          <div class="text-sm text-gray-600">×{{ i.quantity }}</div>
        </div>
        <PriceTag :price-cents="i.product.priceCents * i.quantity" />
        <button class="text-red-600 hover:underline text-sm" @click="cart.remove(i.id)">{{ $t('cart.remove') }}</button>
      </div>
      <div class="p-4 flex items-center justify-between">
        <strong>{{ $t('cart.total') }}</strong>
        <PriceTag :price-cents="cart.totalCents" />
      </div>
      <div class="p-4">
        <button
          class="w-full bg-juice-500 hover:bg-juice-600 text-white py-2 rounded"
          @click="router.push({ name: 'checkout' })"
        >{{ $t('cart.checkout') }}</button>
      </div>
    </div>
  </section>
</template>
