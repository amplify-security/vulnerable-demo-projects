import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { api } from '@/api/client'
import type { Product } from './products'

export type CartItem = {
  id: string
  cartId: string
  productId: string
  quantity: number
  product: Product
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const loading = ref(false)

  const itemCount = computed(() => items.value.reduce((s, i) => s + i.quantity, 0))
  const totalCents = computed(() =>
    items.value.reduce((s, i) => s + i.product.priceCents * i.quantity, 0)
  )

  async function fetch() {
    loading.value = true
    try {
      const { data } = await api.get('/cart')
      items.value = data.items
    } finally {
      loading.value = false
    }
  }

  async function add(productId: string, quantity = 1) {
    await api.post('/cart/items', { productId, quantity })
    await fetch()
  }

  async function remove(itemId: string) {
    await api.delete(`/cart/items/${itemId}`)
    await fetch()
  }

  async function checkout() {
    const { data } = await api.post('/orders/checkout')
    items.value = []
    return data
  }

  function clear() {
    items.value = []
  }

  return { items, loading, itemCount, totalCents, fetch, add, remove, checkout, clear }
})
