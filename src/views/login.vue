<template>
  <div id="login-page">
    <!-- 动态背景装饰 -->
    <div class="background-animation">
      <div class="floating-shape shape-1"></div>
      <div class="floating-shape shape-2"></div>
      <div class="floating-shape shape-3"></div>
      <div class="floating-shape shape-4"></div>
      <div class="particles-container"></div>
    </div>

    <!-- 主内容区 -->
    <div class="login-container">
      <!-- 左侧品牌展示区 -->
      <div class="brand-section">
        <div class="brand-content">
          <div class="brand-logo">
            <div class="logo-icon">💎</div>
            <h1 class="logo-text">SmartWallet</h1>
          </div>
          
          <div class="brand-slogan">
            <h2>智能理财，简单生活</h2>
            <p class="slogan-description">
              专业的个人财务管理工具，<br>
              助您轻松掌握每一笔收支
            </p>
          </div>

          <div class="features-list">
            <div class="feature-item">
              <div class="feature-icon">📊</div>
              <div class="feature-text">
                <h4>智能分析</h4>
                <p>深度分析您的消费习惯</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon">🔒</div>
              <div class="feature-text">
                <h4>安全加密</h4>
                <p>银行级数据保护</p>
              </div>
            </div>
            <div class="feature-item">
              <div class="feature-icon">📱</div>
              <div class="feature-text">
                <h4>多端同步</h4>
                <p>随时随地管理财务</p>
              </div>
            </div>
          </div>

          <div class="testimonials">
            <div class="testimonial-card">
              <p class="testimonial-text">"这是我用过最好的记账应用！"</p>
              <div class="testimonial-author">
                <span class="author-name">王先生</span>
                <span class="author-role">资深用户</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧登录表单区 -->
      <div class="form-section">
        <div class="form-wrapper">
          <!-- 表单头部 -->
          <div class="form-header">
            <h3 class="form-title">欢迎回来</h3>
            <p class="form-subtitle">登录您的账户继续使用</p>
          </div>

          <!-- 社交登录 -->
          <div class="social-login">
            <p class="social-label">快速登录</p>
            <div class="social-buttons">
              <button class="social-btn google" @click="socialLogin('google')">
                <svg class="social-icon" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span>Google</span>
              </button>
              <button class="social-btn apple" @click="socialLogin('apple')">
                <svg class="social-icon" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.31-2.33 1.05-3.11z"/>
                </svg>
                <span>Apple</span>
              </button>
            </div>
          </div>

          <!-- 分割线 -->
          <div class="divider">
            <span class="divider-line"></span>
            <span class="divider-text">或使用邮箱登录</span>
            <span class="divider-line"></span>
          </div>

          <!-- 登录表单 -->
          <form @submit.prevent="handleLogin" class="login-form">
            <!-- 邮箱输入 -->
            <div class="form-group">
              <label for="email" class="input-label">
                <svg class="input-icon" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                邮箱地址
              </label>
              <div class="input-wrapper">
                <input
                  type="email"
                  id="email"
                  v-model="formData.email"
                  placeholder="请输入您的邮箱"
                  required
                  class="form-input"
                  @focus="setInputFocus('email')"
                  @blur="removeInputFocus('email')"
                >
                <div class="input-focus-line"></div>
              </div>
              <div class="input-hint" v-if="showEmailHint">
                请输入有效的邮箱地址
              </div>
            </div>

            <!-- 密码输入 -->
            <div class="form-group">
              <label for="password" class="input-label">
                <svg class="input-icon" viewBox="0 0 24 24">
                  <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                </svg>
                密码
              </label>
              <div class="input-wrapper">
                <input
                  :type="showPassword ? 'text' : 'password'"
                  id="password"
                  v-model="formData.password"
                  placeholder="请输入密码"
                  required
                  class="form-input"
                  @focus="setInputFocus('password')"
                  @blur="removeInputFocus('password')"
                >
                <button
                  type="button"
                  class="password-toggle"
                  @click="showPassword = !showPassword"
                  :title="showPassword ? '隐藏密码' : '显示密码'"
                >
                  <svg class="eye-icon" viewBox="0 0 24 24">
                    <path v-if="showPassword" d="M12 6.5c3.79 0 7.17 2.13 8.82 5.5-1.65 3.37-5.02 5.5-8.82 5.5S4.83 15.37 3.18 12C4.83 8.63 8.21 6.5 12 6.5m0-2C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zm0 5a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 1 0-5m0-2c-2.48 0-4.5 2.02-4.5 4.5s2.02 4.5 4.5 4.5 4.5-2.02 4.5-4.5-2.02-4.5-4.5-4.5z"/>
                    <path v-else d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/>
                  </svg>
                </button>
                <div class="input-focus-line"></div>
              </div>
              <div class="input-hint" v-if="showPasswordHint">
                至少8位字符，包含字母和数字
              </div>
            </div>

            <!-- 表单选项 -->
            <div class="form-options">
              <label class="checkbox-container">
                <input
                  type="checkbox"
                  v-model="formData.rememberMe"
                  class="checkbox-input"
                >
                <span class="checkbox-custom"></span>
                <span class="checkbox-text">记住我</span>
              </label>
              <a href="#" class="forgot-password" @click.prevent="handleForgotPassword">
                忘记密码？
              </a>
            </div>

            <!-- 登录按钮 -->
            <button type="submit" class="submit-btn" :disabled="isLoggingIn">
              <span class="btn-content">
                <span v-if="!isLoggingIn" class="btn-text">登录</span>
                <span v-else class="btn-text">登录中...</span>
                <svg class="btn-arrow" viewBox="0 0 24 24">
                  <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                </svg>
              </span>
              <div v-if="isLoggingIn" class="btn-loading">
                <div class="loading-spinner"></div>
              </div>
            </button>

            <!-- 错误提示 -->
            <div v-if="errorMessage" class="error-message">
              <svg class="error-icon" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
              </svg>
              {{ errorMessage }}
            </div>
          </form>

          <!-- 注册引导 -->
          <div class="register-guide">
            <p class="guide-text">还没有账户？</p>
            <router-link to="/register" class="register-link">
              立即注册
              <svg class="link-arrow" viewBox="0 0 24 24">
                <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
              </svg>
            </router-link>
          </div>

          <!-- 底部链接 -->
          <div class="footer-links">
            <a href="#" class="footer-link" @click.prevent="showTerms">用户协议</a>
            <span class="link-divider">•</span>
            <a href="#" class="footer-link" @click.prevent="showPrivacy">隐私政策</a>
            <span class="link-divider">•</span>
            <a href="#" class="footer-link" @click.prevent="showHelp">帮助中心</a>
          </div>
        </div>
      </div>
    </div>

    <!-- 版本信息 -->
    <div class="version-info">
      <span>© 2024 SmartWallet v2.0</span>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 表单数据
