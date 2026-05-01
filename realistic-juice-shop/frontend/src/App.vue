<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import NavBar from '@/components/NavBar.vue'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'

const auth = useAuthStore()
const cart = useCartStore()

onMounted(() => {
  if (auth.isAuthenticated) {
    cart.fetch().catch(() => auth.logout())
  }
})
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <NavBar />
    <main class="flex-1 mx-auto w-full max-w-5xl px-4 py-6">
      <RouterView />
    </main>
  </div>
</template>
