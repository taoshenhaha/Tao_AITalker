import { defineStore } from 'pinia'
import axios from '../api/axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    user: null,
    isLoading: false,
    error: null
  }),
  
  getters: {
    isLoggedIn: (state) => !!state.token,
    isAdmin: (state) => state.user?.role === 'admin',
    hasPermission: (state) => (permission) => {
      if (!state.user) return false
      if (state.user.role === 'admin') return true
      return state.user.permissions?.includes(permission) || false
    }
  },
  
  actions: {
    // 初始化用户信息
    async initUser() {
      if (this.token) {
        try {
          const response = await axios.get('/auth/me')
          this.user = response.data.user
          localStorage.setItem('user', JSON.stringify(this.user))
          return response.data
        } catch (error) {
          console.error('初始化用户信息失败:', error)
          this.logout()
          throw error
        }
      }
    },
    
    // 登录
    async login(email, password) {
      try {
        this.isLoading = true
        this.error = null
        
        const response = await axios.post('/auth/login', { email, password })
        
        this.token = response.data.token
        this.user = response.data.user
        
        // 存储到localStorage
        localStorage.setItem('token', this.token)
        localStorage.setItem('user', JSON.stringify(this.user))
        
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || '登录失败'
        throw error
      } finally {
        this.isLoading = false
      }
    },
    
    // 注册
    async register(username, email, password, confirmPassword) {
      try {
        this.isLoading = true
        this.error = null
        
        const response = await axios.post('/auth/register', { username, email, password, confirmPassword })
        
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || '注册失败'
        throw error
      } finally {
        this.isLoading = false
      }
    },
    
    // 退出
    async logout() {
      try {
        await axios.post('/auth/logout')
      } catch (error) {
        console.error('退出失败:', error)
      } finally {
        // 清除状态
        this.token = null
        this.user = null
        
        // 清除localStorage
        localStorage.removeItem('token')
        localStorage.removeItem('user')
      }
    },
    
    // 获取当前用户信息
    async getMe() {
      try {
        const response = await axios.get('/auth/me')
        this.user = response.data.user
        localStorage.setItem('user', JSON.stringify(this.user))
        return response.data
      } catch (error) {
        console.error('获取用户信息失败:', error)
        // 如果获取失败，清除token并跳转到登录页
        this.logout()
        throw error
      }
    }
  }
})