const formData = reactive({
  email: '',
  password: '',
  rememberMe: false
})

// UI状态
const showPassword = ref(false)
const showEmailHint = ref(false)
const showPasswordHint = ref(false)
const isLoggingIn = ref(false)
const errorMessage = ref('')
const focusedInput = ref('')
const viewportHeight = ref(window.innerHeight)
const viewportWidth = ref(window.innerWidth)

// 监听窗口大小变化
const handleResize = () => {
  viewportHeight.value = window.innerHeight
  viewportWidth.value = window.innerWidth
}

// 设置输入框焦点状态
const setInputFocus = (inputName) => {
  focusedInput.value = inputName
  if (inputName === 'email') showEmailHint.value = true
  if (inputName === 'password') showPasswordHint.value = true
}

const removeInputFocus = (inputName) => {
  if (inputName === focusedInput.value) {
    showEmailHint.value = false
    showPasswordHint.value = false
  }
}

// 根据屏幕大小调整样式
const adjustForViewport = () => {
  const html = document.documentElement
  const isMobile = viewportWidth.value <= 768
  const isTablet = viewportWidth.value <= 1024 && viewportWidth.value > 768
  
  if (isMobile) {
    html.style.fontSize = '14px'
  } else if (isTablet) {
    html.style.fontSize = '15px'
  } else {
    html.style.fontSize = '16px'
  }
}

// 加载记住的用户名
const loadRememberedUser = () => {
  const rememberedUser = localStorage.getItem('smartWallet_rememberedUser')
  if (rememberedUser) {
    formData.email = rememberedUser
    formData.rememberMe = true
  }
}

