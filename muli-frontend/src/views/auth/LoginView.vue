<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/authStore'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const form = ref({ username: '', password: '' })
const error = ref('')
const loading = ref(false)

async function onSubmit() {
  error.value = ''
  loading.value = true
  try {
    await authStore.login(form.value)
    router.push(route.query.redirect || '/')
  } catch (e) {
    error.value = e.message || 'Đăng nhập thất bại. Vui lòng kiểm tra lại tài khoản.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="auth-screen">
    <div class="auth-card card">
      <router-link to="/" class="brand">
        <span class="brand-mark">M</span>
        <span>Muli</span>
      </router-link>
      <h1>Đăng nhập</h1>
      <p class="subtitle">Tiếp tục nghe nhạc bạn yêu thích, mọi lúc mọi nơi.</p>

      <form class="auth-form" @submit.prevent="onSubmit">
        <label class="field">
          <span>Tên đăng nhập hoặc email</span>
          <input v-model="form.username" class="input" type="text" required placeholder="ten_dang_nhap" />
        </label>
        <label class="field">
          <span>Mật khẩu</span>
          <input v-model="form.password" class="input" type="password" required placeholder="••••••••" />
        </label>

        <p v-if="error" class="form-error">{{ error }}</p>

        <button class="btn btn-primary" type="submit" style="width:100%" :disabled="loading">
          {{ loading ? 'Đang đăng nhập...' : 'Đăng nhập' }}
        </button>
      </form>

      <p class="switch-auth">Chưa có tài khoản? <router-link to="/register">Đăng ký ngay</router-link></p>
    </div>
  </div>
</template>

<style scoped>
.auth-screen {
  min-height: 100svh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background:
    radial-gradient(600px 400px at 15% 10%, rgba(255, 61, 127, 0.16), transparent),
    radial-gradient(600px 500px at 85% 90%, rgba(138, 92, 246, 0.18), transparent),
    var(--bg-app);
}
.auth-card { width: 100%; max-width: 400px; padding: 32px; }
.brand { display: flex; align-items: center; gap: 8px; margin-bottom: 24px; font-family: var(--font-display); font-weight: 700; font-size: 18px; }
.brand-mark {
  display: flex; align-items: center; justify-content: center;
  width: 30px; height: 30px; border-radius: 8px;
  background: var(--accent-grad); color: #fff; font-weight: 800;
}
h1 { font-size: 24px; margin-bottom: 4px; }
.subtitle { color: var(--text-secondary); font-size: 13.5px; margin-bottom: 24px; }
.auth-form { display: flex; flex-direction: column; gap: 14px; }
.field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--text-secondary); }
.form-error { color: var(--danger); font-size: 13px; }
.switch-auth { margin-top: 20px; text-align: center; font-size: 13.5px; color: var(--text-secondary); }
.switch-auth a { color: var(--accent-1); font-weight: 600; }
</style>
