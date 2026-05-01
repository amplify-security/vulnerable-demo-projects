<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'

const auth = useAuthStore()
const cart = useCartStore()
const route = useRoute()
const router = useRouter()

const email = ref('customer@juice.demo')
const password = ref('customer1234')
const error = ref('')
const submitting = ref(false)

async function handleSubmit() {
  submitting.value = true
  error.value = ''
  try {
    await auth.login(email.value, password.value)
    await cart.fetch()
    const next = (route.query.next as string) || '/products'
    router.push(next)
  } catch {
    error.value = 'Invalid email or password.'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section class="max-w-sm mx-auto bg-white rounded-lg p-6 shadow-sm">
    <h1 class="text-2xl font-bold text-juice-700 mb-4">{{ $t('login.title') }}</h1>
    <form class="space-y-3" @submit.prevent="handleSubmit">
      <label class="block">
        <span class="text-sm">{{ $t('login.email') }}</span>
        <input v-model="email" type="email" required class="w-full border rounded px-2 py-1" />
      </label>
      <label class="block">
        <span class="text-sm">{{ $t('login.password') }}</span>
        <input v-model="password" type="password" required class="w-full border rounded px-2 py-1" />
      </label>
      <p v-if="error" class="text-red-600 text-sm">{{ error }}</p>
      <button
        type="submit"
        class="w-full bg-juice-500 hover:bg-juice-600 text-white py-2 rounded disabled:opacity-50"
        :disabled="submitting"
      >{{ submitting ? '…' : $t('login.submit') }}</button>
      <p class="text-xs text-gray-500">Pre-filled: customer@juice.demo / customer1234</p>
    </form>
  </section>
</template>
