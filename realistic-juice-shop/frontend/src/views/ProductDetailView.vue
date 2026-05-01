<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductsStore, type Product } from '@/stores/products'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import PriceTag from '@/components/PriceTag.vue'

const route = useRoute()
const router = useRouter()
const productsStore = useProductsStore()
const auth = useAuthStore()
const cart = useCartStore()

const product = ref<Product | null>(null)
const adding = ref(false)
const error = ref('')

onMounted(async () => {
  try {
    product.value = await productsStore.fetchOne(String(route.params.slug))
  } catch {
    error.value = 'Product not found.'
  }
})

async function handleAdd() {
  if (!auth.isAuthenticated) {
    router.push({ name: 'login', query: { next: route.fullPath } })
    return
  }
  if (!product.value) return
  adding.value = true
  try {
    await cart.add(product.value.id, 1)
    router.push({ name: 'cart' })
  } finally {
    adding.value = false
  }
}
</script>

<template>
  <p v-if="error" class="text-red-600">{{ error }}</p>
  <article v-else-if="product" class="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white rounded-lg p-6 shadow-sm">
    <div class="aspect-square rounded bg-juice-100 flex items-center justify-center text-6xl">🧃</div>
    <div>
      <h1 class="text-2xl font-bold text-juice-700 mb-2">{{ product.name }}</h1>
      <p class="text-gray-700 mb-4">{{ product.description }}</p>
      <div class="mb-4 text-xl"><PriceTag :price-cents="product.priceCents" /></div>
      <button
        class="bg-juice-500 hover:bg-juice-600 text-white px-4 py-2 rounded disabled:opacity-50"
        :disabled="adding"
        @click="handleAdd"
      >{{ adding ? '…' : $t('products.addToCart') }}</button>
    </div>
  </article>
</template>
