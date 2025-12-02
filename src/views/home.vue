<template>
  <div id="home-page">
    <!-- 导航栏 -->
    <header class="main-header">
      <div class="header-container">
        <!-- 品牌 -->
        <div class="brand-section">
          <div class="brand-logo">
            <div class="logo-icon">💎</div>
            <h1 class="brand-name">SmartWallet</h1>
          </div>
        </div>

        <!-- 导航菜单 -->
        <nav class="main-nav">
          <router-link to="/home" class="nav-link" exact-active-class="active">
            <svg class="nav-icon" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
            <span class="nav-text">首页</span>
          </router-link>
          <router-link to="/record" class="nav-link" active-class="active">
            <svg class="nav-icon" viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 10h2v7H7zm4-3h2v10h-2zm4-2h2v12h-2z"/>
            </svg>
            <span class="nav-text">记账</span>
          </router-link>
        </nav>

        <!-- 用户信息 -->
        <div class="user-section">
          <div class="user-info">
            <div class="user-avatar">
              <img :src="user.avatar || 'https://i.pravatar.cc/150?u=' + user.email" alt="用户头像">
            </div>
            <div class="user-details">
              <span class="user-name">{{ user.name || user.username }}</span>
              <span class="user-email">{{ user.email || '' }}</span>
            </div>
            <button class="logout-btn" @click="handleLogout">
              <svg class="logout-icon" viewBox="0 0 24 24">
                <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- 主内容区 -->
    <main class="main-content">
      <!-- 欢迎区域 -->
      <div class="welcome-section">
        <div class="welcome-content">
          <h1>🎉 欢迎回来！</h1>
          <p class="greeting">您好，{{ user.name || user.username }}！今天是 {{ currentDate }}</p>
        </div>
        <div class="quick-actions">
          <button class="quick-action-btn" @click="goToRecord">
            <svg class="action-icon" viewBox="0 0 24 24">
              <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
            </svg>
            快速记账
          </button>
        </div>
      </div>

      <!-- 财务概览 -->
      <div class="financial-overview">
        <h2>财务概览</h2>
        <div class="overview-cards">
          <div class="overview-card balance">
            <div class="card-header">
              <div class="card-icon">💰</div>
              <span class="card-label">账户余额</span>
            </div>
            <div class="card-amount">¥{{ formatNumber(user.balance) }}</div>
            <p class="card-description">可用余额</p>
          </div>

          <div class="overview-card income">
            <div class="card-header">
              <div class="card-icon">📈</div>
              <span class="card-label">本月收入</span>
            </div>
            <div class="card-amount">¥{{ formatNumber(financialData.income) }}</div>
            <p class="card-description">较上月 +{{ formatNumber(financialData.incomeChange) }}</p>
          </div>

          <div class="overview-card expense">
            <div class="card-header">
              <div class="card-icon">📉</div>
              <span class="card-label">本月支出</span>
            </div>
            <div class="card-amount">¥{{ formatNumber(financialData.expense) }}</div>
            <p class="card-description">较上月 -{{ formatNumber(financialData.expenseChange) }}</p>
          </div>

          <div class="overview-card records">
            <div class="card-header">
              <div class="card-icon">📊</div>
              <span class="card-label">本月记录</span>
            </div>
            <div class="card-amount">{{ user.recordCount || 0 }}</div>
            <p class="card-description">笔交易</p>
          </div>
        </div>
      </div>

      <!-- 最近交易 -->
      <div class="recent-transactions">
        <div class="transactions-header">
          <h2>最近交易</h2>
          <router-link to="/record" class="view-all">查看全部</router-link>
        </div>
        <div class="transactions-list">
          <div v-if="transactions.length === 0" class="empty-transactions">
            <div class="empty-icon">📝</div>
            <p>暂无交易记录</p>
            <router-link to="/record" class="add-first-record">记下第一笔账</router-link>
          </div>
          <div v-else>
            <div v-for="transaction in recentTransactions" :key="transaction.id" 
                 class="transaction-item">
              <div class="transaction-icon" :class="transaction.type">
                <span>{{ transaction.type === 'income' ? '⬆️' : '⬇️' }}</span>
              </div>
              <div class="transaction-details">
                <div class="transaction-title">{{ transaction.title }}</div>
                <div class="transaction-category">{{ transaction.category }}</div>
                <div class="transaction-time">{{ transaction.time }}</div>
              </div>
              <div class="transaction-amount" :class="transaction.type">
                {{ transaction.type === 'income' ? '+' : '-' }}¥{{ formatNumber(transaction.amount) }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 快速操作 -->
      <div class="quick-operations">
        <h2>快速操作</h2>
        <div class="operations-grid">
          <button class="operation-btn" @click="goToRecord">
            <div class="operation-icon">➕</div>
            <span>新增记账</span>
          </button>
          <button class="operation-btn" @click="showBudgetModal = true">
            <div class="operation-icon">🎯</div>
            <span>设置预算</span>
          </button>
          <button class="operation-btn" @click="goToStatistics">
            <div class="operation-icon">📊</div>
            <span>查看统计</span>
          </button>
          <button class="operation-btn" @click="goToSettings">
            <div class="operation-icon">⚙️</div>
            <span>系统设置</span>
          </button>
        </div>
      </div>
    </main>

    <!-- 预算设置模态框 -->
    <div v-if="showBudgetModal" class="modal-overlay" @click.self="showBudgetModal = false">
      <div class="modal-content">
        <div class="modal-header">
          <h3>设置月度预算</h3>
          <button class="modal-close" @click="showBudgetModal = false">×</button>
        </div>
        <div class="modal-body">
          <div class="budget-form">
            <div class="form-group">
              <label>预算金额 (元)</label>
              <input type="number" v-model="newBudget" placeholder="请输入月度预算金额">
            </div>
            <div class="budget-preview">
              <p>当前预算: ¥{{ formatNumber(financialData.budget) }}</p>
              <p>新预算: ¥{{ formatNumber(newBudget) }}</p>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="cancel-btn" @click="showBudgetModal = false">取消</button>
          <button class="save-btn" @click="saveBudget">保存预算</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 用户信息
const user = reactive({
  username: '',
  name: '',
  email: '',
  avatar: '',
  balance: 0,
  recordCount: 0
})

// 财务数据
const financialData = reactive({
  income: 15800.00,
  incomeChange: 2300.00,
  expense: 4269.50,
  expenseChange: 450.25,
  budget: 5000,
  budgetRemaining: 730.50,
  budgetProgress: 85
})

// 交易记录
const transactions = ref([
  { id: 1, title: '星巴克咖啡', type: 'expense', category: '餐饮', amount: 35.00, time: '今天 09:30' },
  { id: 2, title: '工资收入', type: 'income', category: '工资', amount: 15000.00, time: '昨天' },
  { id: 3, title: '滴滴打车', type: 'expense', category: '交通', amount: 28.50, time: '昨天 18:20' },
  { id: 4, title: '超市购物', type: 'expense', category: '生活', amount: 156.80, time: '前天' },
])

// UI状态
const showBudgetModal = ref(false)
const newBudget = ref(5000)

// 计算属性
const currentDate = computed(() => {
  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth() + 1
  const day = now.getDate()
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  const weekday = weekdays[now.getDay()]
  return `${year}年${month}月${day}日 ${weekday}`
})

const recentTransactions = computed(() => {
  return transactions.value.slice(0, 5)
})

// 方法
const loadUserInfo = () => {
  const savedUser = localStorage.getItem('smartWallet_user')
  if (savedUser) {
    const userData = JSON.parse(savedUser)
    
    // 合并用户数据
    Object.assign(user, {
      username: userData.username || userData.name || '用户',
      name: userData.name || userData.username || '用户',
      email: userData.email || '',
      avatar: userData.avatar || `https://i.pravatar.cc/150?u=${userData.email || userData.username}`,
      balance: userData.balance || 0,
      recordCount: userData.recordCount || 0
    })
    
    // 加载财务数据
    const savedFinancial = localStorage.getItem('smartWallet_financial')
    if (savedFinancial) {
      Object.assign(financialData, JSON.parse(savedFinancial))
    }
    
    // 加载交易记录
    const savedTransactions = localStorage.getItem('smartWallet_recordHistory')
    if (savedTransactions) {
      const history = JSON.parse(savedTransactions)
      transactions.value = history.slice(0, 10).map(item => ({
        id: item.id,
        title: item.note || item.categoryName || '交易',
        type: item.type,
        category: item.categoryName || '其他',
        amount: item.amount || 0,
        time: formatTransactionTime(item.date, item.time)
      }))
      
      // 更新记录计数
      user.recordCount = history.length
    }
  } else {
    // 未登录，跳转到登录页
    router.push('/')
  }
}

const formatTransactionTime = (date, time) => {
  if (!date) return ''
  
  const dateObj = new Date(date + ' ' + (time || '00:00'))
  const now = new Date()
  const diffMs = now - dateObj
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  
  if (diffDays === 0) return '今天'
  if (diffDays === 1) return '昨天'
  if (diffDays < 7) return `${diffDays}天前`
  
  return dateObj.toLocaleDateString('zh-CN')
}

const formatNumber = (num) => {
  const n = parseFloat(num) || 0
  return n.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}

const goToRecord = () => {
  router.push('/record')
}


const goToStatistics = () => {
  router.push('/statistics')
}

const goToSettings = () => {
  // 这里可以跳转到设置页面
  alert('设置功能开发中...')
}

const handleLogout = () => {
  localStorage.removeItem('smartWallet_token')
  localStorage.removeItem('smartWallet_user')
  localStorage.removeItem('smartWallet_financial')
  localStorage.removeItem('smartWallet_recordHistory')
  localStorage.removeItem('smartWallet_spending')
  router.push('/')
}

const saveBudget = () => {
  financialData.budget = parseFloat(newBudget.value) || 0
  financialData.budgetRemaining = newBudget.value - financialData.expense
  financialData.budgetProgress = Math.round((financialData.expense / newBudget.value) * 100)
  
  // 保存到localStorage
  localStorage.setItem('smartWallet_financial', JSON.stringify(financialData))
  
  showBudgetModal.value = false
  alert('预算设置成功！')
}

// 初始化
onMounted(() => {
  loadUserInfo()
})
</script>

<style scoped>
/* 基础样式 */
#home-page {
  min-height: 100vh;
  background: #f8fafc;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* 导航栏 */
.main-header {
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 70px;
  max-width: 1400px;
  margin: 0 auto;
}

.brand-section {
  display: flex;
  align-items: center;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  font-size: 28px;
}

.brand-name {
  font-size: 20px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.main-nav {
  display: flex;
  gap: 32px;
  margin: 0 40px;
}

.nav-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: #64748b;
  text-decoration: none;
  padding: 8px 0;
  position: relative;
  transition: all 0.3s ease;
}

.nav-link:hover {
  color: #667eea;
}

.nav-link.active {
  color: #667eea;
}

.nav-link.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 2px;
}