// 初始化
onMounted(() => {
  loadRememberedUser()
  createParticles()
  adjustForViewport()
  
  // 添加事件监听
  window.addEventListener('resize', handleResize)
  window.addEventListener('orientationchange', handleResize)
  document.addEventListener('keydown', handleKeyDown)
})

// 监听窗口大小变化
watch([viewportWidth, viewportHeight], () => {
  adjustForViewport()
})

// 键盘快捷键
const handleKeyDown = (event) => {
  if (event.ctrlKey && event.key === 'Enter') {
    handleLogin()
  }
}

// 创建粒子动画
const createParticles = () => {
  const container = document.querySelector('.particles-container')
  if (!container) return

  const particleCount = viewportWidth.value < 768 ? 15 : 25
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div')
    particle.className = 'particle'
    particle.style.left = `${Math.random() * 100}%`
    particle.style.top = `${Math.random() * 100}%`
    particle.style.width = `${Math.random() * 3 + 1}px`
    particle.style.height = particle.style.width
    particle.style.animationDelay = `${Math.random() * 20}s`
    particle.style.animationDuration = `${Math.random() * 10 + 15}s`
    container.appendChild(particle)
  }
}

// 表单验证
const validateForm = () => {
  if (!formData.email.trim()) {
    return { valid: false, message: '请输入邮箱地址' }
  }
  if (!formData.email.includes('@')) {
    return { valid: false, message: '请输入有效的邮箱地址' }
  }
  if (!formData.password) {
    return { valid: false, message: '请输入密码' }
  }
  if (formData.password.length < 6) {
    return { valid: false, message: '密码至少6位' }
  }
  return { valid: true, message: '' }
}

// 模拟登录API
const mockLoginAPI = (email, password) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // 模拟验证
      const mockUsers = [
        { email: 'admin@smartwallet.com', password: '123456', name: '管理员' },
        { email: 'user@example.com', password: '123456', name: '测试用户' }
      ]
      
      const user = mockUsers.find(
        u => u.email === email && u.password === password
      )
      
      if (user) {
        resolve({
          success: true,
          data: {
            token: `jwt_token_${Date.now()}`,
            user: {
              email: user.email,
              name: user.name,
              avatar: `https://i.pravatar.cc/150?u=${user.email}`,
              balance: 12580.50,
              recordCount: 42
            }
          }
        })
      } else {
        reject({ success: false, message: '邮箱或密码错误' })
      }
    }, 1500)
  })
}

// 处理登录
const handleLogin = async () => {
  errorMessage.value = ''
  
  const validation = validateForm()
  if (!validation.valid) {
    errorMessage.value = validation.message
    return
  }

  try {
    isLoggingIn.value = true
    
    const response = await mockLoginAPI(formData.email, formData.password)
    
    if (response.success) {
      // 保存登录状态
      localStorage.setItem('smartWallet_token', response.data.token)
      localStorage.setItem('smartWallet_user', JSON.stringify(response.data.user))
      
      // 处理记住我
      if (formData.rememberMe) {
        localStorage.setItem('smartWallet_rememberedUser', formData.email)
      } else {
        localStorage.removeItem('smartWallet_rememberedUser')
      }
      
      // 成功动画
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // 跳转到首页
      router.push('/home')
    }
  } catch (error) {
    errorMessage.value = error.message || '登录失败，请重试'
  } finally {
    isLoggingIn.value = false
  }
}

// 社交登录
const socialLogin = (platform) => {
  alert(`${platform} 登录功能开发中...\n当前为演示版本，请使用邮箱登录`)
}

// 忘记密码
const handleForgotPassword = () => {
  const email = prompt('请输入您的注册邮箱：')
  if (email && email.includes('@')) {
    alert(`重置密码链接已发送至 ${email}`)
  }
}

// 显示协议
const showTerms = () => {
  alert('用户服务协议内容...')
}

const showPrivacy = () => {
  alert('隐私政策内容...')
}

const showHelp = () => {
  alert('帮助中心：support@smartwallet.com')
}

// 清理
onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  window.removeEventListener('orientationchange', handleResize)
  document.removeEventListener('keydown', handleKeyDown)
})
</script>

