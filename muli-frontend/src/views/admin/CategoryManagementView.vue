<script setup>
import { onMounted, ref } from 'vue'
import http from '../../api/axios'

const tab = ref('artist')
const tabs = [
  { key: 'artist', label: 'Ca sĩ', endpoint: '/admin/artists' },
  { key: 'album', label: 'Album', endpoint: '/admin/albums' },
  { key: 'genre', label: 'Thể loại', endpoint: '/admin/genres' },
]
const items = ref([])
const loading = ref(true)
const newName = ref('')

async function load() {
  loading.value = true
  const current = tabs.find((t) => t.key === tab.value)
  try {
    items.value = (await http.get(current.endpoint)) || []
  } catch {
    items.value = []
  } finally {
    loading.value = false
  }
}
onMounted(load)

async function addItem() {
  if (!newName.value.trim()) return
  const current = tabs.find((t) => t.key === tab.value)
  try {
    await http.post(current.endpoint, { name: newName.value })
    newName.value = ''
    load()
  } catch {
    // xử lý lỗi khi API sẵn sàng
  }
}

async function removeItem(id) {
  const current = tabs.find((t) => t.key === tab.value)
  try {
    await http.delete(`${current.endpoint}/${id}`)
    items.value = items.value.filter((i) => i.id !== id)
  } catch {
    // xử lý lỗi khi API sẵn sàng
  }
}
</script>

<template>
  <div>
    <div class="section-head"><h1>Ca sĩ · Album · Thể loại</h1></div>

    <div class="tab-row">
      <button v-for="t in tabs" :key="t.key" class="tab" :class="{ active: tab === t.key }" @click="tab = t.key; load()">
        {{ t.label }}
      </button>
    </div>

    <div class="add-row card">
      <input v-model="newName" class="input" :placeholder="`Tên ${tabs.find(t => t.key === tab).label.toLowerCase()} mới`" @keyup.enter="addItem" />
      <button class="btn btn-primary" @click="addItem">Thêm</button>
    </div>

    <div class="card table-wrap">
      <table class="data-table">
        <thead><tr><th>ID</th><th>Tên</th><th></th></tr></thead>
        <tbody>
          <tr v-for="item in items" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.name }}</td>
            <td><button class="btn btn-ghost btn-xs" @click="removeItem(item.id)">Xoá</button></td>
          </tr>
          <tr v-if="!items.length">
            <td colspan="3" class="empty-cell">{{ loading ? 'Đang tải...' : 'Chưa có dữ liệu' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.tab-row { display: flex; gap: 8px; margin-bottom: 16px; }
.tab { padding: 8px 18px; border-radius: var(--radius-pill); border: 1px solid var(--border-strong); background: transparent; color: var(--text-secondary); font-size: 13px; font-weight: 500; }
.tab:hover { background: var(--bg-hover); color: var(--text-primary); }
.tab.active { background: var(--accent-grad); color: #fff; border-color: transparent; }
.add-row { display: flex; gap: 10px; padding: 14px; margin-bottom: 20px; }
.add-row .input { flex: 1; }
.table-wrap { padding: 4px; overflow-x: auto; }
.data-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
.data-table th { text-align: left; padding: 12px 16px; color: var(--text-tertiary); font-weight: 500; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; border-bottom: 1px solid var(--border); }
.data-table td { padding: 12px 16px; border-bottom: 1px solid var(--border); }
.data-table tr:last-child td { border-bottom: none; }
.empty-cell { text-align: center; color: var(--text-tertiary); padding: 28px; }
.btn-xs { padding: 6px 12px; font-size: 12.5px; }
</style>
