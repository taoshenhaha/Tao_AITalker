<template>
  <div class="profile-container">
    <div class="profile-header">
      <h2>个人中心</h2>
      <el-breadcrumb separator="/">
        <el-breadcrumb-item :to="{ path: '/dashboard' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>个人中心</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    
    <el-card class="profile-card">
      <template #header>
        <div class="card-header">
          <h3>个人信息</h3>
        </div>
      </template>
      
      <div class="profile-content">
        <div class="avatar-section">
          <el-avatar :size="80" :src="avatarUrl">
            <span>{{ user?.username?.charAt(0) }}</span>
          </el-avatar>
        </div>
        
        <el-form :model="userForm" label-width="100px" class="profile-form">
          <el-form-item label="用户名">
            <el-input v-model="userForm.username" disabled />
          </el-form-item>
          <el-form-item label="邮箱">
            <el-input v-model="userForm.email" disabled />
          </el-form-item>
          <el-form-item label="注册时间">
            <el-input v-model="createdAt" disabled />
          </el-form-item>
          <el-form-item label="最后登录">
            <el-input v-model="lastLogin" disabled />
          </el-form-item>
        </el-form>
        
        <div class="action-buttons">
          <el-button type="primary" @click="handleEdit">编辑资料</el-button>
          <el-button @click="handleCancel">取消</el-button>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
const user = ref(null)
const userForm = ref({})
const isEditing = ref(false)

const avatarUrl = ref('')
const createdAt = ref('')
const lastLogin = ref('')

onMounted(async () => {
  try {
    const response = await authStore.getMe()
    user.value = response.user
    userForm.value = { ...response.user }
    
    createdAt.value = new Date(response.user.created_at).toLocaleString()
    lastLogin.value = new Date().toLocaleString()
  } catch (error) {
    console.error('获取用户信息失败:', error)
  }
})

const handleEdit = () => {
  isEditing.value = true
}

const handleCancel = () => {
  isEditing.value = false
  userForm.value = { ...user.value }
}
</script>

<style scoped>
.profile-container {
  padding: 20px;
}

.profile-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.profile-header h2 {
  margin: 0;
  color: #303133;
}

.profile-card {
  max-width: 600px;
}

.card-header h3 {
  margin: 0;
  color: #303133;
}

.profile-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.avatar-section {
  margin-bottom: 30px;
}

.profile-form {
  width: 100%;
  max-width: 400px;
}

.action-buttons {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  gap: 10px;
}
</style>