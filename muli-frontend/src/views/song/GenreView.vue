<script setup>
import { onMounted, ref } from 'vue'
import SongCard from '../../components/SongCard.vue'
import songService from '../../services/songService'
import { usePlayerStore } from '../../stores/playerStore'
import http from '../../api/axios'

const props = defineProps({ id: { type: [String, Number], required: true } })
const player = usePlayerStore()
const genre = ref(null)
const songs = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const [genreRes, songsRes] = await Promise.all([
      http.get(`/genres/${props.id}`),
      songService.byGenre(props.id),
    ])
    genre.value = genreRes
    songs.value = songsRes || []
  } catch {
    genre.value = null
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
        <span class="eyebrow">thể loại</span>
        <h1>{{ genre?.name || 'Đang tải...' }}</h1>
      </div>
    </div>
    <div v-if="songs.length" class="grid-cards">
      <SongCard v-for="song in songs" :key="song.id" :song="song" :active="player.currentSong?.id === song.id" @play="play" />
    </div>
    <div v-else class="empty-state card">
      <h3>{{ loading ? 'Đang tải...' : 'Chưa có bài hát trong thể loại này' }}</h3>
    </div>
  </div>
</template>