<style scoped>
/* 全局样式 */
#login-page {
  min-height: 100vh;
  min-height: 100dvh; /* 支持现代浏览器动态视口高度 */
  background: linear-gradient(135deg, 
    #667eea 0%, 
    #764ba2 25%, 
    #6a11cb 50%, 
    #2575fc 75%, 
    #00f2fe 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* 动态背景动画 */
.background-animation {
  position: fixed;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

.floating-shape {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.shape-1 {
  width: clamp(100px, 15vw, 200px);
  height: clamp(100px, 15vw, 200px);
  top: 10%;
  left: 5%;
  animation: float 20s ease-in-out infinite;
}

.shape-2 {
  width: clamp(75px, 12vw, 150px);
  height: clamp(75px, 12vw, 150px);
  bottom: 15%;
  right: 8%;
  animation: float 25s ease-in-out infinite reverse;
  background: rgba(255, 255, 255, 0.15);
}

.shape-3 {
  width: clamp(50px, 8vw, 100px);
  height: clamp(50px, 8vw, 100px);
  top: 40%;
  right: 15%;
  animation: float 30s ease-in-out infinite;
  background: rgba(255, 255, 255, 0.12);
}

.shape-4 {
  width: clamp(40px, 6vw, 80px);
  height: clamp(40px, 6vw, 80px);
  bottom: 30%;
  left: 20%;
  animation: float 22s ease-in-out infinite reverse;
  background: rgba(255, 255, 255, 0.08);
}

.particles-container {
  position: absolute;
  width: 100%;
  height: 100%;
}

.particle {
  position: absolute;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  animation: float 15s ease-in-out infinite;
}

/* 主容器 */
.login-container {
  display: flex;
  width: 100%;
  max-width: 1200px;
  min-height: min(700px, 90vh);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: clamp(16px, 3vw, 32px);
  box-shadow: 
    0 20px 60px rgba(0, 0, 0, 0.15),
    inset 0 0 0 1px rgba(255, 255, 255, 0.3);
  overflow: hidden;
  position: relative;
  z-index: 1;
  margin: auto;
}

/* 左侧品牌展示区 */
.brand-section {
  flex: 1;
  background: linear-gradient(135deg, 
    rgba(102, 126, 234, 0.9) 0%, 
    rgba(118, 75, 162, 0.9) 100%);
  padding: clamp(30px, 4vw, 60px) clamp(20px, 3vw, 40px);
  color: white;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
}

.brand-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  opacity: 0.5;
}

.brand-content {
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: clamp(12px, 2vw, 16px);
  margin-bottom: clamp(30px, 4vw, 60px);
}

.logo-icon {
  font-size: clamp(32px, 5vw, 48px);
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.2));
}

.logo-text {
  font-size: clamp(20px, 3vw, 32px);
  font-weight: 800;
  letter-spacing: -0.5px;
  background: linear-gradient(135deg, #ffffff 0%, rgba(255, 255, 255, 0.8) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

.brand-slogan {
  margin-bottom: clamp(30px, 4vw, 60px);
}

.brand-slogan h2 {
  font-size: clamp(20px, 3vw, 32px);
  font-weight: 700;
  margin-bottom: clamp(12px, 1.5vw, 16px);
  line-height: 1.2;
}

.slogan-description {
  font-size: clamp(14px, 1.5vw, 16px);
  opacity: 0.9;
  line-height: 1.6;
}

.features-list {
  margin-bottom: clamp(20px, 3vw, 40px);
}

.feature-item {
  display: flex;
  align-items: center;
  gap: clamp(12px, 2vw, 16px);
  margin-bottom: clamp(16px, 2vw, 24px);
  background: rgba(255, 255, 255, 0.1);
  padding: clamp(12px, 2vw, 20px);
  border-radius: clamp(12px, 2vw, 16px);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;
}

.feature-item:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateX(8px);
}

.feature-icon {
  font-size: clamp(18px, 2.5vw, 24px);
  min-width: clamp(36px, 4vw, 48px);
  height: clamp(36px, 4vw, 48px);
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.2);
  border-radius: clamp(8px, 1.5vw, 12px);
  flex-shrink: 0;
}

