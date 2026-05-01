<script setup lang="ts">
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'

const auth = useAuthStore()
const cart = useCartStore()
const router = useRouter()

function handleLogout() {
  auth.logout()
  cart.clear()
  router.push({ name: 'products' })
}
</script>

<template>
  <nav class="bg-juice-600 text-white shadow">
    <div class="mx-auto max-w-5xl flex items-center justify-between px-4 py-3">
      <RouterLink :to="{ name: 'products' }" class="text-xl font-bold">
        🧃 Realistic Juice Shop
      </RouterLink>
      <div class="flex items-center gap-4 text-sm">
        <RouterLink :to="{ name: 'products' }" class="hover:underline">{{ $t('nav.products') }}</RouterLink>
        <RouterLink v-if="auth.isAuthenticated" :to="{ name: 'cart' }" class="hover:underline">
          {{ $t('nav.cart') }}
          <span v-if="cart.itemCount" class="ml-1 inline-block rounded-full bg-white text-juice-700 px-2 py-0.5 text-xs">{{ cart.itemCount }}</span>
        </RouterLink>
        <RouterLink v-if="auth.isAuthenticated" :to="{ name: 'orders' }" class="hover:underline">{{ $t('nav.orders') }}</RouterLink>
        <span v-if="auth.user" class="opacity-80">{{ auth.user.displayName }}</span>
        <button v-if="auth.isAuthenticated" class="hover:underline" @click="handleLogout">{{ $t('nav.logout') }}</button>
        <RouterLink v-else :to="{ name: 'login' }" class="hover:underline">{{ $t('nav.login') }}</RouterLink>
      </div>
    </div>
  </nav>
</template>
