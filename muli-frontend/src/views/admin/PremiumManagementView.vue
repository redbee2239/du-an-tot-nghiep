<script setup>
import { onMounted, ref } from 'vue'
import http from '../../api/axios'

const plans = ref([])
const loading = ref(true)
const showForm = ref(false)
const form = ref({ name: '', description: '', price: 0, durationDays: 30 })

async function load() {
  loading.value = true
  try {
    plans.value = (await http.get('/admin/premium-plans')) || []
  } catch {
    plans.value = []
  } finally {
    loading.value = false
  }
}
onMounted(load)

async function savePlan() {
  try {
    await http.post('/admin/premium-plans', form.value)
    showForm.value = false
    form.value = { name: '', description: '', price: 0, durationDays: 30 }
    load()
  } catch {
    // xử lý lỗi khi API sẵn sàng
  }
}

async function toggleActive(plan) {
  try {
    await http.put(`/admin/premium-plans/${plan.id}`, { ...plan, isActive: !plan.isActive })
    plan.isActive = !plan.isActive
  } catch {
    // xử lý lỗi khi API sẵn sàng
  }
}

function formatVnd(v) {
  return new Intl.NumberFormat('vi-VN').format(v || 0) + 'đ'
}
</script>

<template>
  <div>
    <div class="section-head">
      <h1>Quản lý gói Premium</h1>
      <button class="btn btn-primary" @click="showForm = !showForm">+ Thêm gói</button>
    </div>

    <div v-if="showForm" class="card form-row">
      <input v-model="form.name" class="input" placeholder="Tên gói" />
      <input v-model="form.description" class="input" placeholder="Mô tả" />
      <input v-model.number="form.price" class="input" type="number" placeholder="Giá (VNĐ)" />
      <input v-model.number="form.durationDays" class="input" type="number" placeholder="Số ngày" />
      <button class="btn btn-primary" @click="savePlan">Lưu</button>
    </div>

    <div class="plan-grid">
      <div v-for="plan in plans" :key="plan.id" class="card plan-card">
        <div class="plan-head">
          <strong>{{ plan.name }}</strong>
          <span class="badge" :class="plan.isActive ? 'active' : 'inactive'">{{ plan.isActive ? 'Đang bán' : 'Đã ẩn' }}</span>
        </div>
        <p class="price">{{ formatVnd(plan.price) }} / {{ plan.durationDays }} ngày</p>
        <p class="desc">{{ plan.description }}</p>
        <button class="btn btn-ghost btn-xs" @click="toggleActive(plan)">{{ plan.isActive ? 'Ẩn gói' : 'Kích hoạt' }}</button>
      </div>
      <div v-if="!plans.length" class="empty-state card">
        <h3>{{ loading ? 'Đang tải...' : 'Chưa có gói Premium nào' }}</h3>
      </div>
    </div>
  </div>
</template>

<style scoped>
.form-row { display: flex; gap: 10px; flex-wrap: wrap; padding: 16px; margin-bottom: 20px; }
.form-row .input { flex: 1; min-width: 140px; }
.plan-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
.plan-card { padding: 20px; display: flex; flex-direction: column; gap: 8px; }
.plan-head { display: flex; justify-content: space-between; align-items: center; }
.price { font-family: var(--font-display); font-weight: 700; font-size: 18px; }
.desc { color: var(--text-secondary); font-size: 13px; flex: 1; }
.badge { padding: 3px 10px; border-radius: var(--radius-pill); font-size: 11px; }
.badge.active { background: rgba(51,211,143,0.14); color: var(--success); }
.badge.inactive { background: var(--bg-elevated-2); color: var(--text-tertiary); }
.btn-xs { padding: 6px 12px; font-size: 12.5px; align-self: flex-start; }
</style>
