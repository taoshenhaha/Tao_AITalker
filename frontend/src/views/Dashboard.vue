<template>
  <div class="dashboard-container">
    <!-- 用户信息 -->
    <el-card class="user-info-card" shadow="hover" style="margin-top: 24px;">
      <template #header>
        <div class="card-header">
          <span>用户信息</span>
          <el-button type="primary" size="small" @click="goToProfile">
            <el-icon><Edit /></el-icon>
            <span>编辑资料</span>
          </el-button>
        </div>
      </template>
      <div class="user-info-content">
        <div class="user-avatar-large">
          <el-avatar :size="80" class="avatar-large">
            {{ user?.username?.[0]?.toUpperCase() || 'U' }}
          </el-avatar>
          <div class="user-name-large">{{ user?.username }}</div>
          <div class="user-role">{{ user?.role === 'admin' ? '管理员' : '普通用户' }}</div>
        </div>
        <div class="user-details">
          <div class="detail-row">
            <span class="detail-label">用户名:</span>
            <span class="detail-value">{{ user?.username }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">邮箱:</span>
            <span class="detail-value">{{ user?.email }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">注册时间:</span>
            <span class="detail-value">{{ formatDate(user?.created_at) }}</span>
          </div>
        </div>
      </div>
    </el-card>
    
    <!-- 统计卡片 -->
    <div class="stats-grid" style="margin-top: 24px;">
      <el-card class="stat-card" shadow="hover" :body-style="{ padding: '20px' }">
        <div class="stat-item">
          <div class="stat-icon user-icon">
            <el-icon :size="40" color="#409eff"><User /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-value">128</div>
            <div class="stat-label">总用户数</div>
          </div>
          <div class="stat-trend positive">
            <el-icon><ArrowUp /></el-icon>
            <span>+12.5%</span>
          </div>
        </div>
      </el-card>
      
      <el-card class="stat-card" shadow="hover" :body-style="{ padding: '20px' }">
        <div class="stat-item">
          <div class="stat-icon visit-icon">
            <el-icon :size="40" color="#67c23a"><DataAnalysis /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-value">456</div>
            <div class="stat-label">今日访问</div>
          </div>
          <div class="stat-trend positive">
            <el-icon><ArrowUp /></el-icon>
            <span>+8.3%</span>
          </div>
        </div>
      </el-card>
      
      <el-card class="stat-card" shadow="hover" :body-style="{ padding: '20px' }">
        <div class="stat-item">
          <div class="stat-icon message-icon">
            <el-icon :size="40" color="#f56c6c"><ChatLineRound /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-value">3</div>
            <div class="stat-label">系统消息</div>
          </div>
          <div class="stat-trend negative">
            <el-icon><ArrowDown /></el-icon>
            <span>-2.1%</span>
          </div>
        </div>
      </el-card>
    </div>
    
    <!-- 系统状态 -->
    <div class="system-status" style="margin-top: 24px;">
      <el-card shadow="hover">
        <template #header>
          <div class="card-header">
            <span>系统状态</span>
          </div>
        </template>
        <div class="status-grid">
          <div class="status-item">
            <div class="status-label">当前在线</div>
            <div class="status-value online">24 人</div>
          </div>
          <div class="status-item">
            <div class="status-label">服务器状态</div>
            <div class="status-value healthy">正常</div>
          </div>
          <div class="status-item">
            <div class="status-label">数据库状态</div>
            <div class="status-value healthy">正常</div>
          </div>
          <div class="status-item">
            <div class="status-label">系统版本</div>
            <div class="status-value">1.0.0</div>
          </div>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { User, DataAnalysis, ChatLineRound, HomeFilled, ArrowUp, ArrowDown, Edit } from '@element-plus/icons-vue'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const user = ref(null)

// 格式化日期
const formatDate = (dateString) => {
  if (!dateString) return '未知'
  const date = new Date(dateString)
  return date.toLocaleString('zh-CN')
}

// 跳转到个人中心
const goToProfile = () => {
  router.push('/profile')
}

// 组件挂载时获取用户信息
onMounted(async () => {
  try {
    const response = await authStore.getMe()
    user.value = response.user
  } catch (error) {
    console.error('获取用户信息失败:', error)
  }
})
</script>

<style scoped>
.dashboard-container {
  min-height: 100%;
}

.page-header {
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #1f2329;
  margin-bottom: 8px;
}

.page-breadcrumb {
  font-size: 14px;
  color: #909399;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card {
  border-radius: 12px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(64, 158, 255, 0.15);
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 20px;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.user-icon {
  background: linear-gradient(135deg, #ecf5ff, #e6f7ff);
}

.visit-icon {
  background: linear-gradient(135deg, #f0f9eb, #e6f7ee);
}

.message-icon {
  background: linear-gradient(135deg, #fef0f0, #fce8e8);
}

.stat-content {
  flex: 1;
}

.stat-value {
  font-size: 24px;
  font-weight: 600;
  color: #1f2329;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: #909399;
}

.stat-trend {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
}

.stat-trend.positive {
  color: #67c23a;
}

.stat-trend.negative {
  color: #f56c6c;
}

.user-info-card {
  border-radius: 12px;
  overflow: hidden;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  font-weight: 500;
  color: #303133;
}

.user-info-content {
  display: flex;
  align-items: flex-start;
  gap: 32px;
  padding: 20px 0;
}

.user-avatar-large {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.avatar-large {
  background: linear-gradient(135deg, #409eff, #69c0ff);
  color: white;
  font-size: 32px;
  font-weight: 600;
}

.user-name-large {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.user-role {
  font-size: 14px;
  color: #909399;
  padding: 2px 8px;
  border-radius: 10px;
  background-color: #f5f7fa;
}

.user-details {
  flex: 1;
  min-width: 0;
}

.detail-row {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.detail-label {
  font-size: 14px;
  color: #606266;
  width: 80px;
  flex-shrink: 0;
}

.detail-value {
  font-size: 14px;
  color: #303133;
  flex: 1;
  word-break: break-all;
}

.system-status {
  margin-top: 24px;
}

.status-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.status-item {
  text-align: center;
  padding: 20px;
  border-radius: 8px;
  background-color: #f9fafc;
  transition: all 0.3s ease;
}

.status-item:hover {
  background-color: #ecf5ff;
}

.status-label {
  font-size: 14px;
  color: #909399;
  margin-bottom: 8px;
}

.status-value {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
}

.status-value.online {
  color: #67c23a;
}

.status-value.healthy {
  color: #67c23a;
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
  
  .user-info-content {
    flex-direction: column;
    text-align: center;
    gap: 24px;
  }
  
  .detail-row {
    justify-content: center;
  }
  
  .status-grid {
    grid-template-columns: 1fr;
  }
}
</style>