.feature-text h4 {
  font-size: clamp(16px, 2vw, 18px);
  font-weight: 600;
  margin-bottom: 4px;
}

.feature-text p {
  font-size: clamp(12px, 1.5vw, 14px);
  opacity: 0.8;
}

.testimonials {
  margin-top: auto;
}

.testimonial-card {
  background: rgba(255, 255, 255, 0.1);
  padding: clamp(16px, 2vw, 24px);
  border-radius: clamp(12px, 2vw, 20px);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.testimonial-text {
  font-size: clamp(14px, 1.5vw, 16px);
  line-height: 1.6;
  margin-bottom: clamp(12px, 1.5vw, 16px);
  font-style: italic;
}

.testimonial-author {
  display: flex;
  flex-direction: column;
}

.author-name {
  font-weight: 600;
  font-size: clamp(12px, 1.5vw, 14px);
}

.author-role {
  font-size: clamp(11px, 1.2vw, 12px);
  opacity: 0.7;
}

/* 右侧表单区 */
.form-section {
  flex: 1;
  padding: clamp(30px, 4vw, 60px) clamp(20px, 3vw, 40px);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
}

.form-wrapper {
  width: 100%;
  max-width: min(400px, 90vw);
}

.form-header {
  text-align: center;
  margin-bottom: clamp(20px, 3vw, 40px);
}

.form-title {
  font-size: clamp(24px, 3vw, 32px);
  font-weight: 700;
  color: #1f2937;
  margin-bottom: clamp(4px, 0.5vw, 8px);
}

.form-subtitle {
  color: #6b7280;
  font-size: clamp(14px, 1.5vw, 16px);
}

/* 社交登录 */
.social-login {
  margin-bottom: clamp(20px, 3vw, 32px);
}

.social-label {
  text-align: center;
  color: #6b7280;
  font-size: clamp(12px, 1.5vw, 14px);
  margin-bottom: clamp(12px, 1.5vw, 16px);
}

.social-buttons {
  display: flex;
  gap: clamp(8px, 1vw, 12px);
  flex-wrap: wrap;
}

.social-btn {
  flex: 1;
  min-width: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(8px, 1vw, 12px);
  padding: clamp(12px, 2vw, 14px);
  border: 1px solid #e5e7eb;
  border-radius: clamp(8px, 1.5vw, 12px);
  background: white;
  font-size: clamp(12px, 1.5vw, 14px);
  font-weight: 500;
  color: #374151;
  cursor: pointer;
  transition: all 0.3s ease;
  min-height: 48px;
}

.social-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  border-color: #d1d5db;
}

.social-btn.google:hover {
  background: #f8f9fa;
}

.social-btn.apple:hover {
  background: #f8f9fa;
}

.social-icon {
  width: clamp(18px, 2.5vw, 20px);
  height: clamp(18px, 2.5vw, 20px);
}

/* 分割线 */
.divider {
  display: flex;
  align-items: center;
  margin: clamp(20px, 3vw, 32px) 0;
}

.divider-line {
  flex: 1;
  height: 1px;
  background: #e5e7eb;
}

.divider-text {
  padding: 0 clamp(12px, 1.5vw, 16px);
  color: #9ca3af;
  font-size: clamp(12px, 1.5vw, 14px);
  font-weight: 500;
  white-space: nowrap;
}

/* 登录表单 */
.login-form {
  margin-bottom: clamp(20px, 3vw, 32px);
}

.form-group {
  margin-bottom: clamp(16px, 2vw, 24px);
}

.input-label {
  display: flex;
  align-items: center;
  gap: clamp(6px, 1vw, 8px);
  font-size: clamp(12px, 1.5vw, 14px);
  color: #374151;
  margin-bottom: clamp(6px, 1vw, 8px);
  font-weight: 500;
}

.input-icon {
  width: clamp(18px, 2.5vw, 20px);
  height: clamp(18px, 2.5vw, 20px);
  fill: #6b7280;
}

.input-wrapper {
  position: relative;
}

