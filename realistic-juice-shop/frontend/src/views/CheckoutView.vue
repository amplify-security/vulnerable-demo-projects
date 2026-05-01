<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const cart = useCartStore()
const router = useRouter()

const placing = ref(false)
const placedOrderId = ref('')
const error = ref('')

async function handleCheckout() {
  placing.value = true
  error.value = ''
  try {
    const order = await cart.checkout()
    placedOrderId.value = order.id
    setTimeout(() => router.push({ name: 'orders' }), 1500)
  } catch {
    error.value = 'Could not place order.'
  } finally {
    placing.value = false
  }
}
</script>

<template>
  <section class="bg-white rounded-lg p-6 shadow-sm">
    <h1 class="text-2xl font-bold text-juice-700 mb-4">{{ $t('cart.checkout') }}</h1>
    <p v-if="placedOrderId" class="text-green-700">{{ $t('checkout.placed') }} ({{ placedOrderId.slice(0, 8) }}…)</p>
    <p v-else-if="error" class="text-red-600">{{ error }}</p>
    <button
      v-if="!placedOrderId"
      class="bg-juice-500 hover:bg-juice-600 text-white px-4 py-2 rounded disabled:opacity-50"
      :disabled="placing"
      @click="handleCheckout"
    >{{ placing ? $t('checkout.placing') : $t('cart.checkout') }}</button>
  </section>
</template>
