<script setup lang="ts">
import { ref } from 'vue'

defineOptions({ name: 'LoginView' })
import { ElMessage } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'

import { useAuthStore } from '@/stores/auth'
import { extractErrorMessage } from '@/utils/error'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const form = ref({ email: '', password: '' })
const loading = ref(false)

async function onSubmit() {
  if (!form.value.email || !form.value.password) {
    ElMessage.warning('请输入邮箱和密码')
    return
  }
  loading.value = true
  try {
    await auth.login(form.value)
    ElMessage.success('登录成功')
    const redirect = route.query.redirect
    router.push(typeof redirect === 'string' ? redirect : '/dashboard')
  } catch (e) {
    ElMessage.error(extractErrorMessage(e, '登录失败'))
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="auth-page">
    <el-card class="auth-card">
      <div class="brandline">
        <div class="brand-logo">智</div>
        <div>
          <b>智面 AI 面试</b>
          <small>AI-Interview-Pro</small>
        </div>
      </div>
      <h2>登录</h2>
      <el-form label-position="top" @submit.prevent="onSubmit">
        <el-form-item label="邮箱">
          <el-input v-model="form.email" type="email" placeholder="you@example.com" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" show-password @keyup.enter="onSubmit" />
        </el-form-item>
        <el-button type="primary" class="submit" :loading="loading" @click="onSubmit">登录</el-button>
        <router-link class="link" to="/forgot-password">忘记密码？</router-link>
        <router-link class="link" to="/register">没有账号？去注册</router-link>
      </el-form>
    </el-card>
    <p class="auth-hint">专业 AI 模拟面试平台 · 让每一次练习都有价值</p>
  </div>
</template>

<style scoped>
.auth-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 4rem 1rem 7rem;
  position: relative;
  background: url('@/assets/auth-bg.webp') center center / cover no-repeat;
}
.auth-page::before {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--auth-veil);
}
.auth-card {
  position: relative;
  z-index: 1;
  overflow: hidden;
  width: 400px;
  max-width: 100%;
  padding: 2.25rem 2rem 1.75rem;
  background: var(--c-glass);
  border: 1px solid var(--c-glass-line);
  border-radius: var(--r-lg);
  box-shadow: var(--shadow-3);
  backdrop-filter: blur(18px) saturate(160%);
  transition: transform var(--dur-2) var(--ease-out), box-shadow var(--dur-2) var(--ease-out);
}
.auth-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-2);
}
.auth-card::before {
  content: "";
  position: absolute;
  inset: 0 0 auto;
  height: 4px;
  background: var(--grad-brand);
}
.auth-card h2 {
  margin: 0 0 1.5rem;
  font-size: 1.5rem;
  letter-spacing: 0.02em;
  background: var(--grad-brand);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.auth-card :deep(.el-form-item__label) {
  color: var(--c-text);
  font-weight: 600;
  font-size: 0.875rem;
}
.auth-card :deep(.el-input__wrapper) {
  border-radius: var(--r-md);
  padding: 0.55rem 0.75rem;
  box-shadow: 0 0 0 1px var(--c-line) inset;
  transition: box-shadow var(--dur-1) var(--ease-out), background var(--dur-1);
}
.auth-card :deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px var(--c-pri-soft) inset;
}
.auth-card :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1.5px var(--c-pri) inset, var(--shadow-focus);
  background: var(--c-surface);
}
.auth-card .submit {
  position: relative;
  overflow: hidden;
  height: 44px;
  width: 100%;
  border: 0;
  border-radius: var(--r-md);
  background: var(--grad-brand);
  box-shadow: var(--glow-1);
  font-weight: 600;
  letter-spacing: 0.04em;
  transition: transform var(--dur-2) var(--ease-out), box-shadow var(--dur-2) var(--ease-out);
}
.auth-card .submit:hover {
  transform: translateY(-2px);
  box-shadow: var(--glow-2);
}
.auth-card .submit::after {
  content: "";
  position: absolute;
  top: 0;
  left: -60%;
  width: 35%;
  height: 100%;
  background: var(--sheen);
  transform: skewX(-20deg);
  transition: left 0.6s var(--ease-out);
}
.auth-card .submit:hover::after {
  left: 130%;
}
.auth-card .link {
  display: block;
  margin-top: 1.1rem;
  text-align: center;
  font-size: 0.85rem;
  color: var(--c-muted);
  transition: color var(--dur-1);
}
.auth-card .link:hover {
  color: var(--c-pri);
  text-decoration: none;
}
.brandline {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 1.4rem;
}
.brand-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  border-radius: 11px;
  background: var(--grad-brand);
  color: var(--c-on-brand);
  font-size: 16px;
  font-weight: 700;
}
.brandline b {
  display: block;
  color: var(--c-ink);
  font-size: 1.05rem;
  line-height: 1.3;
}
.brandline small {
  display: block;
  color: var(--c-muted);
  font-size: 0.72rem;
  font-weight: 400;
}
.auth-hint {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 1.5rem;
  z-index: 1;
  margin: 0;
  text-align: center;
  color: var(--c-muted);
  font-size: 0.8rem;
}
</style>
