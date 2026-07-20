<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const route = useRoute()
const authStore = useAuthStore()

const navItems = computed(() => [
  { to: '/', label: 'Trang chủ', icon: 'home' },
  { to: '/library', label: 'Thư viện nhạc', icon: 'library' },
  { to: '/favorites', label: 'Yêu thích', icon: 'heart', auth: true },
  { to: '/playlists', label: 'Playlist', icon: 'playlist', auth: true },
  { to: '/history', label: 'Lịch sử nghe', icon: 'history', auth: true },
])

function isActive(to) {
  return to === '/' ? route.path === '/' : route.path.startsWith(to)
}
</script>

<template>
  <aside class="sidebar">
    <router-link to="/" class="brand">
      <span class="brand-mark">M</span>
      <span class="brand-name">Muli</span>
    </router-link>

    <nav class="nav">
      <template v-for="item in navItems" :key="item.to">
        <router-link
          v-if="!item.auth || authStore.isAuthenticated"
          :to="item.to"
          class="nav-item"
          :class="{ active: isActive(item.to) }"
        >
          <span class="nav-icon">
            <svg v-if="item.icon === 'home'" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11.5 12 4l9 7.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <svg v-else-if="item.icon === 'library'" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="6" height="16" rx="1"/><rect x="10.5" y="7" width="6" height="13" rx="1"/><path d="M18.5 6.5 21 19" stroke-linecap="round"/></svg>
            <svg v-else-if="item.icon === 'heart'" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20.5s-7.5-4.9-10-9.6C.5 7.2 2.7 4 6.2 4c2 0 3.6 1 5.8 3.3C14.2 5 15.8 4 17.8 4c3.5 0 5.7 3.2 4.2 6.9-2.5 4.7-10 9.6-10 9.6Z" stroke-linejoin="round"/></svg>
            <svg v-else-if="item.icon === 'playlist'" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h13M4 12h13M4 18h9" stroke-linecap="round"/><circle cx="19.5" cy="16.5" r="2.5"/><path d="M22 9v7.5" stroke-linecap="round"/></svg>
            <svg v-else width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
          <span>{{ item.label }}</span>
        </router-link>
      </template>
    </nav>

    <div class="sidebar-footer">
      <router-link to="/premium" class="premium-card">
        <span class="eyebrow">nâng cấp</span>
        <strong>Muli Premium</strong>
        <span class="premium-sub">Nghe không giới hạn, không quảng cáo</span>
      </router-link>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: var(--sidebar-w);
  background: var(--bg-base);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  padding: 20px 14px;
  z-index: 20;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 10px 22px;
}
.brand-mark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: var(--accent-grad);
  color: #fff;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 16px;
}
.brand-name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 19px;
  letter-spacing: -0.02em;
}

.nav { display: flex; flex-direction: column; gap: 2px; }
.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  color: var(--text-secondary);
  font-size: 14px;
  font-weight: 500;
  position: relative;
  transition: background 0.15s ease, color 0.15s ease;
}
.nav-item:hover { color: var(--text-primary); background: var(--bg-hover); }
.nav-icon { display: flex; opacity: 0.85; }
.nav-item.active {
  color: var(--text-primary);
  background: var(--bg-elevated-2);
}
.nav-item.active::before {
  content: '';
  position: absolute;
  left: -14px;
  top: 8px;
  bottom: 8px;
  width: 3px;
  border-radius: var(--radius-pill);
  background: var(--accent-grad);
  box-shadow: 0 0 10px var(--accent-ring);
}
.nav-item.active .nav-icon { opacity: 1; color: var(--accent-1); }

.sidebar-footer { margin-top: auto; padding-top: 16px; }
.premium-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px;
  border-radius: var(--radius-lg);
  background: linear-gradient(160deg, var(--bg-elevated-2), var(--bg-elevated));
  border: 1px solid var(--border-strong);
}
.premium-card strong { font-family: var(--font-display); font-size: 15px; }
.premium-card .eyebrow { color: var(--gold); }
.premium-sub { font-size: 12px; color: var(--text-secondary); }
.premium-card:hover { border-color: var(--accent-2); }

@media (max-width: 900px) {
  .sidebar { display: none; }
}
</style>
