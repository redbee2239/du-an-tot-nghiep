<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import { useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const navItems = [
  { to: '/admin', label: 'Dashboard', icon: 'grid' },
  { to: '/admin/users', label: 'Người dùng', icon: 'users' },
  { to: '/admin/songs', label: 'Bài hát', icon: 'music' },
  { to: '/admin/categories', label: 'Ca sĩ / Album / Thể loại', icon: 'tag' },
  { to: '/admin/premium-plans', label: 'Gói Premium', icon: 'star' },
  { to: '/admin/payments', label: 'Thanh toán', icon: 'card' },
]

const isActive = computed(() => (to) => (to === '/admin' ? route.path === '/admin' : route.path.startsWith(to)))

function logout() {
  authStore.logout()
  router.push('/admin/login')
}
</script>

<template>
  <div class="admin-layout">
    <aside class="admin-sidebar">
      <div class="brand">
        <span class="brand-mark">M</span>
        <div>
          <strong>Muli</strong>
          <span class="eyebrow">quản trị</span>
        </div>
      </div>
      <nav class="nav">
        <router-link v-for="item in navItems" :key="item.to" :to="item.to" class="nav-item" :class="{ active: isActive(item.to) }">
          {{ item.label }}
        </router-link>
      </nav>
      <button class="logout-btn" @click="logout">Đăng xuất</button>
    </aside>

    <div class="admin-main">
      <header class="admin-header">
        <h2>Bảng quản trị Muli</h2>
        <router-link to="/" class="btn btn-ghost btn-sm">Về trang người dùng</router-link>
      </header>
      <main class="admin-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped>
.admin-layout { display: flex; min-height: 100svh; }

.admin-sidebar {
  width: 240px;
  flex-shrink: 0;
  background: var(--bg-base);
  border-right: 1px solid var(--border);
  padding: 20px 14px;
  display: flex;
  flex-direction: column;
}
.brand { display: flex; align-items: center; gap: 10px; padding: 6px 10px 24px; }
.brand-mark {
  display: flex; align-items: center; justify-content: center;
  width: 32px; height: 32px; border-radius: 9px;
  background: var(--accent-grad); color: #fff;
  font-family: var(--font-display); font-weight: 800;
}
.brand div { display: flex; flex-direction: column; line-height: 1.2; }
.brand strong { font-family: var(--font-display); }
.brand .eyebrow { font-size: 10px; }

.nav { display: flex; flex-direction: column; gap: 2px; flex: 1; }
.nav-item {
  padding: 10px 12px;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-size: 13.5px;
  font-weight: 500;
}
.nav-item:hover { background: var(--bg-hover); color: var(--text-primary); }
.nav-item.active { background: var(--bg-elevated-2); color: var(--text-primary); box-shadow: inset 2px 0 0 var(--accent-1); }

.logout-btn {
  margin-top: 12px;
  background: transparent;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  padding: 10px;
  font-size: 13px;
}
.logout-btn:hover { background: var(--bg-hover); color: var(--danger); }

.admin-main { flex: 1; min-width: 0; }
.admin-header {
  height: var(--header-h);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 28px;
  border-bottom: 1px solid var(--border);
}
.admin-content { padding: 28px; max-width: 1320px; }
</style>
