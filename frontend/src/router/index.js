import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/Register.vue')
  },
  {
    path: '/',
    component: () => import('../components/Layout.vue'),
    meta: {
      requiresAuth: true
    },
    children: [
      {
        path: '',
        redirect: '/dashboard'
      },
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('../views/Dashboard.vue')
      },
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('../views/Profile.vue')
      },
      {
        path: 'settings',
        name: 'Settings',
        component: () => import('../views/Settings.vue')
      },
      {
        path: 'users',
        redirect: '/users/list',
        meta: {
          requiresAuth: true,
          requiresPermission: 'user-management'
        },
        children: [
          {
            path: 'list',
            name: 'UserList',
            component: () => import('../views/UserList.vue')
          }
        ]
      },
      {
        path: 'roles',
        name: 'Roles',
        component: () => import('../views/Roles.vue'),
        meta: {
          requiresAuth: true,
          requiresPermission: 'role-management'
        }
      },
      {
        path: 'system',
        name: 'System',
        component: () => import('../views/System.vue'),
        meta: {
          requiresAuth: true,
          requiresPermission: 'system-management'
        }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  if (to.path === '/login' || to.path === '/register') {
    if (authStore.isLoggedIn) {
      next('/dashboard')
      return
    }
    next()
    return
  }
  
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  
  if (requiresAuth && !authStore.isLoggedIn) {
    next('/login')
    return
  }
  
  // 检查权限
  const requiresPermission = to.meta.requiresPermission
  if (requiresPermission && !authStore.hasPermission(requiresPermission)) {
    next('/dashboard')
    return
  }
  
  next()
})

export default router