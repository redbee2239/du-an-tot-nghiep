<script setup>
import { computed } from 'vue'
import { usePlayerStore } from '../stores/playerStore'

const player = usePlayerStore()

const currentTimeLabel = computed(() => formatTime(player.currentTime))
const durationLabel = computed(() => formatTime(player.duration))

function formatTime(sec) {
  if (!sec || Number.isNaN(sec)) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

function onSeek(e) {
  const pct = Number(e.target.value)
  player.seek((pct / 100) * (player.duration || 0))
}

function onVolume(e) {
  player.setVolume(Number(e.target.value) / 100)
}
</script>

<template>
  <div class="player-bar" :class="{ 'is-empty': !player.currentSong }">
    <div class="now-playing">
      <template v-if="player.currentSong">
        <div class="cover">
          <img v-if="player.currentSong.coverImage" :src="player.currentSong.coverImage" alt="" />
          <span v-else>🎵</span>
        </div>
        <div class="meta">
          <p class="title">{{ player.currentSong.title }}</p>
          <p class="artist">{{ player.currentSong.artist?.name || 'Đang cập nhật' }}</p>
        </div>
        <button
          class="icon-btn heart-btn"
          :aria-pressed="player.currentSong.isFavorite"
          title="Yêu thích"
        >
          <svg width="17" height="17" viewBox="0 0 24 24" :fill="player.currentSong.isFavorite ? 'var(--accent-1)' : 'none'" stroke="currentColor" stroke-width="2">
            <path d="M12 20.5s-7.5-4.9-10-9.6C.5 7.2 2.7 4 6.2 4c2 0 3.6 1 5.8 3.3C14.2 5 15.8 4 17.8 4c3.5 0 5.7 3.2 4.2 6.9-2.5 4.7-10 9.6-10 9.6Z" stroke-linejoin="round"/>
          </svg>
        </button>
      </template>
      <p v-else class="idle-label">Chưa có bài hát nào đang phát</p>
    </div>

    <div class="controls">
      <div class="transport">
        <button class="icon-btn" :disabled="!player.hasPrev" title="Bài trước" @click="player.prev">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5 9 12l11 7z"/></svg>
        </button>
        <button class="play-btn" :disabled="!player.currentSong" @click="player.togglePlay" title="Phát / Tạm dừng">
          <svg v-if="!player.isPlaying" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>
        </button>
        <button class="icon-btn" :disabled="!player.hasNext" title="Bài kế tiếp" @click="player.next">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5l11 7-11 7z"/></svg>
        </button>
      </div>

      <div class="progress">
        <span class="time">{{ currentTimeLabel }}</span>
        <input
          type="range"
          min="0"
          max="100"
          :value="player.progressPercent"
          class="scrubber"
          @input="onSeek"
        />
        <span class="time">{{ durationLabel }}</span>
      </div>
    </div>

    <div class="side-controls">
      <button class="icon-btn" :class="{ active: player.isShuffled }" title="Phát ngẫu nhiên" @click="player.toggleShuffle">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m16 3 5 5-5 5M21 8H10.5C7 8 6 10 4 13M8 21l-5-5 5-5M3 16h10.5c3.5 0 4.5-2 6.5-5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <button class="icon-btn" :class="{ active: player.repeatMode !== 'off' }" title="Lặp lại" @click="player.cycleRepeat">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m17 2 4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <div class="volume">
        <button class="icon-btn" @click="player.toggleMute">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 5V4L8 9z"/></svg>
        </button>
        <input type="range" min="0" max="100" :value="player.isMuted ? 0 : player.volume * 100" class="scrubber small" @input="onVolume" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.player-bar {
  position: fixed;
  left: var(--sidebar-w);
  right: 0;
  bottom: 0;
  height: var(--player-h);
  display: grid;
  grid-template-columns: 1fr minmax(320px, 640px) 1fr;
  align-items: center;
  gap: 16px;
  padding: 0 20px;
  background: var(--bg-base);
  border-top: 1px solid var(--border);
  z-index: 25;
}
.player-bar.is-empty { opacity: 0.85; }

.now-playing { display: flex; align-items: center; gap: 12px; min-width: 0; }
.cover {
  width: 52px; height: 52px;
  border-radius: var(--radius-sm);
  background: var(--bg-elevated-2);
  display: flex; align-items: center; justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}
.cover img { width: 100%; height: 100%; object-fit: cover; }
.meta { min-width: 0; }
.title { font-size: 13.5px; font-weight: 600; color: var(--text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.artist { font-size: 12px; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.idle-label { font-size: 13px; color: var(--text-tertiary); }

.controls { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.transport { display: flex; align-items: center; gap: 14px; }
.play-btn {
  display: flex; align-items: center; justify-content: center;
  width: 36px; height: 36px;
  border-radius: 50%;
  border: none;
  background: var(--accent-grad);
  color: #fff;
  box-shadow: var(--shadow-glow);
}
.play-btn:disabled { opacity: 0.4; box-shadow: none; }

.icon-btn {
  display: flex; align-items: center; justify-content: center;
  background: transparent; border: none; color: var(--text-secondary);
  padding: 6px; border-radius: var(--radius-sm);
}
.icon-btn:hover:not(:disabled) { color: var(--text-primary); }
.icon-btn:disabled { opacity: 0.35; }
.icon-btn.active { color: var(--accent-1); }
.heart-btn { flex-shrink: 0; }

.progress { display: flex; align-items: center; gap: 8px; width: 100%; }
.time { font-family: var(--font-mono); font-size: 11px; color: var(--text-tertiary); width: 34px; text-align: center; }

.scrubber {
  -webkit-appearance: none;
  appearance: none;
  flex: 1;
  height: 4px;
  border-radius: var(--radius-pill);
  background: linear-gradient(to right, var(--accent-2) 0%, var(--accent-2) var(--val, 0%), var(--bg-hover) var(--val, 0%));
  outline: none;
}
.scrubber::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 12px; height: 12px;
  border-radius: 50%;
  background: #fff;
  cursor: pointer;
  box-shadow: var(--shadow-glow);
}
.scrubber.small { max-width: 90px; }

.side-controls { display: flex; align-items: center; justify-content: flex-end; gap: 6px; }
.volume { display: flex; align-items: center; gap: 6px; }

@media (max-width: 900px) {
  .player-bar { left: 0; grid-template-columns: 1fr auto; }
  .side-controls { display: none; }
}
</style>
