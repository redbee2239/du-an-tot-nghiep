<script setup>
import { onMounted, ref } from 'vue'
import http from '../../api/axios'

const songs = ref([])
const loading = ref(true)
const showForm = ref(false)
const form = ref({ title: '', artistId: '', albumId: '', genreId: '', file: null, cover: null })

async function load() {
  loading.value = true
  try {
    const res = await http.get('/admin/songs')
    songs.value = res?.content || res || []
  } catch {
    songs.value = []
  } finally {
    loading.value = false
  }
}
onMounted(load)

async function removeSong(id) {
  try {
    await http.delete(`/admin/songs/${id}`)
    songs.value = songs.value.filter((s) => s.id !== id)
  } catch {
    // xử lý lỗi khi API sẵn sàng
  }
}

async function submitSong() {
  const payload = new FormData()
  payload.append('title', form.value.title)
  payload.append('artistId', form.value.artistId)
  if (form.value.albumId) payload.append('albumId', form.value.albumId)
  if (form.value.genreId) payload.append('genreId', form.value.genreId)
  if (form.value.file) payload.append('file', form.value.file)
  if (form.value.cover) payload.append('cover', form.value.cover)

  try {
    await http.post('/admin/songs', payload, { headers: { 'Content-Type': 'multipart/form-data' } })
    showForm.value = false
    form.value = { title: '', artistId: '', albumId: '', genreId: '', file: null, cover: null }
    load()
  } catch {
    // xử lý lỗi khi API sẵn sàng
  }
}
</script>

<template>
  <div>
    <div class="section-head">
      <h1>Quản lý bài hát</h1>
      <button class="btn btn-primary" @click="showForm = !showForm">+ Thêm bài hát</button>
    </div>

    <div v-if="showForm" class="card upload-form">
      <input v-model="form.title" class="input" placeholder="Tên bài hát" />
      <input v-model="form.artistId" class="input" placeholder="ID ca sĩ" />
      <input v-model="form.albumId" class="input" placeholder="ID album (tuỳ chọn)" />
      <input v-model="form.genreId" class="input" placeholder="ID thể loại (tuỳ chọn)" />
      <label class="file-label">File MP3<input type="file" accept="audio/mpeg" @change="form.file = $event.target.files[0]" /></label>
      <label class="file-label">Ảnh bìa<input type="file" accept="image/*" @change="form.cover = $event.target.files[0]" /></label>
      <button class="btn btn-primary" @click="submitSong">Lưu bài hát</button>
    </div>

    <div class="card table-wrap">
      <table class="data-table">
        <thead>
          <tr><th>Bài hát</th><th>Ca sĩ</th><th>Album</th><th>Thể loại</th><th>Lượt nghe</th><th></th></tr>
        </thead>
        <tbody>
          <tr v-for="song in songs" :key="song.id">
            <td>{{ song.title }}</td>
            <td>{{ song.artist?.name }}</td>
            <td>{{ song.album?.name || '—' }}</td>
            <td>{{ song.genre?.name || '—' }}</td>
            <td>{{ song.listenCount }}</td>
            <td><button class="btn btn-ghost btn-xs" @click="removeSong(song.id)">Xoá</button></td>
          </tr>
          <tr v-if="!songs.length">
            <td colspan="6" class="empty-cell">{{ loading ? 'Đang tải...' : 'Chưa có bài hát nào' }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.upload-form { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; padding: 16px; margin-bottom: 20px; }
.upload-form .input { flex: 1; min-width: 140px; }
.file-label { display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--text-secondary); }
.table-wrap { padding: 4px; overflow-x: auto; }
.data-table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
.data-table th { text-align: left; padding: 12px 16px; color: var(--text-tertiary); font-weight: 500; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; border-bottom: 1px solid var(--border); }
.data-table td { padding: 12px 16px; border-bottom: 1px solid var(--border); }
.data-table tr:last-child td { border-bottom: none; }
.empty-cell { text-align: center; color: var(--text-tertiary); padding: 28px; }
.btn-xs { padding: 6px 12px; font-size: 12.5px; }
</style>
