<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import SearchBar from './SearchBar.vue'

const router = useRouter()
const authStore = useAuthStore()
const menuOpen = ref(false)
const menuRoot = ref(null)

function handleClickOutside(event) {
  if (menuRoot.value && !menuRoot.value.contains(event.target)) {
    menuOpen.value = false
  }
}
onMounted(() => document.addEventListener('click', handleClickOutside))
onUnmounted(() => document.removeEventListener('click', handleClickOutside))

function logout() {
  authStore.logout()
  menuOpen.value = false
  router.push('/login')
}
</script>

<template>
  <header class="header">
    <SearchBar />

    <div class="header-actions">
      <template v-if="authStore.isAuthenticated">
        <router-link v-if="!authStore.isPremium" to="/premium" class="btn btn-gold btn-sm">
          Nâng cấp Premium
        </router-link>

        <div ref="menuRoot" class="user-menu" @click="menuOpen = !menuOpen">
          <img v-if="authStore.user?.avatar" :src="authStore.user.avatar" class="avatar" alt="" />
          <span v-else class="avatar avatar-fallback">{{ (authStore.user?.fullName || authStore.user?.username || '?')[0] }}</span>

          <div v-if="menuOpen" class="dropdown">
            <router-link to="/profile" class="dropdown-item" @click="menuOpen = false">Hồ sơ cá nhân</router-link>
            <router-link to="/premium" class="dropdown-item" @click="menuOpen = false">Premium & Thanh toán</router-link>
            <router-link v-if="authStore.isAdmin" to="/admin" class="dropdown-item" @click="menuOpen = false">Trang quản trị</router-link>
            <button class="dropdown-item danger" @click="logout">Đăng xuất</button>
          </div>
        </div>
      </template>

      <template v-else>
        <router-link to="/login" class="btn btn-ghost btn-sm">Đăng nhập</router-link>
        <router-link to="/register" class="btn btn-primary btn-sm">Đăng ký</router-link>
      </template>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  height: var(--header-h);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 28px;
  background: rgba(13, 10, 19, 0.85);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
  z-index: 15;
}

.header-actions { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
.btn-sm { padding: 8px 16px; font-size: 13px; }

.user-menu { position: relative; }
.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  cursor: pointer;
  border: 1px solid var(--border-strong);
}
.avatar-fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--accent-grad);
  color: #fff;
  font-weight: 700;
  font-family: var(--font-display);
  text-transform: uppercase;
}

.dropdown {
  position: absolute;
  right: 0;
  top: 46px;
  min-width: 200px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-card);
  overflow: hidden;
  padding: 6px;
}
.dropdown-item {
  display: block;
  width: 100%;
  text-align: left;
  padding: 9px 12px;
  border-radius: var(--radius-sm);
  font-size: 13.5px;
  color: var(--text-primary);
  background: transparent;
  border: none;
}
.dropdown-item:hover { background: var(--bg-hover); }
.dropdown-item.danger { color: var(--danger); }

@media (max-width: 900px) {
  .header { padding: 0 16px; }
}
</style>
