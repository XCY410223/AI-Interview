<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

import { listInterviews } from '@/api/interview'
import { listReports } from '@/api/report'
import { listResumes } from '@/api/resume'
import EmptyState from '@/components/EmptyState.vue'
import { useAuthStore } from '@/stores/auth'
import { gradeOf, type ReportListItem, type ReportStatus, type Resume } from '@/types'

defineOptions({ name: 'DashboardView' })

const router = useRouter()
const auth = useAuthStore()
const resumes = ref<Resume[]>([])
const reports = ref<ReportListItem[]>([])
const interviewTotal = ref(0)
const loading = ref(false)
const today = new Date().toLocaleDateString('zh-CN')

onMounted(async () => {
  loading.value = true
  try {
    // 三块数据独立加载：任一失败不影响其余内容
    const [resumePage, reportPage, interviewPage] = await Promise.allSettled([
      listResumes(),
      listReports(1, 20),
      listInterviews(1, 1),
    ])
    if (resumePage.status === 'fulfilled') resumes.value = resumePage.value.items
    if (reportPage.status === 'fulfilled') reports.value = reportPage.value.items
    if (interviewPage.status === 'fulfilled') interviewTotal.value = interviewPage.value.total
  } finally {
    loading.value = false
  }
})

const STATUS_TEXT: Record<string, string> = {
  pending: '排队中',
  processing: '解析中',
  completed: '完成',
  failed: '失败',
}

const STATUS_CLASS: Record<string, string> = {
  pending: 'tag-amber',
  processing: 'tag-blue',
  completed: 'tag-green',
  failed: 'tag-red',
}

function statusText(status: string): string {
  return STATUS_TEXT[status] ?? status
}

function statusClass(status: string): string {
  return STATUS_CLASS[status] ?? 'tag-blue'
}

const REPORT_STATUS_TEXT: Record<ReportStatus, string> = {
  pending: '排队中',
  processing: '生成中',
  completed: '已完成',
  failed: '失败',
}

function gradeText(row: ReportListItem): string {
  if (row.grade) return row.grade
  if (row.overall_score != null) return gradeOf(row.overall_score)
  return '—'
}
</script>

