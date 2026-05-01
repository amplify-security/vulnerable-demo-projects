<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { api } from '@/api/client'
import PriceTag from '@/components/PriceTag.vue'

type OrderItem = { id: string; quantity: number; unitPriceCents: number; product: { name: string } }
type Order = { id: string; totalCents: number; status: string; createdAt: string; items: OrderItem[] }

const orders = ref<Order[]>([])
const loading = ref(false)

onMounted(async () => {
  loading.value = true
  try {
    const { data } = await api.get<Order[]>('/orders')
    orders.value = data
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <section>
    <h1 class="text-2xl font-bold text-juice-700 mb-4">{{ $t('nav.orders') }}</h1>
    <p v-if="loading">Loading…</p>
    <p v-else-if="orders.length === 0" class="text-gray-600">No orders yet.</p>
    <div v-else class="space-y-4">
      <article v-for="o in orders" :key="o.id" class="bg-white rounded-lg p-4 shadow-sm">
        <header class="flex justify-between mb-2">
          <span class="font-mono text-xs text-gray-500">{{ o.id.slice(0, 8) }}…</span>
          <span class="text-xs uppercase text-gray-500">{{ o.status }}</span>
        </header>
        <ul class="text-sm divide-y">
          <li v-for="i in o.items" :key="i.id" class="py-1 flex justify-between">
            <span>{{ i.product.name }} ×{{ i.quantity }}</span>
            <PriceTag :price-cents="i.unitPriceCents * i.quantity" />
          </li>
        </ul>
        <footer class="flex justify-between mt-2 pt-2 border-t font-semibold">
          <span>{{ $t('cart.total') }}</span>
          <PriceTag :price-cents="o.totalCents" />
        </footer>
      </article>
    </div>
  </section>
</template>
