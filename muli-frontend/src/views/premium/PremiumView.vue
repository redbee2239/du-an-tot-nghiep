<script setup>
import { onMounted, ref } from 'vue'
import { useAuthStore } from '../../stores/authStore'
import paymentService from '../../services/paymentService'

const authStore = useAuthStore()
const plans = ref([])
const history = ref([])
const membership = ref(null)
const loading = ref(true)
const payingPlanId = ref(null)

onMounted(async () => {
  try {
    const [plansRes, historyRes, membershipRes] = await Promise.all([
      paymentService.getPlans(),
      paymentService.getPaymentHistory(),
      paymentService.getMembership().catch(() => null),
    ])
    plans.value = plansRes || []
    history.value = historyRes || []
    membership.value = membershipRes
  } catch {
    plans.value = []
  } finally {
    loading.value = false
  }
})

async function subscribe(plan) {
  payingPlanId.value = plan.id
  try {
    const res = await paymentService.createMomoPayment(plan.id)
    // Backend trả về payUrl của MoMo Sandbox để redirect người dùng sang thanh toán
    if (res?.payUrl) window.location.href = res.payUrl
  } catch {
    // hiển thị lỗi thanh toán tại đây khi API sẵn sàng
  } finally {
    payingPlanId.value = null
  }
}

function formatVnd(amount) {
  return new Intl.NumberFormat('vi-VN').format(amount || 0) + 'đ'
}

function statusLabel(status) {
  return { PENDING: 'Đang xử lý', SUCCESS: 'Thành công', FAILED: 'Thất bại' }[status] || status
}
</script>

<template>
  <div class="page">
    <div class="section-head">
      <div>
        <span class="eyebrow">nâng cấp trải nghiệm</span>
        <h1>Muli Premium</h1>
      </div>
    </div>

    <div v-if="membership?.isActive" class="active-banner card">
      <span class="eyebrow">gói hiện tại</span>
      <strong>{{ membership.plan?.name }}</strong>
      <span>Hết hạn: {{ new Date(membership.endDate).toLocaleDateString('vi-VN') }}</span>
    </div>

    <div class="plans">
      <div v-for="plan in plans" :key="plan.id" class="plan-card card" :class="{ featured: plan.name === 'Premium' }">
        <span class="eyebrow">{{ plan.name }}</span>
        <p class="price">{{ formatVnd(plan.price) }}<span>/{{ plan.durationDays }} ngày</span></p>
        <p class="desc">{{ plan.description }}</p>
        <button class="btn btn-gold" style="width:100%" :disabled="payingPlanId === plan.id" @click="subscribe(plan)">
          {{ payingPlanId === plan.id ? 'Đang tạo giao dịch...' : 'Thanh toán qua MoMo' }}
        </button>
      </div>
      <div v-if="!plans.length && !loading" class="empty-state card">
        <h3>Chưa có gói Premium nào</h3>
      </div>
    </div>

    <div class="section-head" style="margin-top:36px"><h2>Lịch sử giao dịch</h2></div>
    <div v-if="history.length" class="history-table card">
      <div v-for="tx in history" :key="tx.id" class="history-row">
        <span class="tx-order">{{ tx.orderId }}</span>
        <span>{{ tx.plan?.name }}</span>
        <span>{{ formatVnd(tx.amount) }}</span>
        <span class="status" :class="tx.status?.toLowerCase()">{{ statusLabel(tx.status) }}</span>
        <span class="tx-date">{{ new Date(tx.createdAt).toLocaleDateString('vi-VN') }}</span>
      </div>
    </div>
    <div v-else class="empty-state card">
      <h3>{{ loading ? 'Đang tải...' : 'Chưa có giao dịch nào' }}</h3>
    </div>
  </div>
</template>

<style scoped>
.active-banner {
  display: flex; align-items: center; gap: 14px;
  padding: 16px 20px; margin-bottom: 24px;
  border-color: var(--gold);
  background: var(--gold-soft);
}
.active-banner strong { font-family: var(--font-display); }

.plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 18px; }
.plan-card { padding: 24px; display: flex; flex-direction: column; gap: 10px; }
.plan-card.featured { border-color: var(--gold); box-shadow: 0 0 0 1px var(--gold-soft); }
.price { font-family: var(--font-display); font-size: 26px; font-weight: 700; }
.price span { font-size: 13px; font-weight: 400; color: var(--text-secondary); }
.desc { color: var(--text-secondary); font-size: 13px; flex: 1; }

.history-table { padding: 8px; }
.history-row {
  display: grid; grid-template-columns: 1fr 1fr 1fr 1fr auto;
  gap: 10px; align-items: center;
  padding: 12px 14px; font-size: 13px;
  border-bottom: 1px solid var(--border);
}
.history-row:last-child { border-bottom: none; }
.status { padding: 3px 10px; border-radius: var(--radius-pill); font-size: 11.5px; width: fit-content; }
.status.pending { background: var(--gold-soft); color: var(--gold); }
.status.success { background: rgba(51, 211, 143, 0.14); color: var(--success); }
.status.failed { background: rgba(255, 92, 114, 0.14); color: var(--danger); }
.tx-date { color: var(--text-tertiary); font-family: var(--font-mono); font-size: 11.5px; text-align: right; }

@media (max-width: 700px) {
  .history-row { grid-template-columns: 1fr 1fr; font-size: 12px; }
}
</style>
