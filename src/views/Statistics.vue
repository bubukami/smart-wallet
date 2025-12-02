<template>
  <div id="statistics-page">
    <!-- 导航栏 -->
    <header class="stats-header">
      <div class="header-container">
        <!-- 返回按钮 -->
        <button class="back-btn" @click="goBack">
          <svg class="back-icon" viewBox="0 0 24 24">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
          </svg>
        </button>
        
        <!-- 标题 -->
        <div class="header-title">
          <h1>统计分析</h1>
          <p class="header-subtitle">深入了解您的财务状况</p>
        </div>
        
        <!-- 导出按钮 -->
        <div class="header-actions">
          <button class="export-btn" @click="exportData">
            <svg class="export-icon" viewBox="0 0 24 24">
              <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
            </svg>
            导出数据
          </button>
        </div>
      </div>
    </header>

    <!-- 时间筛选 -->
    <div class="time-filters">
      <div class="filter-container">
        <button 
          v-for="period in timePeriods" 
          :key="period.id"
          class="period-btn"
          :class="{ active: selectedPeriod === period.id }"
          @click="selectPeriod(period.id)"
        >
          {{ period.name }}
        </button>
      </div>
      <div class="date-range" v-if="showDateRange">
        <input 
          type="date" 
          v-model="startDate" 
          class="date-input"
          @change="updateDateRange"
        >
        <span class="date-separator">至</span>
        <input 
          type="date" 
          v-model="endDate" 
          class="date-input"
          @change="updateDateRange"
        >
      </div>
    </div>

    <!-- 主内容区 -->
    <main class="stats-main">
      <!-- 数据概览 -->
      <div class="stats-overview">
        <div class="overview-cards">
          <div class="overview-card total-income">
            <div class="card-header">
              <div class="card-icon">💰</div>
              <span class="card-label">总收入</span>
            </div>
            <div class="card-amount">¥{{ formatNumber(stats.totalIncome) }}</div>
            <div class="card-change" :class="{ positive: stats.incomeChange >= 0, negative: stats.incomeChange < 0 }">
              <span v-if="stats.incomeChange >= 0">+</span>{{ formatNumber(stats.incomeChange) }}
              <span class="change-label">较上月</span>
            </div>
          </div>

          <div class="overview-card total-expense">
            <div class="card-header">
              <div class="card-icon">📊</div>
              <span class="card-label">总支出</span>
            </div>
            <div class="card-amount">¥{{ formatNumber(stats.totalExpense) }}</div>
            <div class="card-change" :class="{ positive: stats.expenseChange >= 0, negative: stats.expenseChange < 0 }">
              <span v-if="stats.expenseChange >= 0">+</span>{{ formatNumber(stats.expenseChange) }}
              <span class="change-label">较上月</span>
            </div>
          </div>

          <div class="overview-card net-income">
            <div class="card-header">
              <div class="card-icon">📈</div>
              <span class="card-label">净收入</span>
            </div>
            <div class="card-amount">¥{{ formatNumber(stats.netIncome) }}</div>
            <div class="card-change" :class="{ positive: stats.netIncomeChange >= 0, negative: stats.netIncomeChange < 0 }">
              <span v-if="stats.netIncomeChange >= 0">+</span>{{ formatNumber(stats.netIncomeChange) }}
              <span class="change-label">较上月</span>
            </div>
          </div>

          <div class="overview-card avg-daily">
            <div class="card-header">
              <div class="card-icon">📅</div>
              <span class="card-label">日均支出</span>
            </div>
            <div class="card-amount">¥{{ formatNumber(stats.avgDailyExpense) }}</div>
            <div class="card-description">共{{ stats.totalDays }}天</div>
          </div>
        </div>
      </div>

      <!-- 收支对比 -->
      <div class="section-card">
        <div class="section-header">
          <h2>收支对比</h2>
          <div class="section-actions">
            <button 
              v-for="type in ['income', 'expense', 'all']" 
              :key="type"
              class="type-btn"
              :class="{ active: chartType === type }"
              @click="chartType = type"
            >
              {{ { income: '收入', expense: '支出', all: '全部' }[type] }}
            </button>
          </div>
        </div>
        <div class="chart-container">
          <div class="bar-chart" ref="barChart">
            <div 
              v-for="(item, index) in monthlyData" 
              :key="index"
              class="bar-group"
            >
              <div class="bar-label">{{ item.month }}</div>
              <div class="bars">
                <div 
                  v-if="chartType !== 'expense'"
                  class="bar income-bar"
                  :style="{ height: `${getBarHeight(item.income, 'income')}%` }"
                  :title="`收入: ¥${formatNumber(item.income)}`"
                >
                  <div class="bar-value">¥{{ formatNumber(item.income) }}</div>
                </div>
                <div 
                  v-if="chartType !== 'income'"
                  class="bar expense-bar"
                  :style="{ height: `${getBarHeight(item.expense, 'expense')}%` }"
                  :title="`支出: ¥${formatNumber(item.expense)}`"
                >
                  <div class="bar-value">¥{{ formatNumber(item.expense) }}</div>
                </div>
              </div>
            </div>
          </div>
          <div class="chart-legend">
            <div class="legend-item" v-if="chartType !== 'expense'">
              <div class="legend-color income"></div>
              <span>收入</span>
            </div>
            <div class="legend-item" v-if="chartType !== 'income'">
              <div class="legend-color expense"></div>
              <span>支出</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 消费分类 -->
      <div class="section-card">
        <div class="section-header">
          <h2>消费分类</h2>
          <div class="section-actions">
            <select v-model="categoryView" class="view-select">
              <option value="chart">图表</option>
              <option value="list">列表</option>
            </select>
          </div>
        </div>
        <div class="category-content">
          <div v-if="categoryView === 'chart'" class="pie-chart-container">
            <div class="pie-chart" ref="pieChart">
              <svg width="200" height="200" viewBox="0 0 200 200">
                <circle 
                  cx="100" 
                  cy="100" 
                  r="90" 
                  fill="none" 
                  stroke="#f0f0f0" 
                  stroke-width="20"
                />
                <circle 
                  v-for="(slice, index) in pieSlices" 
                  :key="index"
                  cx="100" 
                  cy="100" 
                  r="90" 
                  fill="none" 
                  :stroke="slice.color"
                  stroke-width="20"
                  :stroke-dasharray="slice.dashArray"
                  :stroke-dashoffset="slice.dashOffset"
                  transform="rotate(-90 100 100)"
                />
              </svg>
              <div class="pie-center">
                <div class="center-amount">¥{{ formatNumber(stats.totalExpense) }}</div>
                <div class="center-label">总支出</div>
              </div>
            </div>
            <div class="category-legend">
              <div 
                v-for="category in categoryData" 
                :key="category.name"
                class="legend-item"
                @click="highlightCategory = highlightCategory === category.name ? null : category.name"
                :class="{ active: highlightCategory === category.name }"
              >
                <div class="legend-color" :style="{ backgroundColor: category.color }"></div>
                <div class="legend-info">
                  <div class="legend-name">{{ category.name }}</div>
                  <div class="legend-percentage">{{ category.percentage }}%</div>
                </div>
                <div class="legend-amount">¥{{ formatNumber(category.amount) }}</div>
              </div>
            </div>
          </div>
          <div v-else class="category-list">
            <table class="category-table">
              <thead>
                <tr>
                  <th>分类</th>
                  <th>金额</th>
                  <th>占比</th>
                  <th>趋势</th>
                </tr>
              </thead>
              <tbody>
                <tr 
                  v-for="category in categoryData" 
                  :key="category.name"
                  @click="highlightCategory = highlightCategory === category.name ? null : category.name"
                  :class="{ active: highlightCategory === category.name }"
                >
                  <td class="category-cell">
                    <div class="category-badge" :style="{ backgroundColor: category.color }"></div>
                    {{ category.name }}
                  </td>
                  <td class="amount-cell">¥{{ formatNumber(category.amount) }}</td>
                  <td class="percentage-cell">
                    <div class="percentage-bar">
                      <div 
                        class="percentage-fill" 
                        :style="{ 
                          width: `${category.percentage}%`,
                          backgroundColor: category.color
                        }"
                      ></div>
                      <span class="percentage-text">{{ category.percentage }}%</span>
                    </div>
                  </td>
                  <td class="trend-cell">
                    <span 
                      class="trend" 
                      :class="{ up: category.trend > 0, down: category.trend < 0 }"
                    >
                      {{ category.trend > 0 ? '↗' : '↘' }}
                      {{ Math.abs(category.trend) }}%
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- 收入来源 -->
      <div class="section-card" v-if="incomeData.length > 0">
        <div class="section-header">
          <h2>收入来源</h2>
        </div>
        <div class="income-content">
          <div class="income-list">
            <div 
              v-for="source in incomeData" 
              :key="source.name"
              class="income-item"
            >
              <div class="income-info">
                <div class="income-name">{{ source.name }}</div>
                <div class="income-percentage">{{ source.percentage }}%</div>
              </div>
              <div class="income-bar">
                <div 
                  class="income-fill" 
                  :style="{ 
                    width: `${source.percentage}%`,
                    backgroundColor: source.color
                  }"
                ></div>
              </div>
              <div class="income-amount">¥{{ formatNumber(source.amount) }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 趋势分析 -->
      <div class="section-card">
        <div class="section-header">
          <h2>趋势分析</h2>
          <div class="section-actions">
            <select v-model="trendType" class="view-select">
              <option value="monthly">月度趋势</option>
              <option value="weekly">周度趋势</option>
              <option value="daily">每日趋势</option>
            </select>
          </div>
        </div>
        <div class="trend-content">
          <div class="trend-chart">
            <div class="trend-grid">
              <div 
                v-for="(line, index) in 5" 
                :key="'line-' + index"
                class="grid-line"
                :style="{ bottom: `${index * 25}%` }"
              ></div>
            </div>
            <div class="trend-lines">
              <div 
                v-for="(point, index) in trendPoints" 
                :key="index"
                class="trend-point"
                :style="{
                  left: `${index * (100 / (trendPoints.length - 1))}%`,
                  bottom: `${getTrendPointHeight(point.value)}%`
                }"
                :title="`${point.date}: ¥${formatNumber(point.value)}`"
              ></div>
              <svg class="trend-line" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path 
                  :d="trendPath" 
                  fill="none" 
                  stroke="#667eea" 
                  stroke-width="2"
                />
              </svg>
            </div>
            <div class="trend-labels">
              <div 
                v-for="(point, index) in trendLabels" 
                :key="index"
                class="trend-label"
                :style="{ left: `${index * (100 / (trendLabels.length - 1))}%` }"
              >
                {{ point }}
              </div>
            </div>
          </div>
          <div class="trend-stats">
            <div class="trend-stat">
              <div class="stat-label">平均 {{ trendType === 'monthly' ? '月' : trendType === 'weekly' ? '周' : '日' }}支出</div>
              <div class="stat-value">¥{{ formatNumber(trendStats.avgValue) }}</div>
            </div>
            <div class="trend-stat">
              <div class="stat-label">最高支出</div>
              <div class="stat-value">¥{{ formatNumber(trendStats.maxValue) }}</div>
              <div class="stat-date">{{ trendStats.maxDate }}</div>
            </div>
            <div class="trend-stat">
              <div class="stat-label">最低支出</div>
              <div class="stat-value">¥{{ formatNumber(trendStats.minValue) }}</div>
              <div class="stat-date">{{ trendStats.minDate }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 分析报告 -->
      <div class="section-card">
        <div class="section-header">
          <h2>分析报告</h2>
          <button class="generate-btn" @click="generateReport">生成报告</button>
        </div>
        <div class="report-content">
          <div v-if="analysisReport" class="report-text">
            <h3>财务健康分析</h3>
            <p v-html="analysisReport"></p>
            
            <div class="report-insights">
              <h4>关键洞察</h4>
              <ul>
                <li v-for="insight in keyInsights" :key="insight">{{ insight }}</li>
              </ul>
            </div>

            <div class="report-suggestions">
              <h4>优化建议</h4>
              <ul>
                <li v-for="suggestion in suggestions" :key="suggestion">{{ suggestion }}</li>
              </ul>
            </div>
          </div>
          <div v-else class="report-empty">
            <div class="empty-icon">📊</div>
            <p>点击"生成报告"获取详细分析</p>
          </div>
        </div>
      </div>
    </main>

    <!-- 加载状态 -->
    <div v-if="isLoading" class="loading-overlay">
      <div class="loading-spinner"></div>
      <p>正在分析数据...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { inject } from 'vue'

const router = useRouter()
const showNotification = inject('showNotification')

// 时间筛选
const timePeriods = [
  { id: 'week', name: '本周' },
  { id: 'month', name: '本月' },
  { id: 'quarter', name: '本季' },
  { id: 'year', name: '今年' },
  { id: 'custom', name: '自定义' }
]

const selectedPeriod = ref('month')
const startDate = ref('')
const endDate = ref('')
const showDateRange = ref(false)

// 图表类型
const chartType = ref('all')
const categoryView = ref('chart')
const highlightCategory = ref(null)
const trendType = ref('monthly')

// 数据
const stats = reactive({
  totalIncome: 0,
  totalExpense: 0,
  netIncome: 0,
  incomeChange: 0,
  expenseChange: 0,
  netIncomeChange: 0,
  avgDailyExpense: 0,
  totalDays: 0
})

const monthlyData = ref([])
const categoryData = ref([])
const incomeData = ref([])
const trendPoints = ref([])
const trendLabels = ref([])
const trendStats = reactive({
  avgValue: 0,
  maxValue: 0,
  maxDate: '',
  minValue: 0,
  minDate: ''
})

const analysisReport = ref('')
const keyInsights = ref([])
const suggestions = ref([])
const isLoading = ref(false)

// 计算属性
const pieSlices = computed(() => {
  const total = categoryData.value.reduce((sum, cat) => sum + cat.amount, 0)
  let accumulated = 0
  
  return categoryData.value.map(category => {
    const percentage = (category.amount / total) * 100
    const slice = {
      color: category.color,
      dashArray: `${percentage} ${100 - percentage}`,
      dashOffset: 100 - accumulated
    }
    accumulated += percentage
    return slice
  })
})

const trendPath = computed(() => {
  if (trendPoints.value.length < 2) return ''
  
  const points = trendPoints.value.map((point, index) => {
    const x = index * (100 / (trendPoints.value.length - 1))
    const y = 100 - getTrendPointHeight(point.value)
    return `${x},${y}`
  })
  
  return `M${points.join(' L')}`
})

// 方法
const goBack = () => {
  router.push('/home')
}

const formatNumber = (num) => {
  const n = parseFloat(num) || 0
  return n.toLocaleString('zh-CN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })
}

const selectPeriod = (period) => {
  selectedPeriod.value = period
  showDateRange.value = period === 'custom'
  loadStatistics()
}

const updateDateRange = () => {
  if (startDate.value && endDate.value) {
    loadStatistics()
  }
}

const getBarHeight = (value, type) => {
  const maxIncome = Math.max(...monthlyData.value.map(item => item.income))
  const maxExpense = Math.max(...monthlyData.value.map(item => item.expense))
  const maxValue = chartType.value === 'all' ? Math.max(maxIncome, maxExpense) : 
                   chartType.value === 'income' ? maxIncome : maxExpense
  
  if (maxValue === 0) return 0
  return (value / maxValue) * 80
}

const getTrendPointHeight = (value) => {
  const maxValue = Math.max(...trendPoints.value.map(p => p.value))
  const minValue = Math.min(...trendPoints.value.map(p => p.value))
  const range = maxValue - minValue
  
  if (range === 0) return 50
  return ((value - minValue) / range) * 80 + 10
}

const generateReport = () => {
  isLoading.value = true
  
  // 模拟生成报告
  setTimeout(() => {
    const report = `
      <p>您的财务状况总体${stats.netIncome > 0 ? '健康' : '需要关注'}。在${getPeriodText()}内：</p>
      <ul>
        <li>总收入：¥${formatNumber(stats.totalIncome)}</li>
        <li>总支出：¥${formatNumber(stats.totalExpense)}</li>
        <li>净收入：¥${formatNumber(stats.netIncome)}</li>
      </ul>
      <p>${stats.netIncome > 0 ? '恭喜您保持正向现金流！' : '支出超过收入，建议调整消费习惯。'}</p>
    `
    
    analysisReport.value = report
    
    keyInsights.value = [
      `最大的消费类别是：${categoryData.value[0]?.name || '无'}，占比${categoryData.value[0]?.percentage || 0}%`,
      `日均支出为¥${formatNumber(stats.avgDailyExpense)}`,
      stats.incomeChange > 0 ? `收入较上月增长${formatNumber(stats.incomeChange)}元` : `收入较上月减少${formatNumber(Math.abs(stats.incomeChange))}元`
    ]
    
    suggestions.value = [
      '建议为占比超过30%的消费类别设置预算限制',
      '尝试将净收入的20%用于储蓄或投资',
      '考虑使用自动记账功能减少手动记录的工作量'
    ]
    
    isLoading.value = false
    showNotification('分析报告生成成功', 'success')
  }, 1500)
}

const getPeriodText = () => {
  const texts = {
    week: '本周',
    month: '本月',
    quarter: '本季',
    year: '今年',
    custom: '所选时间段'
  }
  return texts[selectedPeriod.value] || '本月'
}

const exportData = () => {
  const data = {
    period: selectedPeriod.value,
    dateRange: { start: startDate.value, end: endDate.value },
    statistics: { ...stats },
    categories: categoryData.value,
    monthlyData: monthlyData.value
  }
  
  const dataStr = JSON.stringify(data, null, 2)
  const dataBlob = new Blob([dataStr], { type: 'application/json' })
  const url = URL.createObjectURL(dataBlob)
  
  const a = document.createElement('a')
  a.href = url
  a.download = `SmartWallet_统计_${new Date().toISOString().split('T')[0]}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
  
  showNotification('数据导出成功', 'success')
}

const loadStatistics = () => {
  isLoading.value = true
  
  // 从localStorage加载交易记录
  const savedRecords = localStorage.getItem('smartWallet_recordHistory')
  let allRecords = []
  
  if (savedRecords) {
    allRecords = JSON.parse(savedRecords)
  }
  
  // 根据时间筛选过滤记录
  const filteredRecords = filterRecordsByPeriod(allRecords)
  
  // 计算统计数据
  calculateStats(filteredRecords)
  
  // 生成月度数据
  generateMonthlyData(filteredRecords)
  
  // 生成分类数据
  generateCategoryData(filteredRecords)
  
  // 生成收入数据
  generateIncomeData(filteredRecords)
  
  // 生成趋势数据
  generateTrendData(filteredRecords)
  
  isLoading.value = false
}

const filterRecordsByPeriod = (records) => {
  const now = new Date()
  let start, end
  
  switch (selectedPeriod.value) {
    case 'week':
      start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay())
      end = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() + 6)
      break
    case 'month':
      start = new Date(now.getFullYear(), now.getMonth(), 1)
      end = new Date(now.getFullYear(), now.getMonth() + 1, 0)
      break
    case 'quarter':
      const quarter = Math.floor(now.getMonth() / 3)
      start = new Date(now.getFullYear(), quarter * 3, 1)
      end = new Date(now.getFullYear(), quarter * 3 + 3, 0)
      break
    case 'year':
      start = new Date(now.getFullYear(), 0, 1)
      end = new Date(now.getFullYear(), 11, 31)
      break
    case 'custom':
      start = new Date(startDate.value)
      end = new Date(endDate.value)
      break
    default:
      start = new Date(now.getFullYear(), now.getMonth(), 1)
      end = new Date(now.getFullYear(), now.getMonth() + 1, 0)
  }
  
  return records.filter(record => {
    const recordDate = new Date(record.date)
    return recordDate >= start && recordDate <= end
  })
}

const calculateStats = (records) => {
  const totalIncome = records
    .filter(r => r.type === 'income')
    .reduce((sum, r) => sum + (r.amount || 0), 0)
  
  const totalExpense = records
    .filter(r => r.type === 'expense')
    .reduce((sum, r) => sum + (r.amount || 0), 0)
  
  const netIncome = totalIncome - totalExpense
  
  // 计算变化率（简单模拟）
  const prevIncome = totalIncome * 0.9
  const prevExpense = totalExpense * 0.85
  const prevNetIncome = prevIncome - prevExpense
  
  const days = Math.max(
    new Set(records.map(r => r.date)).size,
    1
  )
  
  Object.assign(stats, {
    totalIncome,
    totalExpense,
    netIncome,
    incomeChange: totalIncome - prevIncome,
    expenseChange: totalExpense - prevExpense,
    netIncomeChange: netIncome - prevNetIncome,
    avgDailyExpense: totalExpense / days,
    totalDays: days
  })
}

const generateMonthlyData = (records) => {
  const months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
  const currentMonth = new Date().getMonth()
  
  monthlyData.value = months.slice(0, currentMonth + 1).map((month, index) => {
    const monthIncome = records
      .filter(r => r.type === 'income' && new Date(r.date).getMonth() === index)
      .reduce((sum, r) => sum + (r.amount || 0), 0)
    
    const monthExpense = records
      .filter(r => r.type === 'expense' && new Date(r.date).getMonth() === index)
      .reduce((sum, r) => sum + (r.amount || 0), 0)
    
    return {
      month,
      income: monthIncome,
      expense: monthExpense
    }
  })
}

const generateCategoryData = (records) => {
  const expenseRecords = records.filter(r => r.type === 'expense')
  const categoryMap = {}
  
  expenseRecords.forEach(record => {
    const category = record.categoryName || '其他'
    if (!categoryMap[category]) {
      categoryMap[category] = {
        name: category,
        amount: 0,
        color: getRandomColor()
      }
    }
    categoryMap[category].amount += record.amount || 0
  })
  
  const totalExpense = stats.totalExpense
  const categories = Object.values(categoryMap)
    .map(cat => ({
      ...cat,
      percentage: totalExpense > 0 ? Math.round((cat.amount / totalExpense) * 100) : 0,
      trend: Math.random() * 20 - 10 // 模拟趋势数据
    }))
    .sort((a, b) => b.amount - a.amount)
  
  categoryData.value = categories
}

const generateIncomeData = (records) => {
  const incomeRecords = records.filter(r => r.type === 'income')
  const sourceMap = {}
  
  incomeRecords.forEach(record => {
    const source = record.categoryName || '其他收入'
    if (!sourceMap[source]) {
      sourceMap[source] = {
        name: source,
        amount: 0,
        color: getRandomColor('#10B981') // 绿色系
      }
    }
    sourceMap[source].amount += record.amount || 0
  })
  
  const totalIncome = stats.totalIncome
  const sources = Object.values(sourceMap)
    .map(source => ({
      ...source,
      percentage: totalIncome > 0 ? Math.round((source.amount / totalIncome) * 100) : 0
    }))
    .sort((a, b) => b.amount - a.amount)
  
  incomeData.value = sources
}

const generateTrendData = (records) => {
  // 根据趋势类型生成数据点
  const points = []
  const labels = []
  
  if (trendType.value === 'monthly') {
    // 生成过去6个月的数据
    const now = new Date()
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const month = date.getMonth() + 1
      const year = date.getFullYear()
      
      const monthlyExpense = records
        .filter(r => r.type === 'expense' && 
          new Date(r.date).getMonth() === date.getMonth() &&
          new Date(r.date).getFullYear() === date.getFullYear())
        .reduce((sum, r) => sum + (r.amount || 0), 0)
      
      points.push({
        date: `${year}-${month}`,
        value: monthlyExpense
      })
      
      labels.push(`${month}月`)
    }
  } else if (trendType.value === 'weekly') {
    // 生成过去8周的数据
    const now = new Date()
    for (let i = 7; i >= 0; i--) {
      const startOfWeek = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay() - i * 7)
      const endOfWeek = new Date(startOfWeek.getFullYear(), startOfWeek.getMonth(), startOfWeek.getDate() + 6)
      
      const weeklyExpense = records
        .filter(r => r.type === 'expense')
        .filter(r => {
          const recordDate = new Date(r.date)
          return recordDate >= startOfWeek && recordDate <= endOfWeek
        })
        .reduce((sum, r) => sum + (r.amount || 0), 0)
      
      points.push({
        date: `第${Math.ceil((startOfWeek.getDate()) / 7)}周`,
        value: weeklyExpense
      })
      
      labels.push(`W${Math.ceil((startOfWeek.getDate()) / 7)}`)
    }
  } else {
    // 生成过去14天的数据
    const now = new Date()
    for (let i = 13; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i)
      
      const dailyExpense = records
        .filter(r => r.type === 'expense' && 
          new Date(r.date).toDateString() === date.toDateString())
        .reduce((sum, r) => sum + (r.amount || 0), 0)
      
      points.push({
        date: date.toLocaleDateString('zh-CN'),
        value: dailyExpense
      })
      
      labels.push(`${date.getDate()}`)
    }
  }
  
  trendPoints.value = points
  
  // 简化标签显示
  if (labels.length > 6) {
    trendLabels.value = labels.map((label, index) => 
      index % 2 === 0 || index === labels.length - 1 ? label : ''
    )
  } else {
    trendLabels.value = labels
  }
  
  // 计算趋势统计
  const values = points.map(p => p.value)
  trendStats.avgValue = values.reduce((a, b) => a + b, 0) / values.length || 0
  trendStats.maxValue = Math.max(...values)
  trendStats.maxDate = points.find(p => p.value === trendStats.maxValue)?.date || ''
  trendStats.minValue = Math.min(...values)
  trendStats.minDate = points.find(p => p.value === trendStats.minValue)?.date || ''
}

const getRandomColor = (baseColor = null) => {
  const colors = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
    '#DDA0DD', '#87CEEB', '#FFA07A', '#98D8C8', '#F7DC6F',
    '#BB8FCE', '#85C1E9', '#F9E79F', '#A9DFBF', '#F5CBA7'
  ]
  
  if (baseColor) {
    // 生成相近的颜色
    const base = parseInt(baseColor.slice(1), 16)
    const r = (base >> 16) & 0xFF
    const g = (base >> 8) & 0xFF
    const b = base & 0xFF
    
    const variation = 30
    const newR = Math.min(255, Math.max(0, r + Math.random() * variation - variation/2))
    const newG = Math.min(255, Math.max(0, g + Math.random() * variation - variation/2))
    const newB = Math.min(255, Math.max(0, b + Math.random() * variation - variation/2))
    
    return `#${Math.round(newR).toString(16).padStart(2, '0')}${Math.round(newG).toString(16).padStart(2, '0')}${Math.round(newB).toString(16).padStart(2, '0')}`
  }
  
  return colors[Math.floor(Math.random() * colors.length)]
}

// 监听趋势类型变化
watch(trendType, () => {
  loadStatistics()
})

// 初始化
onMounted(() => {
  // 设置默认日期范围
  const today = new Date()
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1)
  startDate.value = firstDay.toISOString().split('T')[0]
  endDate.value = today.toISOString().split('T')[0]
  
  loadStatistics()
})
</script>

