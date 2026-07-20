<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  placeholder: { type: String, default: 'Tìm bài hát, ca sĩ, album...' },
  compact: { type: Boolean, default: false },
})

const router = useRouter()
const keyword = ref('')
let debounceTimer = null

function onInput() {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    if (keyword.value.trim().length > 1) {
      router.push({ path: '/library', query: { q: keyword.value.trim() } })
    }
  }, 400)
}

function onSubmit() {
  clearTimeout(debounceTimer)
  if (keyword.value.trim()) {
    router.push({ path: '/library', query: { q: keyword.value.trim() } })
  }
}
</script>

<template>
  <form class="search-bar" :class="{ compact }" @submit.prevent="onSubmit">
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.35-4.35" stroke-linecap="round" />
    </svg>
    <input v-model="keyword" type="text" :placeholder="placeholder" @input="onInput" />
  </form>
</template>

<style scoped>
.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--bg-elevated-2);
  border: 1px solid var(--border);
  border-radius: var(--radius-pill);
  padding: 9px 16px;
  width: 100%;
  max-width: 420px;
  color: var(--text-tertiary);
  transition: border-color 0.15s ease;
}
.search-bar:focus-within {
  border-color: var(--accent-2);
  color: var(--text-secondary);
}
.search-bar.compact { max-width: 260px; padding: 7px 12px; }
.search-bar input {
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  color: var(--text-primary);
  font-size: 14px;
  font-family: inherit;
}
.search-bar input::placeholder { color: var(--text-tertiary); }
</style>
