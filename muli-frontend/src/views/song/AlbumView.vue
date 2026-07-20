<script setup>
import { onMounted, ref } from 'vue'
import SongCard from '../../components/SongCard.vue'
import songService from '../../services/songService'
import { usePlayerStore } from '../../stores/playerStore'
import http from '../../api/axios'

const props = defineProps({ id: { type: [String, Number], required: true } })
const player = usePlayerStore()
const album = ref(null)
const songs = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const [albumRes, songsRes] = await Promise.all([
      http.get(`/albums/${props.id}`),
      songService.byAlbum(props.id),
    ])
    album.value = albumRes
    songs.value = songsRes || []
  } catch {
    album.value = null
  } finally {
    loading.value = false
  }
})

function play(song) {
  player.playSong(song, songs.value)
}
function playAll() {
  if (songs.value.length) player.playSong(songs.value[0], songs.value)
}
</script>

<template>
  <div class="page">
    <div v-if="album" class="hero card">
      <div class="cover">
        <img v-if="album.coverImage" :src="album.coverImage" :alt="album.name" />
        <span v-else>💿</span>
      </div>
      <div>
        <span class="eyebrow">album</span>
        <h1>{{ album.name }}</h1>
        <router-link v-if="album.artist" :to="`/artists/${album.artist.id}`" class="artist-link">{{ album.artist.name }}</router-link>
        <div class="actions">
          <button class="btn btn-primary" @click="playAll">▶ Phát tất cả</button>
        </div>
      </div>
    </div>

    <div class="section-head"><h2>Danh sách bài hát</h2></div>
    <div v-if="songs.length" class="grid-cards">
      <SongCard v-for="song in songs" :key="song.id" :song="song" :active="player.currentSong?.id === song.id" @play="play" />
    </div>
    <div v-else class="empty-state card">
      <h3>{{ loading ? 'Đang tải...' : 'Album chưa có bài hát nào' }}</h3>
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
.artist-link { color: var(--accent-1); font-weight: 600; display: inline-block; margin-top: 6px; }
.actions { margin-top: 16px; }
</style>
