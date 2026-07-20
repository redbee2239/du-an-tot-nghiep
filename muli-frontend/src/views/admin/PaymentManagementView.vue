<script setup>
import { onMounted, ref } from 'vue'
import http from '../../api/axios'

const payments = ref([])
const loading = ref(true)
const statusFilter = ref('ALL')

async function load() {
  loading.value = true
  try {
    const params = statusFilter.value !== 'ALL' ? { status: statusFilter.value } : {}
    payments.value = (await http.get('/admin/payments', { params })) || []
  } catch {
    payments.value = []
  } finally {
    loading.value = false
  }
}
onMounted(load)

function formatVnd(v) {
  return new Intl.NumberFormat('vi-VN').format(v || 0) + 'đ'
}
function statusLabel(s) {
  return { PENDING: 'Đang xử lý', SUCCESS: 'Thành công', FAILED: 'Thất bại' }[s] || s
}
</script>

<template>
  <div>
    <div class="section-head">
      <h1>Quản lý thanh toán</h1>
      <select v-model="statusFilter" class="input status-select" @change="load">
        <option value="ALL">Tất cả trạng thái</option>
        <option value="PENDING">Đang xử lý</option>
        <option value="SUCCESS">Thành công</option>
        <option value="FAILED">Thất bại</option>
      </select>
    </div>

    <div class="card table-wrap">
      <table class="data-table">
        <thead>
          <tr><th>Mã đơn</th><th>Người dùng</th><th>Gói</th><th>Số tiền</th><th>Trạng thái</th><th>Ngày tạo</th></tr>
        </thead>
        <tbody>
          <tr v-for="p in payments" :key="p.id">
            <td>{{ p.orderId }}</td>
            <td>{{ p.user?.username }}</td>
            <td>{{ p.plan?.name }}</td>
            <td>{{ formatVnd(p.amount) }}</td>
            <td><span class="badge" :class="p.status?.toLowerCase()">{{ statusLabel(p.status) }}</span></td>
            <td>{{ new Date(p.createdAt).toLocaleString('vi-VN') }}</td>
          </tr>
          <tr v-if="!payments.length">
            <td colspan="6" class="empty-cell">{{ loading ? 'Đang tải...' : 'Không có giao dịch nào' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.status-select { width: 200px; }
.table-wrap { padding: 4px; overflow-x: auto; }
.data-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
.data-table th { text-align: left; padding: 12px 16px; color: var(--text-tertiary); font-weight: 500; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; border-bottom: 1px solid var(--border); }
.data-table td { padding: 12px 16px; border-bottom: 1px solid var(--border); }
.data-table tr:last-child td { border-bottom: none; }
.empty-cell { text-align: center; color: var(--text-tertiary); padding: 28px; }
.badge { padding: 3px 10px; border-radius: var(--radius-pill); font-size: 11.5px; }
.badge.pending { background: var(--gold-soft); color: var(--gold); }
.badge.success { background: rgba(51,211,143,0.14); color: var(--success); }
.badge.failed { background: rgba(255,92,114,0.14); color: var(--danger); }
</style>
