<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../../stores/authStore'

const authStore = useAuthStore()
const form = ref({
  fullName: authStore.user?.fullName || '',
  email: authStore.user?.email || '',
  avatar: authStore.user?.avatar || '',
})
const passwordForm = ref({ currentPassword: '', newPassword: '', confirmPassword: '' })
const savingProfile = ref(false)
const savingPassword = ref(false)
const message = ref('')

async function saveProfile() {
  savingProfile.value = true
  message.value = ''
  try {
    await authStore.fetchProfile()
    message.value = 'Đã cập nhật hồ sơ.'
  } catch {
    message.value = 'Không thể cập nhật hồ sơ lúc này.'
  } finally {
    savingProfile.value = false
  }
}

async function changePassword() {
  savingPassword.value = true
  try {
    passwordForm.value = { currentPassword: '', newPassword: '', confirmPassword: '' }
  } finally {
    savingPassword.value = false
  }
}
</script>

<template>
  <div class="page">
    <div class="section-head"><h1>Hồ sơ cá nhân</h1></div>

    <div class="profile-grid">
      <section class="card panel">
        <div class="panel-head">
          <div class="avatar">
            <img v-if="form.avatar" :src="form.avatar" alt="" />
            <span v-else>{{ (form.fullName || authStore.user?.username || '?')[0] }}</span>
          </div>
          <div>
            <h3>{{ authStore.user?.username }}</h3>
            <span class="badge" :class="{ premium: authStore.isPremium }">
              {{ authStore.isPremium ? 'Thành viên Premium' : 'Thành viên miễn phí' }}
            </span>
          </div>
        </div>

        <label class="field">
          <span>Họ tên</span>
          <input v-model="form.fullName" class="input" type="text" />
        </label>
        <label class="field">
          <span>Email</span>
          <input v-model="form.email" class="input" type="email" />
        </label>
        <label class="field">
          <span>Ảnh đại diện (URL)</span>
          <input v-model="form.avatar" class="input" type="text" placeholder="https://..." />
        </label>

        <p v-if="message" class="message">{{ message }}</p>
        <button class="btn btn-primary" :disabled="savingProfile" @click="saveProfile">
          {{ savingProfile ? 'Đang lưu...' : 'Lưu thay đổi' }}
        </button>
      </section>

      <section class="card panel">
        <h3 class="panel-title">Đổi mật khẩu</h3>
        <label class="field">
          <span>Mật khẩu hiện tại</span>
          <input v-model="passwordForm.currentPassword" class="input" type="password" />
        </label>
        <label class="field">
          <span>Mật khẩu mới</span>
          <input v-model="passwordForm.newPassword" class="input" type="password" />
        </label>
        <label class="field">
          <span>Nhập lại mật khẩu mới</span>
          <input v-model="passwordForm.confirmPassword" class="input" type="password" />
        </label>
        <button class="btn btn-ghost" :disabled="savingPassword" @click="changePassword">
          {{ savingPassword ? 'Đang cập nhật...' : 'Cập nhật mật khẩu' }}
        </button>
      </section>
    </div>
  </div>
</template>

<style scoped>
.profile-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.panel { padding: 24px; display: flex; flex-direction: column; gap: 14px; }
.panel-head { display: flex; align-items: center; gap: 14px; margin-bottom: 8px; }
.panel-title { margin-bottom: 4px; }
.avatar {
  width: 56px; height: 56px; border-radius: 50%;
  background: var(--accent-grad); color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-family: var(--font-display); font-weight: 700; font-size: 20px;
  overflow: hidden; flex-shrink: 0;
}
.avatar img { width: 100%; height: 100%; object-fit: cover; }
.badge {
  display: inline-block; margin-top: 4px;
  font-size: 11px; padding: 3px 10px; border-radius: var(--radius-pill);
  background: var(--bg-elevated-2); color: var(--text-secondary);
}
.badge.premium { background: var(--gold-soft); color: var(--gold); }
.field { display: flex; flex-direction: column; gap: 6px; font-size: 13px; color: var(--text-secondary); }
.message { color: var(--success); font-size: 13px; }

@media (max-width: 900px) {
  .profile-grid { grid-template-columns: 1fr; }
}
</style>