.form-input {
  width: 100%;
  padding: clamp(12px, 2vw, 16px);
  border: 2px solid #e5e7eb;
  border-radius: clamp(8px, 1.5vw, 12px);
  font-size: clamp(14px, 1.5vw, 16px);
  transition: all 0.3s ease;
  background: white;
  outline: none;
  min-height: 50px;
  box-sizing: border-box;
}

.form-input:focus {
  border-color: #667eea;
  background: #fafbff;
}

.input-focus-line {
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.form-input:focus ~ .input-focus-line {
  transform: scaleX(1);
}

.input-hint {
  font-size: clamp(11px, 1.2vw, 12px);
  color: #6b7280;
  margin-top: 4px;
  height: 0;
  overflow: hidden;
  transition: height 0.3s ease;
}

.form-group:focus-within .input-hint {
  height: 18px;
}

.password-toggle {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  padding: 4px;
  cursor: pointer;
  color: #9ca3af;
  transition: color 0.3s ease;
  min-height: 44px;
  min-width: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.password-toggle:hover {
  color: #667eea;
}

.eye-icon {
  width: clamp(18px, 2.5vw, 20px);
  height: clamp(18px, 2.5vw, 20px);
  fill: currentColor;
}

/* 表单选项 */
.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: clamp(16px, 2vw, 24px) 0 clamp(20px, 3vw, 32px);
  flex-wrap: wrap;
  gap: 12px;
}

.checkbox-container {
  display: flex;
  align-items: center;
  gap: clamp(6px, 1vw, 8px);
  cursor: pointer;
  user-select: none;
}

.checkbox-input {
  display: none;
}

.checkbox-custom {
  width: clamp(18px, 2.5vw, 20px);
  height: clamp(18px, 2.5vw, 20px);
  border: 2px solid #d1d5db;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.checkbox-input:checked + .checkbox-custom {
  background: #667eea;
  border-color: #667eea;
}

.checkbox-input:checked + .checkbox-custom::after {
  content: "✓";
  color: white;
  font-size: clamp(10px, 1.2vw, 12px);
}

.checkbox-text {
  font-size: clamp(12px, 1.5vw, 14px);
  color: #374151;
}

.forgot-password {
  font-size: clamp(12px, 1.5vw, 14px);
  color: #667eea;
  text-decoration: none;
  transition: color 0.3s ease;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}

.forgot-password:hover {
  color: #764ba2;
  text-decoration: underline;
}

/* 提交按钮 */
.submit-btn {
  width: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: clamp(8px, 1.5vw, 12px);
  padding: clamp(14px, 2vw, 18px);
  font-size: clamp(14px, 1.5vw, 16px);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  min-height: 56px;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(102, 126, 234, 0.3);
}

.submit-btn:active:not(:disabled) {
  transform: translateY(0);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(6px, 1vw, 8px);
}

.btn-text {
  font-size: clamp(14px, 1.5vw, 16px);
  font-weight: 600;
}

.btn-arrow {
  width: clamp(18px, 2.5vw, 20px);
  height: clamp(18px, 2.5vw, 20px);
  fill: currentColor;
  transition: transform 0.3s ease;
}

.submit-btn:hover .btn-arrow {
  transform: translateX(4px);
}

.btn-loading {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.loading-spinner {
  width: clamp(20px, 3vw, 24px);
  height: clamp(20px, 3vw, 24px);
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 1s linear infinite;
}

/* 错误消息 */
.error-message {
  display: flex;
  align-items: center;
  gap: clamp(6px, 1vw, 8px);
  background: #fee;
  color: #dc2626;
  padding: clamp(12px, 2vw, 14px) clamp(12px, 2vw, 16px);
  border-radius: clamp(8px, 1.5vw, 12px);
  font-size: clamp(12px, 1.5vw, 14px);
  margin-top: clamp(12px, 1.5vw, 16px);
  animation: slideIn 0.3s ease;
  border: 1px solid #fecaca;
}

.error-icon {
  width: clamp(18px, 2.5vw, 20px);
  height: clamp(18px, 2.5vw, 20px);
  fill: #dc2626;
  flex-shrink: 0;
}

/* 注册引导 */
.register-guide {
  text-align: center;
  margin-bottom: clamp(20px, 3vw, 32px);
  padding: clamp(16px, 2vw, 24px);
  background: #f9fafb;
  border-radius: clamp(12px, 2vw, 16px);
}

.guide-text {
  color: #6b7280;
  margin-bottom: clamp(8px, 1vw, 12px);
  font-size: clamp(12px, 1.5vw, 14px);
}

.register-link {
  display: inline-flex;
  align-items: center;
  gap: clamp(6px, 1vw, 8px);
  background: white;
  color: #667eea;
  border: 2px solid #667eea;
  border-radius: clamp(8px, 1.5vw, 12px);
  padding: clamp(10px, 2vw, 12px) clamp(16px, 2vw, 24px);
  text-decoration: none;
  font-weight: 600;
  font-size: clamp(12px, 1.5vw, 14px);
  transition: all 0.3s ease;
  min-height: 44px;
}

.register-link:hover {
  background: #667eea;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.2);
}

.link-arrow {
  width: clamp(14px, 2vw, 16px);
  height: clamp(14px, 2vw, 16px);
  fill: currentColor;
  transition: transform 0.3s ease;
}

.register-link:hover .link-arrow {
  transform: translateX(4px);
}

/* 底部链接 */
.footer-links {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: clamp(8px, 1vw, 12px);
  padding-top: clamp(16px, 2vw, 24px);
  border-top: 1px solid #e5e7eb;
  flex-wrap: wrap;
}

.footer-link {
  color: #6b7280;
  text-decoration: none;
  font-size: clamp(11px, 1.2vw, 12px);
  transition: color 0.3s ease;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}

.footer-link:hover {
  color: #667eea;
}

.link-divider {
  color: #d1d5db;
  font-size: clamp(10px, 1.2vw, 12px);
}

/* 版本信息 */
.version-info {
  position: absolute;
  bottom: clamp(10px, 2vw, 20px);
  right: clamp(10px, 2vw, 20px);
  color: rgba(255, 255, 255, 0.7);
  font-size: clamp(10px, 1.2vw, 12px);
  z-index: 2;
}

/* 动画 */
@keyframes float {
  0%, 100% { 
    transform: translateY(0) rotate(0deg); 
  }
  33% { 
    transform: translateY(-20px) rotate(120deg); 
  }
  66% { 
    transform: translateY(10px) rotate(240deg); 
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* 响应式设计 - 详细的断点处理 */
/* 超大屏幕 (1440px+) */
@media (min-width: 1440px) {
  .login-container {
    max-width: 1400px;
  }
}

/* 中等屏幕 (1024px-1439px) */
@media (max-width: 1439px) and (min-width: 1024px) {
  .login-container {
    max-width: 1100px;
  }
  
  .brand-section,
  .form-section {
    padding: 50px 30px;
  }
}

/* 平板电脑 (768px-1023px) */
@media (max-width: 1023px) and (min-width: 768px) {
  .login-container {
    flex-direction: row;
    max-width: 90vw;
    min-height: auto;
  }
  
  .brand-section {
    padding: 40px 24px;
    min-width: 45%;
  }
  
  .form-section {
    padding: 40px 24px;
    min-width: 55%;
  }
  
  .features-list {
    margin-bottom: 30px;
  }
  
  .feature-item {
    padding: 16px;
    margin-bottom: 16px;
  }
  
  .feature-icon {
    min-width: 40px;
    height: 40px;
    font-size: 20px;
  }
  
  .testimonial-card {
    padding: 20px;
  }
  
  .social-buttons {
    flex-direction: column;
  }
  
  .social-btn {
    min-width: 100%;
  }
}

/* 移动设备 (375px-767px) */
@media (max-width: 767px) {
  .login-container {
    flex-direction: column;
    max-width: 95vw;
    min-height: auto;
    margin: 20px auto;
  }
  
  .brand-section {
    padding: 32px 20px;
    min-height: 40vh;
  }
  
  .form-section {
    padding: 32px 20px;
    min-height: 60vh;
  }
  
  .features-list {
    display: none;
  }
  
  .testimonials {
    display: none;
  }
  
  .social-buttons {
    flex-direction: column;
  }
  
  .social-btn {
    min-width: 100%;
  }
  
  .brand-slogan h2 {
    font-size: 22px;
  }
  
  .logo-text {
    font-size: 24px;
  }
  
  .floating-shape {
    display: none;
  }
  
  .shape-1, .shape-2 {
    display: block;
    width: 80px;
    height: 80px;
  }
}

/* 小移动设备 (<375px) */
@media (max-width: 374px) {
  #login-page {
    padding: 10px;
  }
  
  .login-container {
    max-width: 100vw;
    margin: 10px auto;
    border-radius: 12px;
  }
  
  .brand-section,
  .form-section {
    padding: 24px 16px;
  }
  
  .form-title {
    font-size: 22px;
  }
  
  .form-subtitle {
    font-size: 13px;
  }
  
  .social-btn {
    min-height: 44px;
    font-size: 13px;
  }
  
  .form-input {
    padding: 12px;
    min-height: 44px;
    font-size: 14px;
  }
  
  .submit-btn {
    min-height: 52px;
    font-size: 14px;
    padding: 14px;
  }
  
  .register-link {
    padding: 10px 16px;
    font-size: 13px;
  }
  
  .footer-links {
    flex-direction: column;
    gap: 8px;
  }
  
  .link-divider {
    display: none;
  }
  
  .version-info {
    position: relative;
    text-align: center;
    width: 100%;
    right: 0;
    bottom: 10px;
    margin-top: 20px;
  }
}

/* 横屏模式 */
@media (max-height: 600px) and (orientation: landscape) {
  #login-page {
    padding: 10px;
    align-items: flex-start;
  }
  
  .login-container {
    min-height: auto;
    max-height: 95vh;
    margin: 10px auto;
  }
  
  .brand-section {
    padding: 20px;
  }
  
  .form-section {
    padding: 20px;
    overflow-y: auto;
    max-height: 80vh;
  }
  
  .brand-logo {
    margin-bottom: 20px;
  }
  
  .brand-slogan {
    margin-bottom: 20px;
  }
  
  .features-list {
    display: none;
  }
  
  .testimonials {
    display: none;
  }
  
  .form-group {
    margin-bottom: 16px;
  }
  
  .form-options {
    margin: 16px 0 24px;
  }
}

/* 深色模式支持 */
@media (prefers-color-scheme: dark) {
  .login-container {
    background: rgba(30, 30, 40, 0.95);
  }
  
  .form-title {
    color: #e5e7eb;
  }
  
  .form-subtitle {
    color: #9ca3af;
  }
  
  .form-input {
    background: #1f2937;
    border-color: #374151;
    color: #e5e7eb;
  }
  
  .form-input:focus {
    background: #111827;
  }
  
  .social-btn {
    background: #1f2937;
    border-color: #374151;
    color: #e5e7eb;
  }
  
  .register-guide {
    background: #1f2937;
  }
  
  .register-link {
    background: #374151;
    border-color: #4b5563;
    color: #e5e7eb;
  }
  
  .checkbox-text {
    color: #e5e7eb;
  }
  
  .input-label {
    color: #d1d5db;
  }
  
  .input-icon {
    fill: #9ca3af;
  }
}

/* 高对比度模式支持 */
@media (prefers-contrast: high) {
  .form-input {
    border-width: 3px;
  }
  
  .submit-btn {
    border: 2px solid white;
  }
  
  .social-btn {
    border-width: 2px;
  }
}

/* 减少动画偏好 */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  
  .floating-shape,
  .particle {
    animation: none !important;
  }
}

/* 触屏设备优化 */
@media (hover: none) and (pointer: coarse) {
  .social-btn:hover,
  .submit-btn:hover,
  .register-link:hover {
    transform: none;
  }
  
  .social-btn:active,
  .submit-btn:active,
  .register-link:active {
    transform: scale(0.98);
  }
  
  .form-input {
    font-size: 16px; /* 防止iOS缩放 */
  }
  
  .password-toggle {
    min-height: 48px;
    min-width: 48px;
  }
}

/* 打印样式 */
@media print {
  .background-animation,
  .social-login,
  .version-info,
  .footer-links,
  .register-guide {
    display: none;
  }
  
  .login-container {
    box-shadow: none;
    background: white;
  }
  
  .brand-section {
    background: #f0f0f0;
    color: black;
  }
  
  .logo-text {
    background: black;
    -webkit-text-fill-color: black;
  }
}
</style>