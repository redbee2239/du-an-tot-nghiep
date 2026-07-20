<script setup>
</script>

<template>
  <div class="not-found">
    <span class="code">404</span>
    <h1>Không tìm thấy trang</h1>
    <p>Đường dẫn bạn truy cập không tồn tại hoặc đã được di chuyển.</p>
    <router-link to="/" class="btn btn-primary">Về trang chủ</router-link>
  </div>
</template>

<style scoped>
.not-found {
  min-height: 100svh;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 12px; text-align: center; padding: 24px;
  background: radial-gradient(600px 400px at 50% 20%, rgba(255,61,127,0.12), transparent), var(--bg-app);
}
.code {
  font-family: var(--font-display); font-size: 72px; font-weight: 800;
  background: var(--accent-grad);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
p { color: var(--text-secondary); max-width: 360px; }
</style>
