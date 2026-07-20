<script setup>
defineProps({
  song: { type: Object, required: true }, // { id, title, coverImage, artist: { id, name } }
  active: { type: Boolean, default: false },
})
defineEmits(['play'])
</script>

<template>
  <button class="song-card" :class="{ 'is-active': active }" @click="$emit('play', song)">
    <div class="cover">
      <img v-if="song.coverImage" :src="song.coverImage" :alt="song.title" />
      <div v-else class="cover-fallback">🎵</div>
      <span class="play-overlay" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </div>
    <h3 class="title">{{ song.title }}</h3>
    <p class="artist">{{ song.artist?.name || 'Đang cập nhật' }}</p>
  </button>
</template>

<style scoped>
.song-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  width: 100%;
  padding: 12px;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  text-align: left;
  transition: background 0.15s ease, transform 0.15s ease, border-color 0.15s ease;
}
.song-card:hover {
  background: var(--bg-elevated-2);
  border-color: var(--border-strong);
  transform: translateY(-2px);
}
.song-card.is-active { border-color: var(--accent-2); }

.cover {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: var(--bg-elevated-2);
  margin-bottom: 8px;
}
.cover img { width: 100%; height: 100%; object-fit: cover; display: block; }
.cover-fallback {
  width: 100%; height: 100%;
  display: flex; align-items: center; justify-content: center;
  font-size: 32px;
  color: var(--text-tertiary);
}
.play-overlay {
  position: absolute;
  right: 8px;
  bottom: 8px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--accent-grad);
  color: #fff;
  opacity: 0;
  transform: translateY(6px);
  transition: opacity 0.15s ease, transform 0.15s ease;
  box-shadow: var(--shadow-glow);
}
.song-card:hover .play-overlay { opacity: 1; transform: translateY(0); }

.title {
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}
.artist {
  font-size: 12.5px;
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}
</style>
