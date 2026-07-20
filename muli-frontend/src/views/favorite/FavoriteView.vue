<script setup>
import { onMounted, ref } from 'vue'
import SongCard from '../../components/SongCard.vue'
import songService from '../../services/songService'
import { usePlayerStore } from '../../stores/playerStore'

const player = usePlayerStore()
const songs = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    songs.value = (await songService.getFavorites()) || []
  } catch {
    songs.value = []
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
    <div class="section-head">
      <div>
        <span class="eyebrow">thư viện của bạn</span>
        <h1>Bài hát yêu thích</h1>
      </div>
    </div>
    <div v-if="songs.length" class="grid-cards">
      <SongCard v-for="song in songs" :key="song.id" :song="song" :active="player.currentSong?.id === song.id" @play="play" />
    </div>
    <div v-else class="empty-state card">
      <h3>{{ loading ? 'Đang tải...' : 'Chưa có bài hát yêu thích' }}</h3>
      <p v-if="!loading">Nhấn biểu tượng trái tim trên bài hát để lưu vào đây.</p>
      <router-link v-if="!loading" to="/library" class="btn btn-primary">Khám phá nhạc</router-link>
    </div>
  </div>
</template>
