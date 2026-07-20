<template>
  <div class="container mt-3">
    <h2>Quản lý Album</h2>

    <button @click="loadAlbums">
      Tải lại dữ liệu
    </button>

    <table border="1" width="100%">
      <thead>
      <tr>
        <th>ID</th>
        <th>Tên Album</th>
        <th>Ngày phát hành</th>
      </tr>
      </thead>

      <tbody>
      <tr
          v-for="album in albums"
          :key="album.id"
      >
        <td>{{ album.id }}</td>
        <td>{{ album.name }}</td>
        <td>{{ album.releaseDate }}</td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getAlbums } from '@/services/albumService'

const albums = ref([])

const loadAlbums = async () => {
  const response = await getAlbums()
  albums.value = response.data
}

onMounted(() => {
  loadAlbums()
})
</script>