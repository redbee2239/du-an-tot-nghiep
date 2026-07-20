import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import component from 'element-plus/es/components/tree-select/src/tree-select-option.mjs'

const UserLayout = () => import('../layouts/UserLayout.vue')
const AdminLayout = () => import('../layouts/AdminLayout.vue')

const routes = [
  // -------------------- Auth (không dùng layout chính) --------------------
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/auth/LoginView.vue'),
    meta: { guestOnly: true },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('../views/auth/RegisterView.vue'),
    meta: { guestOnly: true },
  },
  {
    path: '/admin/login',
    name: 'admin-login',
    component: () => import('../views/admin/AdminLoginView.vue'),
    meta: { guestOnly: true },
  },

  // -------------------- Khu vực người dùng --------------------
  {
    path: '/',
    component: UserLayout,
    children: [
      { path: '', name: 'home', component: () => import('../views/home/HomeView.vue') },
      { path: 'library', name: 'library', component: () => import('../views/song/LibraryView.vue') },
      { path: 'songs/:id', name: 'song-detail', component: () => import('../views/song/SongDetailView.vue'), props: true },
      { path: 'artists/:id', name: 'artist-detail', component: () => import('../views/song/ArtistView.vue'), props: true },
      { path: 'albums/:id', name: 'album-detail', component: () => import('../views/song/AlbumView.vue'), props: true },
      { path: 'genres/:id', name: 'genre-detail', component: () => import('../views/song/GenreView.vue'), props: true },
      {
        path: 'favorites',
        name: 'favorites',
        component: () => import('../views/favorite/FavoriteView.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'playlists',
        name: 'playlists',
        component: () => import('../views/playlist/PlaylistView.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'playlists/:id',
        name: 'playlist-detail',
        component: () => import('../views/playlist/PlaylistDetailView.vue'),
        props: true,
        meta: { requiresAuth: true },
      },
      {
        path: 'history',
        name: 'history',
        component: () => import('../views/history/HistoryView.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'profile',
        name: 'profile',
        component: () => import('../views/profile/ProfileView.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'premium',
        name: 'premium',
        component: () => import('../views/premium/PremiumView.vue'),
        meta: { requiresAuth: true },
      },
    ],
  },

  // -------------------- Khu vực quản trị --------------------
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAuth: true, requiresAdmin: true },
    children: [
      { path: '', name: 'admin-dashboard', component: () => import('../views/admin/DashboardView.vue') },
      { path: 'users', name: 'admin-users', component: () => import('../views/admin/UserManagementView.vue') },
      { path: 'songs', name: 'admin-songs', component: () => import('../views/admin/SongManagementView.vue') },
      { path: 'artists', name: 'admin-artists', component: () => import('../views/admin/ArtistManagementView.vue')},
      { path: 'categories', name: 'admin-categories', component: () => import('../views/admin/CategoryManagementView.vue') },
      { path: 'premium-plans', name: 'admin-premium-plans', component: () => import('../views/admin/PremiumManagementView.vue') },
      { path: 'payments', name: 'admin-payments', component: () => import('../views/admin/PaymentManagementView.vue') },
    ],
  },

  // -------------------- 404 --------------------
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

// Route guard: chặn trang cần đăng nhập / cần quyền admin,
// và không cho user đã đăng nhập quay lại trang login/register.
router.beforeEach((to) => {
  const authStore = useAuthStore()
  if (!authStore.isReady) authStore.hydrate()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: to.meta.requiresAdmin ? 'admin-login' : 'login', query: { redirect: to.fullPath } }
  }
  if (to.meta.requiresAdmin && !authStore.isAdmin) {
    return { name: 'home' }
  }
  if (to.meta.guestOnly && authStore.isAuthenticated) {
    return { name: 'home' }
  }
  return true
})

export default router
