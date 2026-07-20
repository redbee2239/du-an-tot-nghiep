<script setup>
import { onMounted, ref } from 'vue'
import http from '../../api/axios'

const stats = ref({ totalUsers: 0, totalSongs: 0, activePremium: 0, revenue: 0 })
const topSongs = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    stats.value = await http.get('/admin/dashboard/stats')
    topSongs.value = (await http.get('/admin/dashboard/top-songs')) || []
  } catch {
    // giữ giá trị mặc định khi API chưa sẵn sàng
  } finally {
    loading.value = false
  }
})

function formatVnd(v) {
  return new Intl.NumberFormat('vi-VN').format(v || 0) + 'đ'
}
</script>

<template>
  <div>
    <div class="stat-grid">
      <div class="card stat-card">
        <span class="eyebrow">tổng người dùng</span>
        <strong>{{ stats.totalUsers }}</strong>
      </div>
      <div class="card stat-card">
        <span class="eyebrow">tổng bài hát</span>
        <strong>{{ stats.totalSongs }}</strong>
      </div>
      <div class="card stat-card accent">
        <span class="eyebrow">premium đang hoạt động</span>
        <strong>{{ stats.activePremium }}</strong>
      </div>
      <div class="card stat-card gold">
        <span class="eyebrow">doanh thu</span>
        <strong>{{ formatVnd(stats.revenue) }}</strong>
      </div>
    </div>

    <div class="section-head" style="margin-top:28px"><h2>Bài hát nghe nhiều nhất</h2></div>
    <div class="card table-wrap">
      <table class="data-table">
        <thead>
          <tr><th>#</th><th>Bài hát</th><th>Ca sĩ</th><th>Lượt nghe</th></tr>
        </thead>
        <tbody>
          <tr v-for="(song, idx) in topSongs" :key="song.id">
            <td>{{ idx + 1 }}</td>
            <td>{{ song.title }}</td>
            <td>{{ song.artist?.name }}</td>
            <td>{{ song.listenCount }}</td>
          </tr>
          <tr v-if="!topSongs.length">
            <td colspan="4" class="empty-cell">{{ loading ? 'Đang tải...' : 'Chưa có dữ liệu' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.stat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
.stat-card { padding: 20px; display: flex; flex-direction: column; gap: 8px; }
.stat-card strong { font-family: var(--font-display); font-size: 26px; }
.stat-card.accent strong { color: var(--accent-1); }
.stat-card.gold strong { color: var(--gold); }

.table-wrap { padding: 4px; overflow-x: auto; }
.data-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
.data-table th {
  text-align: left; padding: 12px 16px;
  color: var(--text-tertiary); font-weight: 500; font-size: 12px;
  text-transform: uppercase; letter-spacing: 0.04em;
  border-bottom: 1px solid var(--border);
}
.data-table td { padding: 12px 16px; border-bottom: 1px solid var(--border); }
.data-table tr:last-child td { border-bottom: none; }
.empty-cell { text-align: center; color: var(--text-tertiary); padding: 28px; }
</style>