.nav-icon {
  width: 24px;
  height: 24px;
  fill: currentColor;
}

.nav-text {
  font-size: 12px;
  font-weight: 500;
}

.user-section {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid #e2e8f0;
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.user-name {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
}

.user-email {
  font-size: 12px;
  color: #64748b;
}

.logout-btn {
  background: none;
  border: none;
  padding: 8px;
  cursor: pointer;
  color: #64748b;
  border-radius: 8px;
  transition: all 0.3s ease;
  margin-left: 8px;
}

.logout-btn:hover {
  background: #fee;
  color: #ef4444;
}

.logout-icon {
  width: 20px;
  height: 20px;
  fill: currentColor;
}

/* 主内容区 */
.main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
  display: grid;
  gap: 24px;
}

/* 欢迎区域 */
.welcome-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 32px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  color: white;
}

.welcome-content h1 {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 8px;
}

.greeting {
  font-size: 16px;
  opacity: 0.9;
}

.quick-actions {
  display: flex;
  gap: 16px;
}

.quick-action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 24px;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
}

.quick-action-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
}

.action-icon {
  width: 18px;
  height: 18px;
  fill: currentColor;
}

/* 财务概览 */
.financial-overview h2 {
  font-size: 24px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 20px;
}

.overview-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.overview-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-top: 4px solid transparent;
}

