<script setup>
import { onMounted, ref } from 'vue'
import playlistService from '../../services/playlistService'

const playlists = ref([])
const loading = ref(true)
const showCreate = ref(false)
const newPlaylist = ref({ name: '', description: '' })

async function load() {
  loading.value = true
  try {
    playlists.value = (await playlistService.list()) || []
  } catch {
    playlists.value = []
  } finally {
    loading.value = false
  }
}

onMounted(load)

async function createPlaylist() {
  if (!newPlaylist.value.name.trim()) return
  try {
    await playlistService.create(newPlaylist.value)
    newPlaylist.value = { name: '', description: '' }
    showCreate.value = false
    load()
  } catch {
    // giữ form mở để người dùng thử lại
  }
}
</script>

<template>
  <div class="page">
    <div class="section-head">
      <div>
        <span class="eyebrow">thư viện của bạn</span>
        <h1>Playlist</h1>
      </div>
      <button class="btn btn-primary" @click="showCreate = !showCreate">+ Tạo playlist</button>
    </div>

    <div v-if="showCreate" class="create-form card">
      <input v-model="newPlaylist.name" class="input" placeholder="Tên playlist" />
      <input v-model="newPlaylist.description" class="input" placeholder="Mô tả (tuỳ chọn)" />
      <button class="btn btn-primary" @click="createPlaylist">Lưu playlist</button>
    </div>

    <div v-if="playlists.length" class="grid-cards">
      <router-link
        v-for="pl in playlists"
        :key="pl.id"
        :to="`/playlists/${pl.id}`"
        class="playlist-card card"
      >
        <div class="cover">
          <img v-if="pl.coverImage" :src="pl.coverImage" alt="" />
          <span v-else>🎧</span>
        </div>
        <h3>{{ pl.name }}</h3>
        <p>{{ pl.songCount || 0 }} bài hát</p>
      </router-link>
    </div>
    <div v-else class="empty-state card">
      <h3>{{ loading ? 'Đang tải...' : 'Bạn chưa có playlist nào' }}</h3>
      <p v-if="!loading">Tạo playlist đầu tiên để bắt đầu sắp xếp nhạc yêu thích.</p>
    </div>
  </div>
</template>

<style scoped>
.create-form {
  display: flex; gap: 10px; padding: 16px; margin-bottom: 20px;
  flex-wrap: wrap;
}
.create-form .input { flex: 1; min-width: 180px; }

.playlist-card {
  display: flex; flex-direction: column; gap: 6px;
  padding: 14px;
}
.playlist-card:hover { border-color: var(--accent-2); }
.cover {
  aspect-ratio: 1/1; border-radius: var(--radius-sm);
  background: var(--bg-elevated-2);
  display: flex; align-items: center; justify-content: center;
  font-size: 30px; overflow: hidden; margin-bottom: 4px;
}
.cover img { width: 100%; height: 100%; object-fit: cover; }
.playlist-card h3 { font-size: 14px; }
.playlist-card p { font-size: 12.5px; color: var(--text-secondary); }
</style>
