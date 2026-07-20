<script setup>
import { onMounted, ref } from 'vue'
import http from '../../api/axios'

const users = ref([])
const loading = ref(true)
const keyword = ref('')

async function load() {
  loading.value = true
  try {
    users.value = (await http.get('/admin/users', { params: { q: keyword.value } })) || []
  } catch {
    users.value = []
  } finally {
    loading.value = false
  }
}
onMounted(load)

async function toggleLock(user) {
  try {
    await http.put(`/admin/users/${user.id}/status`, { isActive: !user.isActive })
    user.isActive = !user.isActive
  } catch {
    // xử lý lỗi khi API sẵn sàng
  }
}
</script>

<template>
  <div>
    <div class="section-head">
      <h1>Quản lý người dùng</h1>
      <div class="toolbar">
        <input v-model="keyword" class="input" placeholder="Tìm theo tên, email..." @keyup.enter="load" />
        <button class="btn btn-ghost" @click="load">Tìm</button>
      </div>
    </div>

    <div class="card table-wrap">
      <table class="data-table">
        <thead>
          <tr><th>Tài khoản</th><th>Email</th><th>Vai trò</th><th>Trạng thái</th><th>Hành động</th></tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>{{ user.username }}</td>
            <td>{{ user.email }}</td>
            <td>{{ (user.roles || []).join(', ') }}</td>
            <td>
              <span class="badge" :class="user.isActive ? 'active' : 'locked'">
                {{ user.isActive ? 'Đang hoạt động' : 'Đã khoá' }}
              </span>
            </td>
            <td>
              <button class="btn btn-ghost btn-xs" @click="toggleLock(user)">
                {{ user.isActive ? 'Khoá' : 'Mở khoá' }}
              </button>
            </td>
          </tr>
          <tr v-if="!users.length">
            <td colspan="5" class="empty-cell">{{ loading ? 'Đang tải...' : 'Không có người dùng nào' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.toolbar { display: flex; gap: 8px; }
.toolbar .input { width: 240px; }
.table-wrap { padding: 4px; overflow-x: auto; }
.data-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
.data-table th { text-align: left; padding: 12px 16px; color: var(--text-tertiary); font-weight: 500; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; border-bottom: 1px solid var(--border); }
.data-table td { padding: 12px 16px; border-bottom: 1px solid var(--border); }
.data-table tr:last-child td { border-bottom: none; }
.empty-cell { text-align: center; color: var(--text-tertiary); padding: 28px; }
.badge { padding: 3px 10px; border-radius: var(--radius-pill); font-size: 11.5px; }
.badge.active { background: rgba(51,211,143,0.14); color: var(--success); }
.badge.locked { background: rgba(255,92,114,0.14); color: var(--danger); }
.btn-xs { padding: 6px 12px; font-size: 12.5px; }
</style>
