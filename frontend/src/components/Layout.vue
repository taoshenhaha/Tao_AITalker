<template>
  <div class="app-container">
    <el-container class="layout-container">
      <Sidebar />
      <el-container class="main-container">
        <Navbar />
        <el-main class="main-content">
          <div class="content-wrapper">
            <router-view v-slot="{ Component }">
              <transition name="fade" mode="out-in">
                <component :is="Component" />
              </transition>
            </router-view>
          </div>
        </el-main>
      </el-container>
    </el-container>
    <div v-if="isMobileMenuVisible" class="mobile-overlay" @click="toggleMobileMenu"></div>
    <div v-if="isMobileMenuVisible" class="mobile-menu">
      <el-menu
        :default-active="activeIndex"
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409eff"
        @select="handleMobileSelect"
        router
      >
        <el-menu-item index="/dashboard">仪表盘</el-menu-item>
        <el-sub-menu index="user-management">
          <template #title>
            <el-icon><User /></el-icon>
            <span>用户管理</span>
          </template>
          <el-menu-item index="/users/list">用户列表</el-menu-item>
          <el-menu-item index="/roles">角色管理</el-menu-item>
        </el-sub-menu>
        <el-menu-item v-if="isAdmin" index="/system">系统管理</el-menu-item>
        <el-menu-item index="/profile">个人中心</el-menu-item>
        <el-menu-item index="/settings">设置</el-menu-item>
        <el-menu-item @click="handleLogout" divided>退出登录</el-menu-item>
      </el-menu>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { User } from '@element-plus/icons-vue'
import Sidebar from '../components/Sidebar.vue'
import Navbar from '../components/Navbar.vue'
import { ElMessage } from 'element-plus'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const isMobile = ref(false)
const isMobileMenuVisible = ref(false)

const user = computed(() => authStore.user)
const isAdmin = computed(() => user.value?.role === 'admin')
const activeIndex = computed(() => route.path)

const checkMobile = () => {
  isMobile.value = window.innerWidth < 768
}

const toggleMobileMenu = () => {
  isMobileMenuVisible.value = !isMobileMenuVisible.value
}

const handleMobileSelect = (key) => {
  if (key === 'logout') {
    handleLogout()
  } else {
    router.push(key)
    isMobileMenuVisible.value = false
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

onMounted(() => {
  checkMobile()
  window.addEventListener('resize', checkMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkMobile)
})
</script>

<style scoped>
.app-container {
  width: 100vw;
  min-height: 100vh;
  background-color: #f5f7fa;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

.layout-container {
  width: 1200px;
  max-width: 90vw;
  min-height: 100vh;
  background-color: #f5f7fa;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: row;
  border-radius: 8px;
  overflow: hidden;
  margin: 20px 0;
}

.main-container {
  flex: 1;
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.05);
  border-radius: 0 8px 8px 0;
  overflow: hidden;
  background: white;
  display: flex;
  flex-direction: column;
}

.main-content {
  padding: 0;
  background-color: #f5f7fa;
  overflow-y: auto;
}

.content-wrapper {
  padding: 24px;
  min-height: calc(100vh - 80px);
}

@media (max-width: 768px) {
  .app-container {
    padding: 0;
  }
  
  .layout-container {
    width: 100vw;
    max-width: 100vw;
    margin: 0;
    border-radius: 0;
  }
  
  .content-wrapper {
    min-height: calc(100vh - 60px);
  }
}

.mobile-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.mobile-menu {
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  width: 240px;
  background-color: #304156;
  z-index: 1001;
  box-shadow: 2px 0 12px rgba(0, 0, 0, 0.15);
  animation: slideIn 0.3s ease;
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideIn {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}
</style>