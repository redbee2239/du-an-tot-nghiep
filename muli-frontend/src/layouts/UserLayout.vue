<script setup>
import Sidebar from '../components/Sidebar.vue'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import MusicPlayer from '../components/MusicPlayer.vue'
</script>

<template>
  <div class="user-layout">
    <Sidebar />
    <div class="main-column">
      <Header />
      <main class="content">
        <router-view />
        <Footer />
      </main>
    </div>
    <MusicPlayer />
  </div>
</template>

<style scoped>
.user-layout {
  min-height: 100svh;
}
.main-column {
  margin-left: var(--sidebar-w);
  min-height: 100svh;
  display: flex;
  flex-direction: column;
}
.content {
  flex: 1;
  padding-bottom: var(--player-h);
}

@media (max-width: 900px) {
  .main-column { margin-left: 0; }
}
</style>
