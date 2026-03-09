<template>
  <el-header class="navbar">
    <div class="navbar-left">
      <div class="menu-toggle" @click="toggleMobileMenu" v-if="isMobile">
        <el-icon :size="24"><Menu /></el-icon>
      </div>
      <div class="logo" @click="goHome">
        <el-icon :size="28" color="#409eff"><House /></el-icon>
        <span class="logo-text">后台管理系统</span>
      </div>
    </div>
    
    <div class="navbar-center">
      <div class="page-title">{{ currentPageTitle }}</div>
      <div class="page-breadcrumb">
        <el-breadcrumb separator="/">
          <el-breadcrumb-item><el-icon><HomeFilled /></el-icon> 首页</el-breadcrumb-item>
          <el-breadcrumb-item>{{ currentPageTitle }}</el-breadcrumb-item>
        </el-breadcrumb>
      </div>
    </div>
    
    <div class="navbar-right">
      <el-menu
        :default-active="activeIndex"
        mode="horizontal"
        @select="handleSelect"
        router
        class="navbar-menu"
      >
        <el-menu-item index="/dashboard" class="menu-item">
          <el-icon><House /></el-icon>
          <span>仪表盘</span>
        </el-menu-item>
        <el-menu-item index="/profile" class="menu-item">
          <el-icon><User /></el-icon>
          <span>个人中心</span>
        </el-menu-item>
        <el-menu-item index="/settings" class="menu-item">
          <el-icon><Setting /></el-icon>
          <span>设置</span>
        </el-menu-item>
      </el-menu>
      <div class="user-info">
        <el-dropdown @command="handleCommand" trigger="click">
          <div class="user-dropdown">
            <el-avatar :size="32" class="user-avatar">
              {{ user?.username?.[0]?.toUpperCase() || 'U' }}
            </el-avatar>
            <span class="user-name">{{ user?.username }}</span>
            <el-icon class="dropdown-icon"><ArrowDown /></el-icon>
          </div>
          <template #dropdown>
            <el-dropdown-menu class="user-dropdown-menu">
              <el-dropdown-item command="profile">
                <el-icon><User /></el-icon>
                <span>个人中心</span>
              </el-dropdown-item>
              <el-dropdown-item command="settings">
                <el-icon><Setting /></el-icon>
                <span>设置</span>
              </el-dropdown-item>
              <el-dropdown-item command="logout" divided>
                <el-icon><ArrowRight /></el-icon>
                <span>退出登录</span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
  </el-header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { ArrowDown, Menu, House, User, Setting, ArrowRight, HomeFilled } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const user = computed(() => authStore.user)
const activeIndex = computed(() => route.path)
const isMobile = ref(false)

// 根据当前路由计算页面标题
const currentPageTitle = computed(() => {
  const path = route.path
  switch (path) {
    case '/dashboard':
      return '仪表盘'
    case '/profile':
      return '个人中心'
    case '/settings':
      return '设置'
    case '/users/list':
      return '用户列表'
    case '/roles':
      return '角色管理'
    case '/system':
      return '系统管理'
    default:
      return '仪表盘'
  }
})

const toggleMobileMenu = () => {
  const layout = document.querySelector('.layout-container')
  if (layout) {
    layout.classList.toggle('mobile-menu-open')
  }
}

const goHome = () => {
  router.push('/dashboard')
}

const handleSelect = (key) => {
  router.push(key)
}

const handleCommand = (command) => {
  if (command === 'logout') {
    handleLogout()
  } else {
    router.push(`/${command}`)
  }
}

const handleLogout = async () => {
  try {
    await authStore.logout()
    ElMessage.success('退出成功')
    router.push('/login')
  } catch (error) {
    ElMessage.error('退出失败')
  }
}

const checkMobile = () => {
  isMobile.value = window.innerWidth < 768
}

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})
</script>

<style scoped>
.navbar {
  height: 80px;
  background-color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: all 0.3s ease;
  z-index: 100;
}

.navbar-left {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-shrink: 0;
}

.navbar-center {
  flex: 1;
  margin: 0 40px;
  min-width: 0;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #1f2329;
  margin-bottom: 4px;
}

.page-breadcrumb {
  font-size: 14px;
  color: #909399;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 24px;
  flex-shrink: 0;
}

.menu-toggle:hover {
  color: #409eff;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 8px 0;
}

.logo:hover {
  transform: translateY(-1px);
}

.logo-text {
  font-size: 18px;
  font-weight: 600;
  color: #1f2329;
  white-space: nowrap;
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 24px;
}

.navbar-menu {
  border-bottom: none;
  background: transparent;
}

.menu-item {
  margin: 0 8px;
  transition: all 0.3s ease;
}

.menu-item:hover {
  background-color: rgba(64, 158, 255, 0.1);
}

.user-info {
  position: relative;
}

.user-dropdown {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 12px;
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: #f5f7fa;
  border: 1px solid #e4e7ed;
}

.user-dropdown:hover {
  background-color: #ecf5ff;
  border-color: #c6e2ff;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(64, 158, 255, 0.2);
}

.user-avatar {
  background: linear-gradient(135deg, #409eff, #69c0ff);
  color: white;
  font-weight: 600;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: #303133;
  white-space: nowrap;
}

.dropdown-icon {
  font-size: 12px;
  color: #909399;
  transition: transform 0.3s ease;
}

.user-dropdown-menu {
  min-width: 180px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  overflow: hidden;
}

.user-dropdown-menu .el-dropdown-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  transition: all 0.3s ease;
}

.user-dropdown-menu .el-dropdown-item:hover {
  background-color: #ecf5ff;
  color: #409eff;
}

@media (max-width: 768px) {
  .navbar {
    padding: 0 16px;
    height: 60px;
  }
  
  .navbar-center {
    display: none;
  }
  
  .navbar-menu {
    display: none;
  }
  
  .logo-text {
    font-size: 16px;
  }
}
</style>