import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import http from '../api/axios'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null) // { id, username, email, fullName, avatar, roles: [] }
  const accessToken = ref(null)
  const refreshToken = ref(null)
  const isReady = ref(false) // đã hydrate từ localStorage xong chưa

  const isAuthenticated = computed(() => !!accessToken.value)
  const isAdmin = computed(() => !!user.value?.roles?.includes('ROLE_ADMIN'))
  const isPremium = computed(() => !!user.value?.hasActivePremium)

  function persist() {
    if (accessToken.value) localStorage.setItem('muli_access_token', accessToken.value)
    if (refreshToken.value) localStorage.setItem('muli_refresh_token', refreshToken.value)
    if (user.value) localStorage.setItem('muli_user', JSON.stringify(user.value))
  }

  function clearPersisted() {
    localStorage.removeItem('muli_access_token')
    localStorage.removeItem('muli_refresh_token')
    localStorage.removeItem('muli_user')
  }

  // Gọi 1 lần lúc app khởi động để khôi phục phiên đăng nhập
  function hydrate() {
    const token = localStorage.getItem('muli_access_token')
    const refresh = localStorage.getItem('muli_refresh_token')
    const savedUser = localStorage.getItem('muli_user')
    if (token) accessToken.value = token
    if (refresh) refreshToken.value = refresh
    if (savedUser) {
      try {
        user.value = JSON.parse(savedUser)
      } catch {
        user.value = null
      }
    }
    isReady.value = true
  }

  async function login(credentials) {
    const data = await http.post('/auth/login', credentials, { skipAuth: true })
    accessToken.value = data.accessToken
    refreshToken.value = data.refreshToken
    user.value = data.user
    persist()
    return data.user
  }

  async function register(payload) {
    return http.post('/auth/register', payload, { skipAuth: true })
  }

  async function fetchProfile() {
    const data = await http.get('/users/me')
    user.value = data
    persist()
    return data
  }

  function logout() {
    user.value = null
    accessToken.value = null
    refreshToken.value = null
    clearPersisted()
  }

  return {
    user,
    accessToken,
    isReady,
    isAuthenticated,
    isAdmin,
    isPremium,
    hydrate,
    login,
    register,
    fetchProfile,
    logout,
  }
})
