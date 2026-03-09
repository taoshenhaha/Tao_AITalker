<template>
  <el-aside :width="isCollapse ? '64px' : '200px'" class="sidebar">
    <div class="sidebar-header" @click="toggleCollapse">
      <el-icon :size="24" class="collapse-icon">
        <Fold v-if="!isCollapse" />
        <Expand v-else />
      </el-icon>
    </div>
    <el-menu
      :collapse="isCollapse"
      :default-active="activeIndex"
      background-color="#304156"
      text-color="#bfcbd9"
      active-text-color="#409eff"
      @select="handleSelect"
      router
    >
      <el-menu-item index="/dashboard">
        <el-icon><HomeFilled /></el-icon>
        <span>仪表盘</span>
      </el-menu-item>
      
      <el-sub-menu index="user-management">
        <template #title>
          <el-icon><User /></el-icon>
          <span>用户管理</span>
        </template>
        <el-menu-item index="/users/list">用户列表</el-menu-item>
        <el-menu-item index="/roles">角色管理</el-menu-item>
      </el-sub-menu>
      
      <el-menu-item v-if="isAdmin" index="/system">
        <el-icon><Setting /></el-icon>
        <span>系统管理</span>
      </el-menu-item>
    </el-menu>
  </el-aside>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { User, Setting, Fold, Expand, HomeFilled } from '@element-plus/icons-vue'

const route = useRoute()
const authStore = useAuthStore()

const isCollapse = ref(false)
const user = computed(() => authStore.user)
const isAdmin = computed(() => user.value?.role === 'admin')

const activeIndex = computed(() => route.path)

const toggleCollapse = () => {
  isCollapse.value = !isCollapse.value
}

const handleSelect = (key) => {
  // 菜单选择后不折叠侧边栏
}
</script>

<style scoped>
.sidebar {
  height: 100vh;
  background-color: #304156;
  transition: width 0.28s;
  overflow-x: hidden;
}

.sidebar-header {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 60px;
  cursor: pointer;
  color: #bfcbd9;
  transition: color 0.28s;
}

.sidebar-header:hover {
  color: #409eff;
}

.collapse-icon {
  transition: transform 0.28s;
}
</style>