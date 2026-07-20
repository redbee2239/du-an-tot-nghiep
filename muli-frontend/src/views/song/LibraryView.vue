<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import SongCard from '../../components/SongCard.vue'
import { usePlayerStore } from '../../stores/playerStore'
import songService from '../../services/songService'

const route = useRoute()
const player = usePlayerStore()

const songs = ref([])
const loading = ref(true)
const activeFilter = ref('all')

const filters = [
  { key: 'all', label: 'Tất cả' },
  { key: 'genre', label: 'Thể loại' },
  { key: 'artist', label: 'Ca sĩ' },
  { key: 'album', label: 'Album' },
]

async function load() {
  loading.value = true
  try {
    if (route.query.q) {
      songs.value = (await songService.search(route.query.q)) || []
    } else {
      const res = await songService.list({ size: 40 })
      songs.value = res?.content || res || []
    }
  } catch {
    songs.value = []
  } finally {
    loading.value = false
  }
}

onMounted(load)
watch(() => route.query.q, load)

function play(song) {
  player.playSong(song, songs.value)
}
</script>

<template>
  <div class="page">
    <div class="section-head">
      <div>
        <h1>Thư viện nhạc</h1>
        <p v-if="route.query.q" class="query-note">Kết quả cho "{{ route.query.q }}"</p>
      </div>
    </div>

    <div class="filter-row">
      <button
        v-for="f in filters"
        :key="f.key"
        class="filter-chip"
        :class="{ active: activeFilter === f.key }"
        @click="activeFilter = f.key"
      >
        {{ f.label }}
      </button>
    </div>

    <div v-if="songs.length" class="grid-cards">
      <SongCard
        v-for="song in songs"
        :key="song.id"
        :song="song"
        :active="player.currentSong?.id === song.id"
        @play="play"
      />
    </div>
    <div v-else class="empty-state card">
      <h3>{{ loading ? 'Đang tải...' : 'Không tìm thấy bài hát' }}</h3>
      <p v-if="!loading">Thử từ khoá khác hoặc bỏ bớt bộ lọc.</p>
    </div>
  </div>
</template>

<style scoped>
.query-note { color: var(--text-secondary); font-size: 13.5px; margin-top: 4px; }
.filter-row { display: flex; gap: 8px; margin-bottom: 20px; flex-wrap: wrap; }
.filter-chip {
  padding: 7px 16px;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-strong);
  background: transparent;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 500;
}
.filter-chip:hover { background: var(--bg-hover); color: var(--text-primary); }
.filter-chip.active { background: var(--accent-grad); color: #fff; border-color: transparent; }
</style>
