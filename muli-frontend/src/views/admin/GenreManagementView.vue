<template>
  <div class="container mt-3">
    <h2>Quản lý Thể loại</h2>

    <button @click="loadGenres">
      Tải lại dữ liệu
    </button>

    <table border="1" width="100%">
      <thead>
      <tr>
        <th>ID</th>
        <th>Tên thể loại</th>
        <th>Mô tả</th>
      </tr>
      </thead>

      <tbody>
      <tr
          v-for="genre in genres"
          :key="genre.id"
      >
        <td>{{ genre.id }}</td>
        <td>{{ genre.name }}</td>
        <td>{{ genre.description }}</td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getGenres } from '@/services/genreService'

const genres = ref([])

const loadGenres = async () => {
  const response = await getGenres()
  genres.value = response.data
}

onMounted(() => {
  loadGenres()
})
</script>