<script setup lang="ts">
import { onMounted } from 'vue'
import { useProductsStore } from '@/stores/products'
import ProductCard from '@/components/ProductCard.vue'

const products = useProductsStore()

onMounted(() => {
  products.fetchAll()
})
</script>

<template>
  <section>
    <h1 class="text-2xl font-bold text-juice-700 mb-4">Fresh juices</h1>
    <p v-if="products.loading">Loading…</p>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <ProductCard v-for="p in products.items" :key="p.id" :product="p" />
    </div>
  </section>
</template>
