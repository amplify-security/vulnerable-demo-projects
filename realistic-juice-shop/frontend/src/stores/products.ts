import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '@/api/client'

export type Product = {
  id: string
  slug: string
  name: string
  description: string
  priceCents: number
  imageUrl: string
  inStock: number
}

export const useProductsStore = defineStore('products', () => {
  const items = ref<Product[]>([])
  const loading = ref(false)
  const loaded = ref(false)

  async function fetchAll() {
    if (loaded.value) return
    loading.value = true
    try {
      const { data } = await api.get<Product[]>('/products')
      items.value = data
      loaded.value = true
    } finally {
      loading.value = false
    }
  }

  async function fetchOne(slug: string): Promise<Product> {
    const { data } = await api.get<Product>(`/products/${slug}`)
    return data
  }

  return { items, loading, loaded, fetchAll, fetchOne }
})
