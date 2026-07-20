<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/authStore'

const router = useRouter()
const authStore = useAuthStore()
const form = ref({ username: '', password: '' })
const error = ref('')
const loading = ref(false)

async function onSubmit() {
  error.value = ''
  loading.value = true
  try {
    const user = await authStore.login(form.value)
    if (!user?.roles?.includes('ROLE_ADMIN')) {
      error.value = 'Tài khoản này không có quyền quản trị.'
      authStore.logout()
      return
    }
    router.push('/admin')
  } catch (e) {
    error.value = e.message || 'Đăng nhập thất bại.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="auth-screen">
    <div class="auth-card card">
      <span class="eyebrow">muli · quản trị hệ thống</span>
      <h1>Đăng nhập Admin</h1>
      <p class="subtitle">Khu vực dành riêng cho quản trị viên.</p>

      <form class="auth-form" @submit.prevent="onSubmit">
        <label class="field">
          <span>Tên đăng nhập</span>
          <input v-model="form.username" class="input" type="text" required />
        </label>
        <label class="field">
          <span>Mật khẩu</span>
          <input v-model="form.password" class="input" type="password" required />
        </label>
        <p v-if="error" class="form-error">{{ error }}</p>
        <button class="btn btn-primary" type="submit" style="width:100%" :disabled="loading">
          {{ loading ? 'Đang đăng nhập...' : 'Đăng nhập' }}
        </button>
      </form>

      <p class="switch-auth"><router-link to="/">← Về trang người dùng</router-link></p>
    </div>
  </div>
</template>

<style scoped>
.auth-screen {
  min-height: 100svh;
  display: flex; align-items: center; justify-content: center;
  padding: 24px;
  background: radial-gradient(700px 500px at 50% 0%, rgba(138, 92, 246, 0.16), transparent), var(--bg-app);
}
.auth-card { width: 100%; max-width: 380px; padding: 32px; }
h1 { font-size: 22px; margin: 8px 0 4px; }
.subtitle { color: var(--text-secondary); font-size: 13.5px; margin-bottom: 24px; }
.auth-form { display: flex; flex-direction: column; gap: 14px; }
.field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--text-secondary); }
.form-error { color: var(--danger); font-size: 13px; }
.switch-auth { margin-top: 20px; text-align: center; font-size: 13px; color: var(--text-secondary); }
</style>
