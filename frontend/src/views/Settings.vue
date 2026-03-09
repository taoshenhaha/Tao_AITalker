<template>
  <div class="settings-container">
    <div class="settings-header">
      <h2>设置</h2>
      <el-breadcrumb separator="/">
        <el-breadcrumb-item :to="{ path: '/dashboard' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>设置</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    
    <el-card class="settings-card">
      <template #header>
        <div class="card-header">
          <h3>系统设置</h3>
        </div>
      </template>
      
      <el-form :model="settings" label-width="120px" class="settings-form">
        <el-form-item label="网站名称">
          <el-input v-model="settings.siteName" placeholder="请输入网站名称" />
        </el-form-item>
        
        <el-form-item label="网站描述">
          <el-input
            v-model="settings.siteDescription"
            type="textarea"
            :rows="3"
            placeholder="请输入网站描述"
          />
        </el-form-item>
        
        <el-form-item label="邮件通知">
          <el-switch v-model="settings.emailNotification" />
        </el-form-item>
        
        <el-form-item label="自动保存">
          <el-switch v-model="settings.autoSave" />
        </el-form-item>
        
        <el-form-item label="语言设置">
          <el-select v-model="settings.language" placeholder="请选择语言">
            <el-option label="中文" value="zh-CN" />
            <el-option label="英文" value="en-US" />
          </el-select>
        </el-form-item>
        
        <el-form-item label="主题颜色">
          <el-color-picker v-model="settings.themeColor" />
        </el-form-item>
      </el-form>
      
      <div class="action-buttons">
        <el-button type="primary" @click="handleSave">保存设置</el-button>
        <el-button @click="handleReset">重置</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'

const settings = ref({
  siteName: '后台管理系统',
  siteDescription: '这是一个功能完善的后台管理系统',
  emailNotification: true,
  autoSave: false,
  language: 'zh-CN',
  themeColor: '#409eff'
})

onMounted(() => {
  const savedSettings = localStorage.getItem('systemSettings')
  if (savedSettings) {
    settings.value = JSON.parse(savedSettings)
  }
})

const handleSave = () => {
  localStorage.setItem('systemSettings', JSON.stringify(settings.value))
  ElMessage.success('设置保存成功')
}

const handleReset = () => {
  settings.value = {
    siteName: '后台管理系统',
    siteDescription: '这是一个功能完善的后台管理系统',
    emailNotification: true,
    autoSave: false,
    language: 'zh-CN',
    themeColor: '#409eff'
  }
  localStorage.removeItem('systemSettings')
  ElMessage.success('设置已重置')
}
</script>

<style scoped>
.settings-container {
  padding: 20px;
}

.settings-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.settings-header h2 {
  margin: 0;
  color: #303133;
}

.settings-card {
  max-width: 600px;
}

.card-header h3 {
  margin: 0;
  color: #303133;
}

.settings-form {
  margin-bottom: 20px;
}

.action-buttons {
  display: flex;
  justify-content: center;
  gap: 10px;
}
</style>