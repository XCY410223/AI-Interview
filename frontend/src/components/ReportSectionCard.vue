<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <el-card class="report-section" shadow="never">
    <template #header>
      <span class="report-section__title">{{ title }}</span>
    </template>
    <slot />
  </el-card>
</template>

<style scoped>
.report-section {
  margin-bottom: 1rem;
  border-radius: var(--r-lg);
  overflow: hidden;
}
.report-section__title {
  position: relative;
  padding-left: 0.7rem;
  font-weight: 650;
  color: var(--c-ink);
}
.report-section__title::before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 1em;
  border-radius: 99px;
  background: var(--grad-brand);
}
</style>
