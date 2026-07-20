
<template>
  <component :is="layout">
    <RouterView />
  </component>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";

import DefaultLayout from "@/layouts/AdminLayout.vue";
import AuthLayout from "@/layouts/UserLayout.vue";

const route = useRoute();

const layout = computed(() => {
  return route.meta.layout === "auth"
    ? AuthLayout
    : DefaultLayout;
});
</script>