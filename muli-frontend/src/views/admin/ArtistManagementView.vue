<template>
  <div class="container mt-3">
    <h2>Quản lý nghệ sĩ</h2>

    <button @click="loadArtists">
      Tải lại dữ liệu
    </button>

    <table border="1" width="100%">
      <thead>
      <tr>
        <th>ID</th>
        <th>Tên nghệ sĩ</th>
        <th>Avatar</th>
      </tr>
      </thead>

      <tbody>
      <tr
          v-for="artist in artists"
          :key="artist.id"
      >
        <td>{{ artist.id }}</td>
        <td>{{ artist.name }}</td>
        <td>{{ artist.avatar }}</td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getArtists } from '@/services/artistService'

const artists = ref([])

const loadArtists = async () => {
  const response = await getArtists()
  artists.value = response.data
}

onMounted(() => {
  loadArtists()
})
</script>