<script setup lang="ts">
defineProps<{ description?: string }>()
</script>

<template>
  <div class="empty-state">
    <slot>
      <p class="empty-state__text">{{ description || '暂无数据' }}</p>
    </slot>
  </div>
</template>

<style scoped>
.empty-state {
  padding: 2.5rem 0;
  text-align: center;
  color: var(--c-muted);
}
.empty-state::before {
  content: "";
  display: block;
  width: 44px;
  height: 52px;
  margin: 0 auto 0.9rem;
  border: 1.5px solid var(--c-line);
  border-radius: var(--r-sm);
  background: var(--grad-soft);
  box-shadow: var(--shadow-1);
}
.empty-state__text {
  margin: 0;
  color: var(--c-muted);
}
</style>
