<script setup>
import { onMounted, ref } from 'vue'
import playlistService from '../../services/playlistService'
import { usePlayerStore } from '../../stores/playerStore'

const props = defineProps({ id: { type: [String, Number], required: true } })
const player = usePlayerStore()
const playlist = ref(null)
const loading = ref(true)

async function load() {
  loading.value = true
  try {
    playlist.value = await playlistService.getById(props.id)
  } catch {
    playlist.value = null
  } finally {
    loading.value = false
  }
}
onMounted(load)

function playAll() {
  if (playlist.value?.songs?.length) player.playSong(playlist.value.songs[0], playlist.value.songs)
}
function play(song) {
  player.playSong(song, playlist.value.songs)
}
async function removeSong(songId) {
  await playlistService.removeSong(props.id, songId).catch(() => {})
  load()
}
</script>

<template>
  <div v-if="playlist" class="page">
    <div class="hero card">
      <div class="cover">
        <img v-if="playlist.coverImage" :src="playlist.coverImage" alt="" />
        <span v-else>🎧</span>
      </div>
      <div>
        <span class="eyebrow">playlist</span>
        <h1>{{ playlist.name }}</h1>
        <p class="meta">{{ playlist.description }}</p>
        <p class="meta">{{ playlist.songs?.length || 0 }} bài hát</p>
        <button class="btn btn-primary" style="margin-top:14px" @click="playAll">▶ Phát tất cả</button>
      </div>
    </div>

    <div class="track-list">
      <div v-for="(song, idx) in playlist.songs" :key="song.id" class="track-row">
        <span class="idx">{{ idx + 1 }}</span>
        <button class="track-main" @click="play(song)">
          <div class="cover-sm">
            <img v-if="song.coverImage" :src="song.coverImage" alt="" />
            <span v-else>🎵</span>
          </div>
          <div>
            <p class="title">{{ song.title }}</p>
            <p class="artist">{{ song.artist?.name }}</p>
          </div>
        </button>
        <button class="remove-btn" title="Xoá khỏi playlist" @click="removeSong(song.id)">✕</button>
      </div>
      <div v-if="!playlist.songs?.length" class="empty-state">
        <h3>Playlist đang trống</h3>
        <p>Thêm bài hát từ trang thư viện để bắt đầu.</p>
      </div>
    </div>
  </div>
  <div v-else-if="!loading" class="page">
    <div class="empty-state card">
      <h3>Không tìm thấy playlist</h3>
    </div>
  </div>
</template>

<style scoped>
.hero { display: flex; align-items: center; gap: 22px; padding: 28px; margin-bottom: 28px; }
.cover {
  width: 140px; height: 140px; border-radius: var(--radius-md); flex-shrink: 0;
  background: var(--bg-elevated-2);
  display: flex; align-items: center; justify-content: center;
  font-size: 40px; overflow: hidden;
}
.cover img { width: 100%; height: 100%; object-fit: cover; }
.meta { color: var(--text-secondary); font-size: 13.5px; margin-top: 4px; }

.track-list { display: flex; flex-direction: column; gap: 2px; }
.track-row { display: flex; align-items: center; gap: 12px; padding: 8px 10px; border-radius: var(--radius-md); }
.track-row:hover { background: var(--bg-elevated); }
.idx { width: 20px; text-align: center; color: var(--text-tertiary); font-family: var(--font-mono); font-size: 12px; }
.track-main { flex: 1; display: flex; align-items: center; gap: 12px; background: transparent; border: none; text-align: left; min-width: 0; }
.cover-sm {
  width: 40px; height: 40px; border-radius: var(--radius-sm); flex-shrink: 0;
  background: var(--bg-elevated-2);
  display: flex; align-items: center; justify-content: center;
  overflow: hidden;
}
.cover-sm img { width: 100%; height: 100%; object-fit: cover; }
.title { font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.artist { font-size: 12.5px; color: var(--text-secondary); }
.remove-btn { background: transparent; border: none; color: var(--text-tertiary); padding: 6px; }
.remove-btn:hover { color: var(--danger); }
</style>
