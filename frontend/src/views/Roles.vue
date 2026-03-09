<template>
  <div class="roles-container">
    <div class="roles-header">
      <h2>角色管理</h2>
      <el-breadcrumb separator="/">
        <el-breadcrumb-item :to="{ path: '/dashboard' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/roles' }">用户管理</el-breadcrumb-item>
        <el-breadcrumb-item>角色管理</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    
    <el-card class="roles-card">
      <template #header>
        <div class="card-header">
          <h3>角色列表</h3>
          <el-button type="primary" @click="handleAddRole">添加角色</el-button>
        </div>
      </template>
      
      <el-table :data="roles" style="width: 100%" v-loading="loading">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="角色名称" />
        <el-table-column prop="description" label="描述" />
        <el-table-column prop="createdAt" label="创建时间" width="180" />
        <el-table-column label="操作" width="150">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="handleEditRole(row)">编辑</el-button>
            <el-button type="danger" size="small" @click="handleDeleteRole(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const roles = ref([])
const loading = ref(false)

const loadRoles = async () => {
  loading.value = true
  try {
    // 模拟获取角色数据
    await new Promise(resolve => setTimeout(resolve, 500))
    roles.value = [
      { id: 1, name: '管理员', description: '拥有系统所有权限', createdAt: '2026-02-27 10:00:00' },
      { id: 2, name: '普通用户', description: '拥有基本操作权限', createdAt: '2026-02-27 10:00:00' }
    ]
  } catch (error) {
    ElMessage.error('获取角色列表失败')
  } finally {
    loading.value = false
  }
}

const handleAddRole = () => {
  ElMessage.info('添加角色功能开发中')
}

const handleEditRole = (row) => {
  ElMessage.info(`编辑角色: ${row.name}`)
}

const handleDeleteRole = async (row) => {
  try {
    await ElMessageBox.confirm('确定要删除该角色吗？', '警告', {
      type: 'warning'
    })
    ElMessage.success('角色删除成功')
    loadRoles()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除角色失败')
    }
  }
}

onMounted(() => {
  loadRoles()
})
</script>

<style scoped>
.roles-container {
  padding: 20px;
}

.roles-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.roles-header h2 {
  margin: 0;
  color: #303133;
}

.roles-card {
  max-width: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header h3 {
  margin: 0;
  color: #303133;
}
</style>