.overview-card.balance {
  border-top-color: #10b981;
}

.overview-card.income {
  border-top-color: #3b82f6;
}

.overview-card.expense {
  border-top-color: #ef4444;
}

.overview-card.records {
  border-top-color: #f59e0b;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.card-icon {
  font-size: 24px;
}

.card-label {
  font-size: 14px;
  color: #64748b;
  font-weight: 500;
}

.card-amount {
  font-size: 32px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 8px;
}

.card-description {
  font-size: 14px;
  color: #94a3b8;
}

/* 最近交易 */
.recent-transactions {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.transactions-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.transactions-header h2 {
  font-size: 24px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.view-all {
  font-size: 14px;
  color: #667eea;
  text-decoration: none;
  font-weight: 500;
}

.view-all:hover {
  text-decoration: underline;
}

.transactions-list {
  min-height: 200px;
}

.empty-transactions {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  text-align: center;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
  opacity: 0.3;
}

.empty-transactions p {
  color: #94a3b8;
  margin-bottom: 16px;
}

.add-first-record {
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 8px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.add-first-record:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}

.transaction-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-bottom: 1px solid #f1f5f9;
  transition: all 0.3s ease;
}

.transaction-item:hover {
  background: #f8fafc;
}

.transaction-item:last-child {
  border-bottom: none;
}

.transaction-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
}

