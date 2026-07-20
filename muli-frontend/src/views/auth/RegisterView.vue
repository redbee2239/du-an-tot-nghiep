<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({ username: '', email: '', fullName: '', password: '', confirmPassword: '' })
const error = ref('')
const success = ref(false)
const loading = ref(false)

async function onSubmit() {
  error.value = ''
  if (form.value.password !== form.value.confirmPassword) {
    error.value = 'Mật khẩu nhập lại không khớp.'
    return
  }
  loading.value = true
  try {
    await authStore.register(form.value)
    success.value = true
    setTimeout(() => router.push('/login'), 1200)
  } catch (e) {
    error.value = e.message || 'Đăng ký thất bại. Vui lòng thử lại.'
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
      <h1>Tạo tài khoản</h1>
      <p class="subtitle">Miễn phí, chỉ mất 30 giây.</p>

      <form v-if="!success" class="auth-form" @submit.prevent="onSubmit">
        <label class="field">
          <span>Họ tên</span>
          <input v-model="form.fullName" class="input" type="text" required placeholder="Nguyễn Văn A" />
        </label>
        <label class="field">
          <span>Tên đăng nhập</span>
          <input v-model="form.username" class="input" type="text" required placeholder="ten_dang_nhap" />
        </label>
        <label class="field">
          <span>Email</span>
          <input v-model="form.email" class="input" type="email" required placeholder="ban@email.com" />
        </label>
        <label class="field">
          <span>Mật khẩu</span>
          <input v-model="form.password" class="input" type="password" required placeholder="Tối thiểu 8 ký tự" />
        </label>
        <label class="field">
          <span>Nhập lại mật khẩu</span>
          <input v-model="form.confirmPassword" class="input" type="password" required />
        </label>

        <p v-if="error" class="form-error">{{ error }}</p>

        <button class="btn btn-primary" type="submit" style="width:100%" :disabled="loading">
          {{ loading ? 'Đang tạo tài khoản...' : 'Đăng ký' }}
        </button>
      </form>

      <p v-else class="form-success">🎉 Tạo tài khoản thành công! Đang chuyển đến trang đăng nhập...</p>

      <p class="switch-auth">Đã có tài khoản? <router-link to="/login">Đăng nhập</router-link></p>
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
.auth-card { width: 100%; max-width: 420px; padding: 32px; }
.brand { display: flex; align-items: center; gap: 8px; margin-bottom: 24px; font-family: var(--font-display); font-weight: 700; font-size: 18px; }
.brand-mark {
  display: flex; align-items: center; justify-content: center;
  width: 30px; height: 30px; border-radius: 8px;
  background: var(--accent-grad); color: #fff; font-weight: 800;
}
h1 { font-size: 24px; margin-bottom: 4px; }
.subtitle { color: var(--text-secondary); font-size: 13.5px; margin-bottom: 24px; }
.auth-form { display: flex; flex-direction: column; gap: 12px; }
.field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--text-secondary); }
.form-error { color: var(--danger); font-size: 13px; }
.form-success { color: var(--success); font-size: 14px; text-align: center; padding: 20px 0; }
.switch-auth { margin-top: 20px; text-align: center; font-size: 13.5px; color: var(--text-secondary); }
.switch-auth a { color: var(--accent-1); font-weight: 600; }
</style>
