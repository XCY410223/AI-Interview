<script setup lang="ts">
import { computed, ref } from 'vue'

defineOptions({ name: 'RegisterView' })
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'

import { useAuthStore } from '@/stores/auth'
import { extractErrorMessage } from '@/utils/error'

const router = useRouter()
const auth = useAuthStore()

const form = ref({ email: '', password: '', confirm: '' })
const loading = ref(false)

const passwordValid = computed(() => form.value.password.length >= 8)

async function onSubmit() {
  if (!form.value.email) {
    ElMessage.warning('请输入邮箱')
    return
  }
  if (!passwordValid.value) {
    ElMessage.warning('密码至少 8 位')
    return
  }
  if (form.value.password !== form.value.confirm) {
    ElMessage.warning('两次密码不一致')
    return
  }
  loading.value = true
  try {
    await auth.register({ email: form.value.email, password: form.value.password })
    ElMessage.success('注册成功')
    router.push('/dashboard')
  } catch (e) {
    ElMessage.error(extractErrorMessage(e, '注册失败'))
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
      <h2>注册</h2>
      <el-form label-position="top" @submit.prevent="onSubmit">
        <el-form-item label="邮箱">
          <el-input v-model="form.email" type="email" placeholder="you@example.com" />
        </el-form-item>
        <el-form-item label="密码（至少 8 位）">
          <el-input v-model="form.password" type="password" show-password />
        </el-form-item>
        <el-form-item label="确认密码">
          <el-input v-model="form.confirm" type="password" show-password @keyup.enter="onSubmit" />
        </el-form-item>
        <el-button type="primary" class="submit" :loading="loading" @click="onSubmit">注册</el-button>
        <router-link class="link" to="/login">已有账号？去登录</router-link>
      </el-form>
    </el-card>
  </div>
</template>

<style scoped>
.auth-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 2rem 1rem;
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
</style>
