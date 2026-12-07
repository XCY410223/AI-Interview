<script setup lang="ts">
import { computed } from 'vue'
import { RouterView, useRouter } from 'vue-router'

import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const email = computed(() => auth.user?.email || '未登录')
const initial = computed(() => email.value.charAt(0).toUpperCase())

const NAV = [
  { to: '/dashboard', label: '工作台', d: 'M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5' },
  { to: '/interview/setup', label: '开始面试', d: 'M8 5v14l11-7z' },
  { to: '/resume/upload', label: '上传简历', d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6' },
  { to: '/report', label: '我的报告', d: 'M4 20V10M10 20V4M16 20v-7M22 20H2' },
  { to: '/question-bank/search', label: '真题题库', d: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5' },
  { to: '/question-bank/templates', label: '题库模板', d: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z' },
  { to: '/interview/history', label: '历史面试', d: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2' },
]

async function onLogout() {
  await auth.logout()
  router.push('/login')
}
</script>

<template>
  <div class="shell">
    <aside class="side">
      <router-link class="brand" to="/dashboard">
        <div class="logo">智</div>
        <div class="brand-text">
          <b>智面</b>
          <small>AI Interview</small>
        </div>
      </router-link>

      <div class="group-label">工作台</div>
      <nav class="nav">
        <router-link v-for="item in NAV" :key="item.to" :to="item.to" class="nav-item">
          <svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path :d="item.d" />
          </svg>
          <span>{{ item.label }}</span>
        </router-link>
      </nav>

      <div class="spacer"></div>

      <div class="user">
        <div class="av">{{ initial }}</div>
        <div class="mail">{{ email }}</div>
        <button class="logout" type="button" @click="onLogout">退出</button>
      </div>
    </aside>

    <main class="main">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.shell {
  display: flex;
  min-height: 100vh;
}
.side {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  width: 232px;
  height: 100vh;
  flex-shrink: 0;
  box-sizing: border-box;
  padding: 1.5rem 1rem;
  overflow-x: hidden;
  overflow-y: auto;
  background: linear-gradient(180deg, var(--c-surface), var(--c-hover));
  border-right: 1px solid var(--c-line);
}
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 0.5rem 1.5rem;
  margin-bottom: 1.2rem;
  border-bottom: 1px solid var(--c-line);
  text-decoration: none;
}
.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 10px;
  background: var(--grad-brand);
  color: var(--c-on-brand);
  font-weight: 700;
}
.brand-text b {
  display: block;
  color: var(--c-ink);
  font-size: 1rem;
  line-height: 1.3;
}
.brand-text small {
  display: block;
  color: var(--c-muted);
  font-size: 0.7rem;
  font-weight: 400;
}
.group-label {
  padding: 0 0.75rem;
  margin: 0.4rem 0 0.6rem;
  color: var(--c-muted);
  font-size: 0.7rem;
  letter-spacing: 0.1em;
}
.nav {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 0.7rem 0.8rem;
  border-radius: var(--r-md);
  color: var(--c-text);
  font-size: 0.88rem;
  text-decoration: none;
  transition: background var(--dur-2) var(--ease-out), color var(--dur-2) var(--ease-out);
}
.nav-item:hover {
  background: var(--c-pri-soft);
  color: var(--c-pri);
  text-decoration: none;
}
.nav-item.router-link-active {
  background: var(--grad-brand);
  color: var(--c-on-brand);
  box-shadow: var(--glow-3);
}
.ico {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  opacity: 0.75;
}
.nav-item.router-link-active .ico {
  opacity: 1;
}
.spacer {
  flex: 1;
}
.user {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0.8rem 0.6rem;
  margin-top: 1rem;
  border-top: 1px solid var(--c-line);
}
.av {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border-radius: 50%;
  background: var(--c-pri-soft);
  color: var(--c-pri);
  font-size: 0.85rem;
  font-weight: 700;
}
.mail {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  color: var(--c-text);
  font-size: 0.75rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.logout {
  margin-left: auto;
  padding: 0;
  border: 0;
  background: none;
  color: var(--c-muted);
  font-size: 0.72rem;
  cursor: pointer;
}
.logout:hover {
  color: var(--c-rose);
}
.main {
  flex: 1;
  min-width: 0;
  min-height: 100vh;
}
@media (max-width: 900px) {
  .side {
    width: 64px;
    padding: 1.5rem 0.5rem;
  }
  .brand {
    justify-content: center;
    padding: 0 0 1.2rem;
  }
  .brand-text,
  .group-label,
  .nav-item span,
  .user .mail,
  .user .logout {
    display: none;
  }
  .nav-item {
    justify-content: center;
  }
  .user {
    justify-content: center;
    padding: 0.8rem 0;
  }
}
</style>
