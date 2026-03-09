<template>
  <div class="system-container">
    <div class="system-header">
      <h2>系统管理</h2>
      <el-breadcrumb separator="/">
        <el-breadcrumb-item :to="{ path: '/dashboard' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>系统管理</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    
    <el-row :gutter="20">
      <el-col :span="12">
        <el-card class="system-card">
          <template #header>
            <div class="card-header">
              <h3>系统信息</h3>
            </div>
          </template>
          
          <el-descriptions :column="1" border>
            <el-descriptions-item label="系统名称">后台管理系统</el-descriptions-item>
            <el-descriptions-item label="版本号">v1.0.0</el-descriptions-item>
            <el-descriptions-item label="服务器环境">Node.js + Express</el-descriptions-item>
            <el-descriptions-item label="数据库">SQLite</el-descriptions-item>
            <el-descriptions-item label="运行时间">7天23小时</el-descriptions-item>
          </el-descriptions>
        </el-card>
      </el-col>
      
      <el-col :span="12">
        <el-card class="system-card">
          <template #header>
            <div class="card-header">
              <h3>系统监控</h3>
            </div>
          </template>
          
          <el-descriptions :column="1" border>
            <el-descriptions-item label="CPU使用率">
              <el-progress :percentage="cpuUsage" :color="cpuColor" />
            </el-descriptions-item>
            <el-descriptions-item label="内存使用率">
              <el-progress :percentage="memoryUsage" :color="memoryColor" />
            </el-descriptions-item>
            <el-descriptions-item label="磁盘使用率">
              <el-progress :percentage="diskUsage" :color="diskColor" />
            </el-descriptions-item>
          </el-descriptions>
        </el-card>
      </el-col>
    </el-row>
    
    <el-card class="system-card" style="margin-top: 20px">
      <template #header>
        <div class="card-header">
          <h3>系统日志</h3>
        </div>
      </template>
      
      <el-table :data="logs" style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="type" label="类型" width="100">
          <template #default="{ row }">
            <el-tag :type="getLogType(row.type)" size="small">
              {{ row.type }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="message" label="消息" />
        <el-table-column prop="createdAt" label="时间" width="180" />
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

const loading = ref(false)
const cpuUsage = ref(45)
const memoryUsage = ref(60)
const diskUsage = ref(30)

const cpuColor = (percentage) => {
  if (percentage < 60) return '#67c23a'
  if (percentage < 80) return '#e6a23c'
  return '#f56c6c'
}

const memoryColor = (percentage) => {
  if (percentage < 60) return '#67c23a'
  if (percentage < 80) return '#e6a23c'
  return '#f56c6c'
}

const diskColor = (percentage) => {
  if (percentage < 60) return '#67c23a'
  if (percentage < 80) return '#e6a23c'
  return '#f56c6c'
}

const logs = ref([])
const getLogType = (type) => {
  const typeMap = {
    info: 'success',
    warning: 'warning',
    error: 'danger'
  }
  return typeMap[type] || 'primary'
}

const loadLogs = async () => {
  loading.value = true
  try {
    // 模拟获取系统日志
    await new Promise(resolve => setTimeout(resolve, 500))
    logs.value = [
      { id: 1, type: 'info', message: '系统启动成功', createdAt: '2026-03-09 08:00:00' },
      { id: 2, type: 'info', message: '用户 admin 登录成功', createdAt: '2026-03-09 08:05:00' },
      { id: 3, type: 'warning', message: '数据库连接池接近上限', createdAt: '2026-03-09 09:00:00' },
      { id: 4, type: 'error', message: '用户登录失败: 密码错误', createdAt: '2026-03-09 10:00:00' }
    ]
  } catch (error) {
    ElMessage.error('获取系统日志失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadLogs()
})
</script>

<style scoped>
.system-container {
  padding: 20px;
}

.system-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.system-header h2 {
  margin: 0;
  color: #303133;
}

.system-card {
  margin-bottom: 20px;
}

.card-header h3 {
  margin: 0;
  color: #303133;
}
</style>