.transaction-icon.income {
  background: #d1fae5;
  color: #10b981;
}

.transaction-icon.expense {
  background: #fee2e2;
  color: #ef4444;
}

.transaction-details {
  flex: 1;
  min-width: 0;
}

.transaction-title {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 4px;
}

.transaction-category {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 4px;
}

.transaction-time {
  font-size: 11px;
  color: #94a3b8;
}

.transaction-amount {
  font-size: 16px;
  font-weight: 600;
}

.transaction-amount.income {
  color: #10b981;
}

.transaction-amount.expense {
  color: #ef4444;
}

/* 快速操作 */
.quick-operations {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.quick-operations h2 {
  font-size: 24px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 20px;
}

.operations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
}

.operation-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 24px 16px;
  background: #f8fafc;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.operation-btn:hover {
  background: white;
  border-color: #667eea;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.operation-icon {
  font-size: 32px;
}

.operation-btn span {
  font-size: 14px;
  font-weight: 500;
  color: #475569;
}

/* 模态框 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  backdrop-filter: blur(4px);
}

.modal-content {
  background: white;
  border-radius: 16px;
  width: 90%;
  max-width: 400px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #e2e8f0;
}

.modal-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.modal-close {
  background: none;
  border: none;
  font-size: 24px;
  color: #94a3b8;
  cursor: pointer;
  padding: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.modal-close:hover {
  background: #fee;
  color: #ef4444;
}

.modal-body {
  padding: 24px;
}

.budget-form .form-group {
  margin-bottom: 20px;
}

.budget-form label {
  display: block;
  font-size: 14px;
  color: #475569;
  margin-bottom: 8px;
  font-weight: 500;
}

.budget-form input {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 16px;
  transition: all 0.3s ease;
  outline: none;
}

.budget-form input:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.budget-preview {
  background: #f8fafc;
  padding: 16px;
  border-radius: 8px;
  font-size: 14px;
  color: #475569;
}

.budget-preview p {
  margin: 8px 0;
}

.modal-footer {
  display: flex;
  gap: 12px;
  padding: 20px 24px;
  border-top: 1px solid #e2e8f0;
}

.cancel-btn, .save-btn {
  flex: 1;
  padding: 12px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cancel-btn {
  background: white;
  border: 2px solid #e2e8f0;
  color: #475569;
}

.cancel-btn:hover {
  background: #f8fafc;
  border-color: #cbd5e1;
}

.save-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
}

.save-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .header-container {
    padding: 0 16px;
  }
  
  .main-nav {
    display: none;
  }
  
  .welcome-section {
    flex-direction: column;
    gap: 20px;
    text-align: center;
  }
  
  .quick-actions {
    width: 100%;
    justify-content: center;
  }
  
  .overview-cards {
    grid-template-columns: 1fr;
  }
  
  .user-details {
    display: none;
  }
  
  .main-content {
    padding: 16px;
  }
}

@media (max-width: 480px) {
  .welcome-content h1 {
    font-size: 24px;
  }
  
  .welcome-content p {
    font-size: 14px;
  }
  
  .quick-action-btn {
    padding: 12px 16px;
    font-size: 13px;
  }
  
  .card-amount {
    font-size: 24px;
  }
  
  .operations-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>