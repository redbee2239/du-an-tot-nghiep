<script setup>
import { onMounted, ref } from 'vue'
import SongCard from '../../components/SongCard.vue'
import { usePlayerStore } from '../../stores/playerStore'
import { useAuthStore } from '../../stores/authStore'
import songService from '../../services/songService'

const player = usePlayerStore()
const authStore = useAuthStore()

const trending = ref([])
const newReleases = ref([])
const genres = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const [trendingRes, newRes, genreRes] = await Promise.all([
      songService.list({ sort: 'listen_count,desc', size: 12 }),
      songService.list({ sort: 'created_at,desc', size: 12 }),
      songService.list({ distinctGenres: true }).catch(() => []),
    ])
    trending.value = trendingRes?.content || trendingRes || []
    newReleases.value = newRes?.content || newRes || []
    genres.value = genreRes || []
  } catch {
    // Backend chưa sẵn sàng — giữ danh sách rỗng để không chặn UI.
  } finally {
    loading.value = false
  }
})

function play(song, list) {
  player.playSong(song, list)
}
</script>

<template>
  <div class="page home">
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow">chào mừng{{ authStore.user?.fullName ? `, ${authStore.user.fullName}` : '' }}</span>
        <h1>Âm nhạc không giới hạn, mọi khoảnh khắc.</h1>
        <p>Khám phá bài hát thịnh hành, lưu playlist riêng và nghe không quảng cáo với Muli Premium.</p>
        <div class="hero-actions">
          <router-link to="/library" class="btn btn-primary">Khám phá ngay</router-link>
          <router-link v-if="!authStore.isPremium" to="/premium" class="btn btn-gold">Nâng cấp Premium</router-link>
        </div>
      </div>
      <div class="hero-visual" aria-hidden="true">
        <div class="disc"></div>
      </div>
    </section>

    <section class="song-section">
      <div class="section-head">
        <h2>Thịnh hành hôm nay</h2>
        <router-link to="/library" class="see-all">Xem tất cả</router-link>
      </div>
      <div v-if="trending.length" class="grid-cards">
        <SongCard
          v-for="song in trending"
          :key="song.id"
          :song="song"
          :active="player.currentSong?.id === song.id"
          @play="(s) => play(s, trending)"
        />
      </div>
      <div v-else class="empty-state card">
        <h3>Chưa có dữ liệu bài hát</h3>
        <p>Kết nối API backend để hiển thị danh sách thịnh hành tại đây.</p>
      </div>
    </section>

    <section class="song-section">
      <div class="section-head">
        <h2>Mới phát hành</h2>
        <router-link to="/library" class="see-all">Xem tất cả</router-link>
      </div>
      <div v-if="newReleases.length" class="grid-cards">
        <SongCard
          v-for="song in newReleases"
          :key="song.id"
          :song="song"
          :active="player.currentSong?.id === song.id"
          @play="(s) => play(s, newReleases)"
        />
      </div>
      <div v-else class="empty-state card">
        <h3>Chưa có bài hát mới</h3>
        <p>Danh sách sẽ được cập nhật khi có dữ liệu từ backend.</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  align-items: center;
  gap: 32px;
  padding: 40px;
  margin-bottom: 36px;
  border-radius: var(--radius-lg);
  background:
    radial-gradient(500px 300px at 100% 0%, rgba(138, 92, 246, 0.28), transparent),
    linear-gradient(160deg, var(--bg-elevated), var(--bg-elevated-2));
  border: 1px solid var(--border);
  overflow: hidden;
}
.hero-copy .eyebrow { color: var(--accent-1); }
.hero-copy h1 { font-size: 36px; margin: 10px 0 12px; line-height: 1.15; }
.hero-copy p { color: var(--text-secondary); font-size: 15px; max-width: 460px; margin-bottom: 22px; }
.hero-actions { display: flex; gap: 12px; flex-wrap: wrap; }

.hero-visual { display: flex; align-items: center; justify-content: center; }
.disc {
  width: 190px; height: 190px; border-radius: 50%;
  background: conic-gradient(from 180deg, var(--accent-1), var(--accent-2), var(--gold), var(--accent-1));
  box-shadow: var(--shadow-glow);
  position: relative;
  animation: spin 14s linear infinite;
}
.disc::after {
  content: '';
  position: absolute; inset: 38%;
  border-radius: 50%;
  background: var(--bg-app);
}
@keyframes spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .disc { animation: none; } }

.song-section { margin-bottom: 32px; }
.see-all { font-size: 13px; color: var(--accent-1); font-weight: 600; }

@media (max-width: 900px) {
  .hero { grid-template-columns: 1fr; padding: 28px; }
  .hero-visual { order: -1; }
}
</style>
