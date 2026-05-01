import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { api } from '@/api/client'

type User = { id: string; email: string; displayName: string; role: string }

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('jwt'))
  const user = ref<User | null>(
    JSON.parse(localStorage.getItem('user') ?? 'null')
  )
  const isAuthenticated = computed(() => !!token.value)

  async function login(email: string, password: string) {
    const { data } = await api.post('/auth/login', { email, password })
    token.value = data.token
    user.value = data.user
    localStorage.setItem('jwt', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
  }

  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem('jwt')
    localStorage.removeItem('user')
  }

  return { token, user, isAuthenticated, login, logout }
})
