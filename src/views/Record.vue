<template>
  <div id="record-page">
    <!-- 导航栏 -->
    <header class="record-header">
      <div class="header-container">
        <!-- 返回按钮 -->
        <button class="back-btn" @click="goBack">
          <svg class="back-icon" viewBox="0 0 24 24">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
        </button>
        
        <!-- 标题 -->
        <div class="header-title">
          <h1>记账</h1>
          <p class="header-subtitle">记录您的每一笔收支</p>
        </div>
        
        <!-- 快速操作 -->
        <div class="header-actions">
          <button class="action-btn" @click="showQuickCategories" title="常用分类">
            <svg class="action-icon" viewBox="0 0 24 24">
              <path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z"/>
            </svg>
          </button>
          <button class="action-btn" @click="showStatistics" title="统计">
            <svg class="action-icon" viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14zM7 10h2v7H7zm4-3h2v10h-2zm4-2h2v12h-2z"/>
            </svg>
          </button>
          <button class="action-btn" @click="showHistory" title="历史记录">
            <svg class="action-icon" viewBox="0 0 24 24">
              <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
            </svg>
          </button>
        </div>
      </div>
    </header>

    <!-- 主内容区 -->
    <main class="record-main">
      <!-- 金额输入 -->
      <div class="amount-section">
        <div class="amount-display" :class="{ 'expense': record.type === 'expense', 'income': record.type === 'income' }">
          <span class="amount-prefix">{{ record.type === 'expense' ? '-' : '+' }}</span>
          <input
            type="number"
            v-model="record.amount"
            placeholder="0.00"
            class="amount-input"
            @focus="selectAmount"
            step="0.01"
            min="0"
          >
          <span class="amount-suffix">元</span>
        </div>
        <div class="amount-hint">
          <span v-if="!record.amount">输入金额</span>
          <span v-else>{{ formatCurrency(record.amount) }}</span>
        </div>
      </div>

      <!-- 类型选择 -->
      <div class="type-section">
        <div class="type-toggle">
          <button 
            class="type-btn income" 
            :class="{ active: record.type === 'income' }"
            @click="record.type = 'income'"
          >
            <svg class="type-icon" viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14h-2V7h-4v2h4v8zm6 0h-2V9h-2v2h2v6z"/>
            </svg>
            <span>收入</span>
          </button>
          <button 
            class="type-btn expense" 
            :class="{ active: record.type === 'expense' }"
            @click="record.type = 'expense'"
          >
            <svg class="type-icon" viewBox="0 0 24 24">
              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
            </svg>
            <span>支出</span>
          </button>
        </div>
      </div>

      <!-- 分类选择 -->
      <div class="category-section">
        <div class="section-header">
          <h3>选择分类</h3>
          <button class="manage-categories" @click="manageCategories">管理分类</button>
        </div>
        <div class="categories-grid">
          <div
            v-for="category in filteredCategories"
            :key="category.id"
            class="category-item"
            :class="{ active: record.categoryId === category.id }"
            @click="selectCategory(category)"
          >
            <div class="category-icon" :style="{ backgroundColor: category.color + '20' }">
              <span>{{ category.icon }}</span>
            </div>
            <div class="category-name">{{ category.name }}</div>
          </div>
          <div class="category-item add-new" @click="addNewCategory">
            <div class="category-icon" style="background-color: #f0f0f0">
              <span>+</span>
            </div>
            <div class="category-name">新增分类</div>
          </div>
        </div>
      </div>

      <!-- 详细信息 -->
      <div class="details-section">
        <div class="section-header">
          <h3>详细信息</h3>
        </div>
        
        <div class="details-form">
          <!-- 日期选择 -->
          <div class="form-group">
            <label class="form-label">
              <svg class="label-icon" viewBox="0 0 24 24">
                <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zM5 6h14v2H5V6zm2 4h10v2H7zm0 4h7v2H7z"/>
              </svg>
              日期
            </label>
            <input
              type="date"
              v-model="record.date"
              class="form-input"
            >
          </div>

          <!-- 时间选择 -->
          <div class="form-group">
            <label class="form-label">
              <svg class="label-icon" viewBox="0 0 24 24">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
              </svg>
              时间
            </label>
            <input
              type="time"
              v-model="record.time"
              class="form-input"
            >
          </div>

          <!-- 备注 -->
          <div class="form-group">
            <label class="form-label">
              <svg class="label-icon" viewBox="0 0 24 24">
                <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
              </svg>
              备注
            </label>
            <textarea
              v-model="record.note"
              placeholder="添加备注（可选）"
              class="form-textarea"
              rows="3"
            ></textarea>
          </div>

          <!-- 支付方式 -->
          <div class="form-group">
            <label class="form-label">
              <svg class="label-icon" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/>
              </svg>
              支付方式
            </label>
            <div class="payment-methods">
              <button
                v-for="method in paymentMethods"
                :key="method.id"
                class="payment-method"
                :class="{ active: record.paymentMethodId === method.id }"
                @click="record.paymentMethodId = method.id"
              >
                <div class="method-icon">{{ method.icon }}</div>
                <div class="method-name">{{ method.name }}</div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 常用分类面板 -->
      <div v-if="showQuickCategoriesPanel" class="quick-categories-panel">
        <div class="panel-header">
          <h4>常用分类</h4>
          <button class="panel-close" @click="showQuickCategoriesPanel = false">×</button>
        </div>
        <div class="quick-categories">
          <div
            v-for="category in quickCategories"
            :key="category.id"
            class="quick-category"
            @click="selectQuickCategory(category)"
          >
            <div class="quick-category-icon">{{ category.icon }}</div>
            <div class="quick-category-name">{{ category.name }}</div>
          </div>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="action-section">
        <button class="action-btn save" @click="saveRecord" :disabled="!canSave">
          {{ record.id ? '更新记录' : '保存记录' }}
        </button>
        <button v-if="record.id" class="action-btn delete" @click="deleteRecord">
          删除记录
        </button>
        <button class="action-btn cancel" @click="resetForm">
          重置
        </button>
      </div>
    </main>

    <!-- 历史记录面板 -->
    <div v-if="showHistoryPanel" class="history-panel">
      <div class="panel-header">
        <h4>历史记录</h4>
        <button class="panel-close" @click="showHistoryPanel = false">×</button>
      </div>
      <div class="history-list">
        <div v-if="history.length === 0" class="empty-history">
          <div class="empty-icon">📝</div>
          <p>暂无历史记录</p>
        </div>
        <div v-else>
          <div
            v-for="item in history"
            :key="item.id"
            class="history-item"
            @click="editRecord(item)"
          >
            <div class="history-icon" :class="item.type">
              <span>{{ item.type === 'income' ? '⬆️' : '⬇️' }}</span>
            </div>
            <div class="history-details">
              <div class="history-category">{{ getCategoryName(item.categoryId) }}</div>
              <div class="history-note">{{ item.note || '无备注' }}</div>
              <div class="history-time">{{ formatDateTime(item.date, item.time) }}</div>
            </div>
            <div class="history-amount" :class="item.type">
              {{ item.type === 'income' ? '+' : '-' }}{{ formatCurrency(item.amount) }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { inject } from 'vue'

const router = useRouter()
const showNotification = inject('showNotification')

// 记账表单数据
const record = reactive({
  id: null,
  type: 'expense', // 'income' 或 'expense'
  amount: '',
  categoryId: null,
  date: '',
  time: '',
  note: '',
  paymentMethodId: 1
})

// UI状态
const showQuickCategoriesPanel = ref(false)
const showHistoryPanel = ref(false)

// 分类数据
const categories = ref([
  // 支出分类
  { id: 1, name: '餐饮', icon: '🍔', type: 'expense', color: '#FF6B6B' },
  { id: 2, name: '交通', icon: '🚗', type: 'expense', color: '#4ECDC4' },
  { id: 3, name: '购物', icon: '🛍️', type: 'expense', color: '#45B7D1' },
  { id: 4, name: '娱乐', icon: '🎮', type: 'expense', color: '#96CEB4' },
  { id: 5, name: '生活', icon: '🏠', type: 'expense', color: '#FFEAA7' },
  { id: 6, name: '医疗', icon: '🏥', type: 'expense', color: '#DDA0DD' },
  { id: 7, name: '教育', icon: '📚', type: 'expense', color: '#87CEEB' },
  { id: 8, name: '其他', icon: '📦', type: 'expense', color: '#C0C0C0' },
  
  // 收入分类
  { id: 9, name: '工资', icon: '💰', type: 'income', color: '#10B981' },
  { id: 10, name: '兼职', icon: '💼', type: 'income', color: '#3B82F6' },
  { id: 11, name: '投资', icon: '📈', type: 'income', color: '#8B5CF6' },
  { id: 12, name: '红包', icon: '🧧', type: 'income', color: '#EF4444' },
  { id: 13, name: '退款', icon: '↩️', type: 'income', color: '#F59E0B' },
  { id: 14, name: '其他', icon: '📥', type: 'income', color: '#6B7280' }
])

// 支付方式
const paymentMethods = ref([
  { id: 1, name: '现金', icon: '💵' },
  { id: 2, name: '银行卡', icon: '💳' },
  { id: 3, name: '支付宝', icon: '📱' },
  { id: 4, name: '微信', icon: '💬' },
  { id: 5, name: '信用卡', icon: '💳' },
  { id: 6, name: '其他', icon: '🔄' }
])

// 历史记录
const history = ref([])

// 计算属性
const filteredCategories = computed(() => {
  return categories.value.filter(category => category.type === record.type)
})

const quickCategories = computed(() => {
  return filteredCategories.value.slice(0, 8)
})

const canSave = computed(() => {
  return record.amount && record.categoryId && record.date
})

// 方法
const goBack = () => {
  router.push('/home')
}

const selectAmount = (event) => {
  event.target.select()
}

const formatCurrency = (amount) => {
  const num = parseFloat(amount) || 0
  return '¥' + num.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}

const selectCategory = (category) => {
  record.categoryId = category.id
}

const selectQuickCategory = (category) => {
  record.categoryId = category.id
  record.categoryName = category.name
  showQuickCategoriesPanel.value = false
  
  // 自动填充备注
  if (!record.note) {
    record.note = `${category.name}支出`
  }
}

const showQuickCategories = () => {
  showQuickCategoriesPanel.value = !showQuickCategoriesPanel.value
  showHistoryPanel.value = false
}

const showStatistics = () => {
  router.push('/statistics')
}

const showHistory = () => {
  showHistoryPanel.value = !showHistoryPanel.value
  showQuickCategoriesPanel.value = false
  loadHistory()
}

const manageCategories = () => {
  showNotification('分类管理功能开发中', 'info')
}

const addNewCategory = () => {
  showNotification('新增分类功能开发中', 'info')
}

const formatDateTime = (date, time) => {
  if (!date) return ''
  
  const dateObj = new Date(date + ' ' + (time || '00:00'))
  return dateObj.toLocaleDateString('zh-CN') + ' ' + (time || '')
}

const getCategoryName = (categoryId) => {
  const category = categories.value.find(c => c.id === categoryId)
  return category ? category.name : '未知分类'
}

const loadHistory = () => {
  const savedHistory = localStorage.getItem('smartWallet_recordHistory')
  if (savedHistory) {
    history.value = JSON.parse(savedHistory)
  }
}

const saveRecord = () => {
  if (!canSave.value) {
    showNotification('请填写必要信息', 'warning')
    return
  }

  try {
    const recordToSave = {
      id: record.id || Date.now(),
      type: record.type,
      amount: parseFloat(record.amount),
      categoryId: record.categoryId,
      categoryName: getCategoryName(record.categoryId),
      date: record.date,
      time: record.time || '00:00',
      note: record.note,
      paymentMethodId: record.paymentMethodId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // 保存到历史记录
    const savedHistory = localStorage.getItem('smartWallet_recordHistory') || '[]'
    const historyArray = JSON.parse(savedHistory)
    
    if (record.id) {
      // 更新现有记录
      const index = historyArray.findIndex(item => item.id === record.id)
      if (index !== -1) {
        historyArray[index] = recordToSave
      }
    } else {
      // 添加新记录
      historyArray.unshift(recordToSave)
    }
    
    localStorage.setItem('smartWallet_recordHistory', JSON.stringify(historyArray))
    
    // 更新财务数据
    updateFinancialData(recordToSave)
    
    // 更新消费分类数据
    updateSpendingData(recordToSave)
    
    // 显示成功消息
    showNotification(
      record.id ? '记录更新成功' : '记录保存成功',
      'success'
    )
    
    // 重置表单
    resetForm()
    
    // 关闭历史面板
    showHistoryPanel.value = false
    
  } catch (error) {
    console.error('保存记录失败:', error)
    showNotification('保存失败，请重试', 'error')
  }
}

const updateFinancialData = (record) => {
  const savedFinancial = localStorage.getItem('smartWallet_financial') || '{}'
  const financialData = JSON.parse(savedFinancial)
  
  // 初始化财务数据
  if (!financialData.balance) financialData.balance = 0
  if (!financialData.income) financialData.income = 0
  if (!financialData.expense) financialData.expense = 0
  
  if (record.type === 'income') {
    financialData.balance += record.amount
    financialData.income += record.amount
  } else {
    financialData.balance -= record.amount
    financialData.expense += record.amount
  }
  
  // 更新预算进度
  if (financialData.budget) {
    financialData.budgetRemaining = financialData.budget - financialData.expense
    financialData.budgetProgress = Math.round((financialData.expense / financialData.budget) * 100)
  }
  
  localStorage.setItem('smartWallet_financial', JSON.stringify(financialData))
}

const updateSpendingData = (record) => {
  if (record.type !== 'expense') return
  
  const savedSpending = localStorage.getItem('smartWallet_spending') || '[]'
  const spendingData = JSON.parse(savedSpending)
  
  const category = categories.value.find(c => c.id === record.categoryId)
  if (!category) return
  
  let categoryData = spendingData.find(c => c.name === category.name)
  
  if (categoryData) {
    categoryData.amount += record.amount
  } else {
    categoryData = {
      name: category.name,
      amount: record.amount,
      percentage: 0,
      color: category.color
    }
    spendingData.push(categoryData)
  }
  
  // 重新计算百分比
  const total = spendingData.reduce((sum, item) => sum + item.amount, 0)
  spendingData.forEach(item => {
    item.percentage = Math.round((item.amount / total) * 100)
  })
  
  localStorage.setItem('smartWallet_spending', JSON.stringify(spendingData))
}

const editRecord = (item) => {
  // 填充表单
  Object.assign(record, {
    id: item.id,
    type: item.type,
    amount: item.amount,
    categoryId: item.categoryId,
    date: item.date,
    time: item.time,
    note: item.note,
    paymentMethodId: item.paymentMethodId || 1
  })
  
  // 关闭历史面板
  showHistoryPanel.value = false
  
  // 滚动到顶部
  window.scrollTo({ top: 0, behavior: 'smooth' })
  
  showNotification('正在编辑记录', 'info')
}

const deleteRecord = () => {
  if (!record.id) {
    showNotification('请先选择要删除的记录', 'warning')
    return
  }
  
  if (!confirm('确定要删除这条记录吗？')) return
  
  try {
    const savedHistory = localStorage.getItem('smartWallet_recordHistory') || '[]'
    const historyArray = JSON.parse(savedHistory)
    
    const recordToDelete = historyArray.find(item => item.id === record.id)
    if (recordToDelete) {
      // 从财务数据中减去
      const savedFinancial = localStorage.getItem('smartWallet_financial') || '{}'
      const financialData = JSON.parse(savedFinancial)
      
      if (recordToDelete.type === 'income') {
        financialData.balance -= recordToDelete.amount
        financialData.income -= recordToDelete.amount
      } else {
        financialData.balance += recordToDelete.amount
        financialData.expense -= recordToDelete.amount
      }
      
      // 更新消费数据
      if (recordToDelete.type === 'expense') {
        updateSpendingDataOnDelete(recordToDelete)
      }
      
      localStorage.setItem('smartWallet_financial', JSON.stringify(financialData))
      
      // 从历史记录中删除
      const updatedHistory = historyArray.filter(item => item.id !== record.id)
      localStorage.setItem('smartWallet_recordHistory', JSON.stringify(updatedHistory))
      
      // 重置表单
      resetForm()
      
      // 重新加载历史
      loadHistory()
      
      showNotification('记录删除成功', 'success')
    }
  } catch (error) {
    console.error('删除记录失败:', error)
    showNotification('删除失败，请重试', 'error')
  }
}

const updateSpendingDataOnDelete = (record) => {
  const savedSpending = localStorage.getItem('smartWallet_spending') || '[]'
  const spendingData = JSON.parse(savedSpending)
  
  const category = categories.value.find(c => c.id === record.categoryId)
  if (!category) return
  
  const categoryData = spendingData.find(c => c.name === category.name)
  if (categoryData) {
    categoryData.amount -= record.amount
    
    // 如果金额为0或负数，删除该分类
    if (categoryData.amount <= 0) {
      const index = spendingData.indexOf(categoryData)
      spendingData.splice(index, 1)
    }
    
    // 重新计算百分比
    const total = spendingData.reduce((sum, item) => sum + item.amount, 0)
    spendingData.forEach(item => {
      item.percentage = total > 0 ? Math.round((item.amount / total) * 100) : 0
    })
    
    localStorage.setItem('smartWallet_spending', JSON.stringify(spendingData))
  }
}

const resetForm = () => {
  Object.assign(record, {
    id: null,
    type: 'expense',
    amount: '',
    categoryId: null,
    date: getTodayDate(),
    time: getCurrentTime(),
    note: '',
    paymentMethodId: 1
  })
}

const getTodayDate = () => {
  const today = new Date()
  return today.toISOString().split('T')[0]
}

const getCurrentTime = () => {
  const now = new Date()
  return now.getHours().toString().padStart(2, '0') + ':' + 
         now.getMinutes().toString().padStart(2, '0')
}

// 初始化
onMounted(() => {
  // 设置默认日期和时间
  record.date = getTodayDate()
  record.time = getCurrentTime()
  
  // 加载历史记录
  loadHistory()
})
</script>

<style scoped>
#record-page {
  min-height: 100vh;
  background: #f8fafc;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

/* 头部样式 */
.record-header {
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
  padding: 16px 24px;
  max-width: 1400px;
  margin: 0 auto;
}

.back-btn {
  background: none;
  border: none;
  padding: 8px;
  cursor: pointer;
  color: #64748b;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.back-btn:hover {
  background: #f1f5f9;
  color: #475569;
}

.back-icon {
  width: 24px;
  height: 24px;
  fill: currentColor;
}

.header-title {
  text-align: center;
  flex: 1;
}

.header-title h1 {
  font-size: 24px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 4px;
}

.header-subtitle {
  font-size: 14px;
  color: #64748b;
}

.header-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  background: none;
  border: none;
  padding: 8px;
  cursor: pointer;
  color: #64748b;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.action-btn:hover {
  background: #f1f5f9;
  color: #475569;
}

.action-icon {
  width: 24px;
  height: 24px;
  fill: currentColor;
}

/* 主内容区 */
.record-main {
  max-width: 800px;
  margin: 0 auto;
  padding: 24px;
}

/* 金额输入区 */
.amount-section {
  text-align: center;
  margin-bottom: 32px;
}

.amount-display {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 20px 40px;
  border-radius: 20px;
  background: white;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  margin-bottom: 12px;
  transition: all 0.3s ease;
}

.amount-display.expense {
  border: 2px solid #fee2e2;
}

.amount-display.income {
  border: 2px solid #d1fae5;
}

.amount-prefix {
  font-size: 32px;
  font-weight: 700;
  color: #64748b;
}

.amount-input {
  font-size: 48px;
  font-weight: 700;
  border: none;
  outline: none;
  text-align: center;
  width: 200px;
  color: #1e293b;
  background: transparent;
}

.amount-input::placeholder {
  color: #cbd5e1;
}

.amount-suffix {
  font-size: 24px;
  color: #64748b;
}

.amount-hint {
  font-size: 14px;
  color: #94a3b8;
}

/* 类型选择 */
.type-section {
  margin-bottom: 32px;
}

.type-toggle {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.type-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px 32px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  background: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 120px;
  justify-content: center;
}

.type-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.type-btn.income:hover {
  border-color: #10b981;
  color: #10b981;
}

.type-btn.expense:hover {
  border-color: #ef4444;
  color: #ef4444;
}

.type-btn.active.income {
  background: #10b981;
  border-color: #10b981;
  color: white;
}

.type-btn.active.expense {
  background: #ef4444;
  border-color: #ef4444;
  color: white;
}

.type-icon {
  width: 20px;
  height: 20px;
  fill: currentColor;
}

/* 分类选择 */
.category-section {
  background: white;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.manage-categories {
  font-size: 14px;
  color: #667eea;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.manage-categories:hover {
  background: #f1f5f9;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 16px;
}

.category-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.category-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-color: #cbd5e1;
}

.category-item.active {
  border-color: #667eea;
  background: #f0f7ff;
}

.category-item.add-new {
  border-style: dashed;
  border-color: #cbd5e1;
  color: #64748b;
}

.category-item.add-new:hover {
  border-color: #667eea;
  color: #667eea;
}

.category-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.category-name {
  font-size: 12px;
  color: #475569;
  font-weight: 500;
  text-align: center;
}

/* 详细信息 */
.details-section {
  background: white;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.details-form {
  display: grid;
  gap: 20px;
}

.form-group {
  display: grid;
  gap: 8px;
}

.form-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #475569;
  font-weight: 500;
}

.label-icon {
  width: 18px;
  height: 18px;
  fill: #64748b;
}

.form-input, .form-textarea {
  padding: 12px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 16px;
  transition: all 0.3s ease;
  outline: none;
  font-family: inherit;
}

.form-input:focus, .form-textarea:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-textarea {
  resize: vertical;
  min-height: 80px;
}

/* 支付方式 */
.payment-methods {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
  gap: 12px;
}

.payment-method {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.payment-method:hover {
  border-color: #cbd5e1;
  transform: translateY(-2px);
}

.payment-method.active {
  border-color: #667eea;
  background: #f0f7ff;
}

.method-icon {
  font-size: 20px;
}

.method-name {
  font-size: 12px;
  color: #475569;
}

/* 常用分类面板 */
.quick-categories-panel {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  border-radius: 16px 16px 0 0;
  box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #e2e8f0;
}

.panel-header h4 {
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.panel-close {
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

.panel-close:hover {
  background: #fee;
  color: #ef4444;
}

.quick-categories {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
  gap: 16px;
  padding: 20px 24px;
  max-height: 300px;
  overflow-y: auto;
}

.quick-category {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.quick-category:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-color: #cbd5e1;
}

.quick-category-icon {
  font-size: 24px;
}

.quick-category-name {
  font-size: 12px;
  color: #475569;
  font-weight: 500;
  text-align: center;
}

/* 历史记录面板 */
.history-panel {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  z-index: 2000;
  backdrop-filter: blur(4px);
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.history-list {
  flex: 1;
  background: white;
  border-radius: 16px 16px 0 0;
  padding: 20px 24px;
  overflow-y: auto;
  animation: slideUp 0.3s ease;
}

.empty-history {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  text-align: center;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
  opacity: 0.3;
}

.empty-history p {
  color: #94a3b8;
  font-size: 16px;
}

.history-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-bottom: 1px solid #f1f5f9;
  cursor: pointer;
  transition: all 0.3s ease;
}

.history-item:hover {
  background: #f8fafc;
}

.history-item:last-child {
  border-bottom: none;
}

.history-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  flex-shrink: 0;
}

.history-icon.income {
  background: #d1fae5;
  color: #10b981;
}

.history-icon.expense {
  background: #fee2e2;
  color: #ef4444;
}

.history-details {
  flex: 1;
  min-width: 0;
}

.history-category {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 4px;
}

.history-note {
  font-size: 13px;
  color: #64748b;
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.history-time {
  font-size: 11px;
  color: #94a3b8;
}

.history-amount {
  font-size: 16px;
  font-weight: 600;
}

.history-amount.income {
  color: #10b981;
}

.history-amount.expense {
  color: #ef4444;
}

/* 操作按钮 */
.action-section {
  display: flex;
  gap: 16px;
  margin-top: 32px;
}

.action-section .action-btn {
  flex: 1;
  padding: 18px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
}

.action-btn.save {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.action-btn.save:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
}

.action-btn.save:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.action-btn.delete {
  background: #fee;
  color: #ef4444;
  border: 2px solid #fecaca;
}

.action-btn.delete:hover {
  background: #fecaca;
}

.action-btn.cancel {
  background: white;
  color: #64748b;
  border: 2px solid #e2e8f0;
}

.action-btn.cancel:hover {
  background: #f1f5f9;
  border-color: #cbd5e1;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .record-main {
    padding: 16px;
  }
  
  .amount-display {
    padding: 16px 24px;
  }
  
  .amount-input {
    font-size: 36px;
    width: 150px;
  }
  
  .categories-grid {
    grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
  }
  
  .payment-methods {
    grid-template-columns: repeat(auto-fill, minmax(70px, 1fr));
  }
  
  .type-toggle {
    flex-direction: column;
    align-items: center;
  }
  
  .type-btn {
    width: 100%;
    max-width: 200px;
  }
  
  .action-section {
    flex-direction: column;
  }
}

@media (max-width: 480px) {
  .header-container {
    padding: 16px;
  }
  
  .header-title h1 {
    font-size: 20px;
  }
  
  .amount-input {
    font-size: 28px;
    width: 120px;
  }
  
  .amount-prefix {
    font-size: 24px;
  }
  
  .amount-suffix {
    font-size: 20px;
  }
}
</style>