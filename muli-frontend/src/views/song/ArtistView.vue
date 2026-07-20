<script setup>
import { onMounted, ref } from 'vue'
import SongCard from '../../components/SongCard.vue'
import songService from '../../services/songService'
import { usePlayerStore } from '../../stores/playerStore'
import http from '../../api/axios'

const props = defineProps({ id: { type: [String, Number], required: true } })
const player = usePlayerStore()
const artist = ref(null)
const songs = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const [artistRes, songsRes] = await Promise.all([
      http.get(`/artists/${props.id}`),
      songService.byArtist(props.id),
    ])
    artist.value = artistRes
    songs.value = songsRes || []
  } catch {
    artist.value = null
  } finally {
    loading.value = false
  }
})

function play(song) {
  player.playSong(song, songs.value)
}
</script>

<template>
  <div class="page">
    <div v-if="artist" class="hero card">
      <div class="avatar">
        <img v-if="artist.avatar" :src="artist.avatar" :alt="artist.name" />
        <span v-else>🎤</span>
      </div>
      <div>
        <span class="eyebrow">ca sĩ</span>
        <h1>{{ artist.name }}</h1>
        <p v-if="artist.bio" class="bio">{{ artist.bio }}</p>
      </div>
    </div>

    <div class="section-head">
      <h2>Bài hát</h2>
    </div>
    <div v-if="songs.length" class="grid-cards">
      <SongCard v-for="song in songs" :key="song.id" :song="song" :active="player.currentSong?.id === song.id" @play="play" />
    </div>
    <div v-else class="empty-state card">
      <h3>{{ loading ? 'Đang tải...' : 'Chưa có bài hát nào' }}</h3>
    </div>
  </div>
</template>

<style scoped>
.hero { display: flex; align-items: center; gap: 22px; padding: 28px; margin-bottom: 28px; }
.avatar {
  width: 110px; height: 110px; border-radius: 50%; flex-shrink: 0;
  background: var(--bg-elevated-2);
  display: flex; align-items: center; justify-content: center;
  font-size: 36px; overflow: hidden;
}
.avatar img { width: 100%; height: 100%; object-fit: cover; }
.bio { color: var(--text-secondary); font-size: 13.5px; margin-top: 8px; max-width: 560px; }
</style>