<style scoped>
/* 基础样式 */
#statistics-page {
  min-height: 100vh;
  background: #f8fafc;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* 头部样式 */
.stats-header {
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

.export-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  background: #f1f5f9;
  border: none;
  border-radius: 8px;
  color: #475569;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.export-btn:hover {
  background: #e2e8f0;
  color: #1e293b;
}

.export-icon {
  width: 18px;
  height: 18px;
  fill: currentColor;
}

/* 时间筛选 */
.time-filters {
  background: white;
  border-bottom: 1px solid #e2e8f0;
  padding: 16px 24px;
}

.filter-container {
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-bottom: 16px;
}

.period-btn {
  padding: 8px 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  color: #475569;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.period-btn:hover {
  background: #f1f5f9;
  border-color: #cbd5e1;
}

.period-btn.active {
  background: #667eea;
  border-color: #667eea;
  color: white;
}

.date-range {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.date-input {
  padding: 8px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14px;
  color: #475569;
}

.date-separator {
  color: #64748b;
  font-size: 14px;
}

/* 主内容区 */
.stats-main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
  display: grid;
  gap: 24px;
}

/* 数据概览 */
.stats-overview {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.overview-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.overview-card {
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}

.overview-card.total-income {
  border-color: #10b981;
  background: #f0fdf4;
}

.overview-card.total-expense {
  border-color: #ef4444;
  background: #fef2f2;
}

.overview-card.net-income {
  border-color: #3b82f6;
  background: #eff6ff;
}

.overview-card.avg-daily {
  border-color: #f59e0b;
  background: #fffbeb;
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

.card-change {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  font-weight: 500;
}

.card-change.positive {
  color: #10b981;
}

.card-change.negative {
  color: #ef4444;
}

.change-label {
  color: #94a3b8;
  font-weight: normal;
}

.card-description {
  font-size: 14px;
  color: #94a3b8;
  margin-top: 4px;
}

/* 区域卡片 */
.section-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.section-header h2 {
  font-size: 20px;
  font-weight: 600;
  color: #1e293b;
  margin: 0;
}

.section-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.type-btn {
  padding: 6px 12px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  color: #475569;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.type-btn:hover {
  background: #f1f5f9;
}

.type-btn.active {
  background: #667eea;
  border-color: #667eea;
  color: white;
}

.view-select {
  padding: 6px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: white;
  color: #475569;
  font-size: 14px;
  cursor: pointer;
}

.generate-btn {
  padding: 8px 16px;
  background: #667eea;
  border: none;
  border-radius: 8px;
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.generate-btn:hover {
  background: #5a67d8;
  transform: translateY(-1px);
}

/* 收支对比图表 */
.chart-container {
  margin-top: 20px;
}

.bar-chart {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  height: 300px;
  padding: 20px 0;
  border-bottom: 1px solid #e2e8f0;
}

.bar-group {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
}

.bar-label {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 8px;
}

.bars {
  display: flex;
  gap: 4px;
  align-items: flex-end;
  height: calc(100% - 24px);
}

.bar {
  position: relative;
  width: 40px;
  border-radius: 4px 4px 0 0;
  transition: all 0.3s ease;
}

.bar:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

.income-bar {
  background: linear-gradient(to top, #10b981, #34d399);
}

.expense-bar {
  background: linear-gradient(to top, #ef4444, #f87171);
}

.bar-value {
  position: absolute;
  top: -24px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 11px;
  color: #475569;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.bar:hover .bar-value {
  opacity: 1;
}

.chart-legend {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 20px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #475569;
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 2px;
}

.legend-color.income {
  background: #10b981;
}

.legend-color.expense {
  background: #ef4444;
}

/* 消费分类 */
.category-content {
  margin-top: 20px;
}

.pie-chart-container {
  display: flex;
  align-items: center;
  gap: 40px;
}

.pie-chart {
  position: relative;
  width: 200px;
  height: 200px;
  flex-shrink: 0;
}

.pie-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.center-amount {
  font-size: 20px;
  font-weight: 700;
  color: #1e293b;
}

.center-label {
  font-size: 12px;
  color: #64748b;
  margin-top: 4px;
}

.category-legend {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 300px;
  overflow-y: auto;
}

.category-legend .legend-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.category-legend .legend-item:hover {
  background: #f8fafc;
}

.category-legend .legend-item.active {
  background: #f0f7ff;
  border: 1px solid #667eea;
}

.legend-color {
  width: 20px;
  height: 20px;
  border-radius: 4px;
  flex-shrink: 0;
}

.legend-info {
  flex: 1;
  min-width: 0;
}

.legend-name {
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
  margin-bottom: 2px;
}

.legend-percentage {
  font-size: 12px;
  color: #64748b;
}

.legend-amount {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  flex-shrink: 0;
}

/* 分类列表 */
.category-list {
  margin-top: 20px;
}

.category-table {
  width: 100%;
  border-collapse: collapse;
}

.category-table th {
  padding: 12px 16px;
  text-align: left;
  font-size: 14px;
  font-weight: 600;
  color: #475569;
  border-bottom: 2px solid #e2e8f0;
}

.category-table td {
  padding: 12px 16px;
  border-bottom: 1px solid #f1f5f9;
  font-size: 14px;
}

.category-table tr {
  cursor: pointer;
  transition: all 0.3s ease;
}

.category-table tr:hover {
  background: #f8fafc;
}

.category-table tr.active {
  background: #f0f7ff;
}

.category-cell {
  display: flex;
  align-items: center;
  gap: 12px;
}

.category-badge {
  width: 12px;
  height: 12px;
  border-radius: 2px;
  flex-shrink: 0;
}

.amount-cell {
  font-weight: 600;
  color: #1e293b;
}

.percentage-cell {
  min-width: 120px;
}

.percentage-bar {
  position: relative;
  height: 24px;
  background: #f1f5f9;
  border-radius: 12px;
  overflow: hidden;
}

.percentage-fill {
  position: absolute;
  top: 0;
  left: 0;
  height: 100%;
  border-radius: 12px;
}

.percentage-text {
  position: absolute;
  top: 50%;
  left: 8px;
  transform: translateY(-50%);
  font-size: 11px;
  color: white;
  font-weight: 600;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

.trend-cell {
  text-align: right;
}

.trend {
  font-size: 12px;
  font-weight: 500;
  padding: 4px 8px;
  border-radius: 4px;
}

.trend.up {
  color: #10b981;
  background: #f0fdf4;
}

.trend.down {
  color: #ef4444;
  background: #fef2f2;
}

/* 收入来源 */
.income-content {
  margin-top: 20px;
}

.income-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.income-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px;
  border-radius: 8px;
  background: #f8fafc;
  transition: all 0.3s ease;
}

.income-item:hover {
  background: #f1f5f9;
}

.income-info {
  flex: 1;
  min-width: 0;
}

.income-name {
  font-size: 14px;
  font-weight: 500;
  color: #1e293b;
  margin-bottom: 2px;
}

.income-percentage {
  font-size: 12px;
  color: #64748b;
}

.income-bar {
  flex: 2;
  height: 20px;
  background: #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
}

.income-fill {
  height: 100%;
  border-radius: 10px;
  transition: width 0.3s ease;
}

.income-amount {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  min-width: 80px;
  text-align: right;
}

/* 趋势分析 */
.trend-content {
  margin-top: 20px;
}

.trend-chart {
  position: relative;
  height: 200px;
  margin-bottom: 40px;
}

.trend-grid {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.grid-line {
  position: absolute;
  left: 0;
  right: 0;
  height: 1px;
  background: #f1f5f9;
}

.trend-lines {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.trend-point {
  position: absolute;
  width: 8px;
  height: 8px;
  background: #667eea;
  border-radius: 50%;
  transform: translate(-50%, 50%);
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 2;
}

.trend-point:hover {
  width: 12px;
  height: 12px;
  background: #5a67d8;
}

.trend-line {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.trend-labels {
  position: absolute;
  bottom: -30px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
}

.trend-label {
  font-size: 12px;
  color: #64748b;
  transform: translateX(-50%);
}

.trend-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 20px;
  margin-top: 40px;
}

.trend-stat {
  padding: 16px;
  background: #f8fafc;
  border-radius: 8px;
  text-align: center;
}

.stat-label {
  font-size: 12px;
  color: #64748b;
  margin-bottom: 8px;
}

.stat-value {
  font-size: 20px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 4px;
}

.stat-date {
  font-size: 11px;
  color: #94a3b8;
}

/* 分析报告 */
.report-content {
  margin-top: 20px;
}

.report-text {
  background: #f8fafc;
  padding: 24px;
  border-radius: 12px;
  line-height: 1.6;
}

.report-text h3 {
  font-size: 18px;
  color: #1e293b;
  margin-bottom: 16px;
}

.report-text p {
  color: #475569;
  margin-bottom: 16px;
}

.report-text ul {
  padding-left: 20px;
  margin-bottom: 16px;
}

.report-text li {
  color: #475569;
  margin-bottom: 8px;
}

.report-insights,
.report-suggestions {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #e2e8f0;
}

.report-insights h4,
.report-suggestions h4 {
  font-size: 16px;
  color: #1e293b;
  margin-bottom: 12px;
}

.report-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  background: #f8fafc;
  border-radius: 12px;
  text-align: center;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
  opacity: 0.3;
}

.report-empty p {
  color: #94a3b8;
}

/* 加载状态 */
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  backdrop-filter: blur(4px);
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e2e8f0;
  border-radius: 50%;
  border-top-color: #667eea;
  animation: spin 1s linear infinite;
  margin-bottom: 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-overlay p {
  color: #64748b;
  font-size: 14px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .header-container {
    padding: 16px;
  }
  
  .overview-cards {
    grid-template-columns: 1fr;
  }
  
  .pie-chart-container {
    flex-direction: column;
    gap: 24px;
  }
  
  .category-legend {
    width: 100%;
    max-height: 200px;
  }
  
  .trend-stats {
    grid-template-columns: 1fr;
  }
  
  .stats-main {
    padding: 16px;
  }
}

@media (max-width: 480px) {
  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .section-actions {
    width: 100%;
    justify-content: space-between;
  }
  
  .filter-container {
    flex-wrap: wrap;
  }
  
  .date-range {
    flex-direction: column;
    gap: 8px;
  }
  
  .bar {
    width: 30px;
  }
  
  .category-table {
    display: block;
    overflow-x: auto;
  }
}
</style>