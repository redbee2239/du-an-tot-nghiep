<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer-brand">
      <span class="brand-mark">M</span>
      <span>Muli</span>
    </div>
    <nav class="footer-links">
      <a href="#">Về Muli</a>
      <a href="#">Hỗ trợ</a>
      <a href="#">Điều khoản</a>
      <a href="#">Chính sách bảo mật</a>
    </nav>
    <p class="footer-copy">© {{ year }} Muli. Đồ án tốt nghiệp — chỉ dùng cho mục đích học tập.</p>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--border);
  padding: 24px 32px 32px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  color: var(--text-tertiary);
  font-size: 12.5px;
}
.footer-brand {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-display);
  font-weight: 700;
  color: var(--text-secondary);
}
.footer-brand .brand-mark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: var(--accent-grad);
  color: #fff;
  font-size: 12px;
}
.footer-links { display: flex; gap: 18px; flex-wrap: wrap; }
.footer-links a:hover { color: var(--text-primary); }
.footer-copy { width: 100%; order: 3; }

@media (max-width: 900px) {
  .footer { padding: 20px 16px 28px; }
}
</style>
