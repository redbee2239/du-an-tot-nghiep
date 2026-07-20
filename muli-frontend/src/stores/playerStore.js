import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import http from '../api/axios'

export const usePlayerStore = defineStore('player', () => {
  const queue = ref([])           // danh sách bài hát đang phát (mảng song objects)
  const currentIndex = ref(-1)
  const isPlaying = ref(false)
  const currentTime = ref(0)      // giây
  const duration = ref(0)         // giây
  const volume = ref(0.8)         // 0..1
  const isMuted = ref(false)
  const repeatMode = ref('off')   // off | one | all
  const isShuffled = ref(false)

  const currentSong = computed(() => queue.value[currentIndex.value] || null)
  const progressPercent = computed(() =>
    duration.value ? Math.min(100, (currentTime.value / duration.value) * 100) : 0,
  )
  const hasNext = computed(() => currentIndex.value < queue.value.length - 1 || repeatMode.value === 'all')
  const hasPrev = computed(() => currentIndex.value > 0)

  function setQueue(songs, startIndex = 0) {
    queue.value = songs
    currentIndex.value = startIndex
    isPlaying.value = songs.length > 0
    currentTime.value = 0
  }

  function playSong(song, contextQueue = null) {
    if (contextQueue) {
      setQueue(contextQueue, contextQueue.findIndex((s) => s.id === song.id))
    } else {
      setQueue([song], 0)
    }
    // Tăng lượt nghe (best-effort, không chặn UI nếu lỗi)
    http.post(`/songs/${song.id}/play-count`).catch(() => {})
  }

  function togglePlay() {
    if (currentSong.value) isPlaying.value = !isPlaying.value
  }

  function pause() {
    isPlaying.value = false
  }

  function next() {
    if (isShuffled.value && queue.value.length > 1) {
      let rand = currentIndex.value
      while (rand === currentIndex.value) rand = Math.floor(Math.random() * queue.value.length)
      currentIndex.value = rand
    } else if (currentIndex.value < queue.value.length - 1) {
      currentIndex.value += 1
    } else if (repeatMode.value === 'all') {
      currentIndex.value = 0
    } else {
      isPlaying.value = false
      return
    }
    currentTime.value = 0
    isPlaying.value = true
  }

  function prev() {
    if (currentTime.value > 3) {
      currentTime.value = 0
      return
    }
    if (currentIndex.value > 0) currentIndex.value -= 1
    currentTime.value = 0
  }

  function seek(time) {
    currentTime.value = time
  }

  function setVolume(v) {
    volume.value = v
    isMuted.value = v === 0
  }

  function toggleMute() {
    isMuted.value = !isMuted.value
  }

  function toggleShuffle() {
    isShuffled.value = !isShuffled.value
  }

  function cycleRepeat() {
    repeatMode.value = { off: 'all', all: 'one', one: 'off' }[repeatMode.value]
  }

  return {
    queue,
    currentIndex,
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    repeatMode,
    isShuffled,
    currentSong,
    progressPercent,
    hasNext,
    hasPrev,
    setQueue,
    playSong,
    togglePlay,
    pause,
    next,
    prev,
    seek,
    setVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
  }
})
