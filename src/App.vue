<template>
  <div id="app">
    <!-- 全局通知组件 -->
    <transition name="fade">
      <div v-if="notification.show" class="global-notification" :class="notification.type">
        {{ notification.message }}
      </div>
    </transition>
    
    <!-- 路由出口 -->
    <router-view></router-view>
  </div>
</template>

<script setup>
import { ref, onMounted, provide } from 'vue'

// 全局通知状态
const notification = ref({
  show: false,
  message: '',
  type: 'info' // info, success, error, warning
})

// 显示通知的方法
const showNotification = (message, type = 'info', duration = 3000) => {
  notification.value = {
    show: true,
    message,
    type
  }
  
  setTimeout(() => {
    notification.value.show = false
  }, duration)
}

// 提供全局方法给所有子组件
provide('showNotification', showNotification)

// 全局加载用户信息的方法
const loadUserInfo = () => {
  const userData = localStorage.getItem('smartWallet_user')
  if (userData) {
    return JSON.parse(userData)
  }
  return null
}

provide('loadUserInfo', loadUserInfo)

// 检查登录状态的方法
const checkAuth = () => {
  const token = localStorage.getItem('smartWallet_token')
  const user = localStorage.getItem('smartWallet_user')
  return !!(token && user)
}

provide('checkAuth', checkAuth)

// 全局登出方法
const logout = () => {
  localStorage.removeItem('smartWallet_token')
  localStorage.removeItem('smartWallet_user')
  localStorage.removeItem('smartWallet_rememberedUser')
  window.location.href = '/'
}

provide('logout', logout)

onMounted(() => {
  // 监听storage变化（用于多标签页同步登出）
  window.addEventListener('storage', (e) => {
    if (e.key === 'smartWallet_token' && !e.newValue) {
      showNotification('登录状态已过期，请重新登录', 'warning')
      setTimeout(() => {
        window.location.href = '/'
      }, 1000)
    }
  })
})
</script>

<style>
/* 全局样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  width: 100%;
  height: 100%;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-size: 16px;
  line-height: 1.5;
  color: #333;
  background-color: #f5f7fa;
}

#app {
  width: 100%;
  min-height: 100vh;
  position: relative;
}

/* 全局滚动条样式 */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

/* 全局链接样式 */
a {
  color: #667eea;
  text-decoration: none;
  transition: color 0.3s ease;
}

a:hover {
  color: #764ba2;
}

/* 全局按钮样式 */
button {
  font-family: inherit;
  cursor: pointer;
  outline: none;
  border: none;
  background: none;
}

/* 全局输入框样式 */
input, textarea, select {
  font-family: inherit;
  font-size: inherit;
  outline: none;
}

/* 全局动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 全局通知 */
.global-notification {
  position: fixed;
  top: 20px;
  right: 20px;
  padding: 12px 24px;
  border-radius: 8px;
  color: white;
  font-weight: 500;
  z-index: 9999;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  max-width: 400px;
  animation: slideIn 0.3s ease;
}

.global-notification.info {
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.global-notification.success {
  background: linear-gradient(135deg, #4ade80, #22c55e);
}

.global-notification.error {
  background: linear-gradient(135deg, #f87171, #ef4444);
}

.global-notification.warning {
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  html {
    font-size: 14px;
  }
  
  .global-notification {
    left: 20px;
    right: 20px;
    max-width: none;
  }
}

/* 打印样式 */
@media print {
  .global-notification {
    display: none;
  }
}
</style>