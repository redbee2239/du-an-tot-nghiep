<script setup>
import { onMounted, ref } from 'vue'
import songService from '../../services/songService'
import { usePlayerStore } from '../../stores/playerStore'

const player = usePlayerStore()
const history = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    history.value = (await songService.getHistory()) || []
  } catch {
    history.value = []
  } finally {
    loading.value = false
  }
})

function play(entry) {
  player.playSong(entry.song || entry, history.value.map((h) => h.song || h))
}

function formatDate(d) {
  if (!d) return ''
  return new Date(d).toLocaleString('vi-VN')
}
</script>

<template>
  <div class="page">
    <div class="section-head">
      <div>
        <span class="eyebrow">nhật ký</span>
        <h1>Lịch sử nghe</h1>
      </div>
    </div>

    <div v-if="history.length" class="history-list">
      <button v-for="entry in history" :key="entry.id" class="history-row" @click="play(entry)">
        <div class="cover">
          <img v-if="(entry.song || entry).coverImage" :src="(entry.song || entry).coverImage" alt="" />
          <span v-else>🎵</span>
        </div>
        <div class="info">
          <p class="title">{{ (entry.song || entry).title }}</p>
          <p class="artist">{{ (entry.song || entry).artist?.name }}</p>
        </div>
        <span class="time">{{ formatDate(entry.listenedAt) }}</span>
      </button>
    </div>
    <div v-else class="empty-state card">
      <h3>{{ loading ? 'Đang tải...' : 'Chưa có lịch sử nghe' }}</h3>
    </div>
  </div>
</template>

<style scoped>
.history-list { display: flex; flex-direction: column; gap: 4px; }
.history-row {
  display: flex; align-items: center; gap: 14px;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  background: transparent;
  border: none;
  text-align: left;
  width: 100%;
}
.history-row:hover { background: var(--bg-elevated); }
.cover {
  width: 44px; height: 44px; border-radius: var(--radius-sm); flex-shrink: 0;
  background: var(--bg-elevated-2);
  display: flex; align-items: center; justify-content: center;
  overflow: hidden;
}
.cover img { width: 100%; height: 100%; object-fit: cover; }
.info { flex: 1; min-width: 0; }
.title { font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.artist { font-size: 12.5px; color: var(--text-secondary); }
.time { font-family: var(--font-mono); font-size: 11.5px; color: var(--text-tertiary); flex-shrink: 0; }
</style>