<template>
  <div class="dashboard">
    <div class="top">
      <h2>你好，{{ auth.user?.email || '同学' }}</h2>
      <span class="date">{{ today }}</span>
    </div>

    <div class="stat-row">
      <div class="stat">
        <div class="lbl">我的简历</div>
        <div class="num">{{ resumes.length }} <small>份</small></div>
      </div>
      <div class="stat">
        <div class="lbl">面试场次</div>
        <div class="num pri">{{ interviewTotal }} <small>场</small></div>
      </div>
      <div class="stat">
        <div class="lbl">评估报告</div>
        <div class="num">{{ reports.length }} <small>份</small></div>
      </div>
    </div>

    <el-card>
      <h3>我的简历</h3>
      <el-table
        v-if="resumes.length"
        :data="resumes"
        v-loading="loading"
        @row-click="(row: Resume) => router.push(`/resume/${row.id}`)"
      >
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="original_ext" label="类型" width="100" />
        <el-table-column label="状态" width="120">
          <template #default="{ row }">
            <span class="tag" :class="statusClass(row.status)">{{ statusText(row.status) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="uploaded_at" label="上传时间" />
      </el-table>
      <EmptyState v-else description="还没有简历，点击上方上传" />
    </el-card>

    <el-card class="report-card">
      <div class="report-card__head">
        <h3>我的报告</h3>
        <el-button v-if="reports.length" link type="primary" @click="router.push('/report')">查看全部</el-button>
      </div>
      <el-table
        v-if="reports.length"
        :data="reports"
        @row-click="(row: ReportListItem) => router.push(`/report/${row.report_id}`)"
      >
        <el-table-column prop="report_id" label="报告 ID" width="90" />
        <el-table-column prop="interview_id" label="面试 ID" width="90" />
        <el-table-column label="状态" width="110">
          <template #default="{ row }">
            <span class="tag" :class="statusClass(row.status)">{{ REPORT_STATUS_TEXT[row.status as ReportStatus] ?? row.status }}</span>
          </template>
        </el-table-column>
        <el-table-column label="总分" width="90">
          <template #default="{ row }">
            {{ row.overall_score != null ? row.overall_score.toFixed(1) : '—' }}
          </template>
        </el-table-column>
        <el-table-column label="等级" width="100">
          <template #default="{ row }">{{ gradeText(row) }}</template>
        </el-table-column>
        <el-table-column prop="generated_at" label="生成时间" />
      </el-table>
      <EmptyState v-else description="还没有报告，完成一场面试后自动生成" />
    </el-card>
  </div>
</template>

<style scoped>
.dashboard {
  max-width: var(--w-wide);
  margin: 0 auto;
  padding: 2rem 1rem 3rem;
}
.top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}
.top h2 {
  position: relative;
  margin: 0;
  padding-left: 0.9rem;
  font-size: 1.3rem;
}
.top h2::before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 1.1em;
  border-radius: 99px;
  background: var(--grad-brand);
}
.date {
  color: var(--c-muted);
  font-size: 0.82rem;
}
.stat-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
}
.stat {
  position: relative;
  overflow: hidden;
  padding: 1.1rem 1.25rem;
  background: var(--c-surface);
  border: 1px solid var(--c-line);
  border-radius: var(--r-lg);
  box-shadow: var(--shadow-1);
}
.stat::after {
  content: "";
  position: absolute;
  right: -20px;
  top: -20px;
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: var(--grad-soft);
}
.lbl {
  position: relative;
  z-index: 1;
  margin-bottom: 0.5rem;
  color: var(--c-muted);
  font-size: 0.78rem;
}
.num {
  position: relative;
  z-index: 1;
  color: var(--c-ink);
  font-size: 1.75rem;
  font-weight: 700;
}
.num.pri {
  background: var(--grad-brand);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.num small {
  color: var(--c-muted);
  font-size: 0.8rem;
  font-weight: 400;
}
.tag {
  display: inline-block;
  padding: 0.15rem 0.6rem;
  border-radius: 99px;
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1.6;
}
.tag-green {
  background: var(--c-teal-soft);
  color: var(--c-teal);
}
.tag-amber {
  background: var(--c-amber-soft);
  color: var(--c-amber);
}
.tag-blue {
  background: var(--c-pri-soft);
  color: var(--c-pri);
}
.tag-red {
  background: var(--c-rose-soft);
  color: var(--c-rose);
}
.dashboard :deep(.el-card) {
  border: 1px solid var(--c-line);
  border-radius: var(--r-lg);
  box-shadow: var(--shadow-1);
  transition: box-shadow var(--dur-2) var(--ease-out);
  animation: fadeUp 0.5s var(--ease-out) both;
}
.dashboard :deep(.el-card:hover) {
  box-shadow: var(--shadow-2);
}
.dashboard .report-card {
  margin-top: 1.5rem;
  animation-delay: 0.08s;
}
.dashboard h3 {
  position: relative;
  padding-left: 0.75rem;
  margin: 0 0 1rem;
}
.dashboard h3::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.32em;
  width: 3px;
  height: 1em;
  border-radius: 99px;
  background: var(--c-pri);
}
.dashboard :deep(.el-table) {
  border-radius: var(--r-md);
}
.dashboard :deep(.el-table th.el-table__cell) {
  background: var(--grad-soft);
  font-weight: 600;
  color: var(--c-text);
}
.dashboard :deep(.el-table__row) {
  cursor: pointer;
}
.report-card__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.report-card__head h3 {
  margin: 0;
}
@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@media (max-width: 900px) {
  .stat-row {
    grid-template-columns: 1fr;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dashboard :deep(.el-card) {
    animation: none;
    transition: none;
  }
}
</style>
