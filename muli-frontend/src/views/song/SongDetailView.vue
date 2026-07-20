<script setup>
import { onMounted, ref } from 'vue'
import songService from '../../services/songService'
import { usePlayerStore } from '../../stores/playerStore'

const props = defineProps({ id: { type: [String, Number], required: true } })
const player = usePlayerStore()
const song = ref(null)
const relatedSongs = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    song.value = await songService.getById(props.id)
    if (song.value?.artist?.id) {
      relatedSongs.value = (await songService.byArtist(song.value.artist.id)) || []
    }
  } catch {
    song.value = null
  } finally {
    loading.value = false
  }
})

function playThis() {
  if (song.value) player.playSong(song.value, [song.value, ...relatedSongs.value])
}

function toggleFavorite() {
  if (!song.value) return
  songService.toggleFavorite(song.value.id).catch(() => {})
  song.value.isFavorite = !song.value.isFavorite
}
</script>

<template>
  <div v-if="song" class="page song-detail">
    <div class="hero card">
      <div class="cover">
        <img v-if="song.coverImage" :src="song.coverImage" :alt="song.title" />
        <span v-else>🎵</span>
      </div>
      <div class="info">
        <span class="eyebrow">bài hát</span>
        <h1>{{ song.title }}</h1>
        <router-link v-if="song.artist" :to="`/artists/${song.artist.id}`" class="artist-link">
          {{ song.artist.name }}
        </router-link>
        <p v-if="song.album" class="meta">
          Album: <router-link :to="`/albums/${song.album.id}`">{{ song.album.name }}</router-link>
        </p>
        <p class="meta">{{ song.listenCount || 0 }} lượt nghe</p>
        <div class="actions">
          <button class="btn btn-primary" @click="playThis">▶ Phát ngay</button>
          <button class="btn btn-ghost" @click="toggleFavorite">
            {{ song.isFavorite ? '♥ Đã thích' : '♡ Yêu thích' }}
          </button>
        </div>
      </div>
    </div>
  </div>
  <div v-else-if="!loading" class="page">
    <div class="empty-state card">
      <h3>Không tìm thấy bài hát</h3>
      <p>Bài hát có thể đã bị xoá hoặc đường dẫn không đúng.</p>
    </div>
  </div>
</template>

<style scoped>
.hero { display: flex; gap: 28px; padding: 32px; align-items: center; }
.cover {
  width: 200px; height: 200px; flex-shrink: 0;
  border-radius: var(--radius-md);
  background: var(--bg-elevated-2);
  display: flex; align-items: center; justify-content: center;
  font-size: 48px;
  overflow: hidden;
}
.cover img { width: 100%; height: 100%; object-fit: cover; }
.info h1 { margin: 6px 0 8px; }
.artist-link { color: var(--accent-1); font-weight: 600; }
.meta { color: var(--text-secondary); font-size: 13.5px; margin-top: 6px; }
.actions { display: flex; gap: 12px; margin-top: 20px; }

@media (max-width: 700px) {
  .hero { flex-direction: column; text-align: center; }
}
</style>
