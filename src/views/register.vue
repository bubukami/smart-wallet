<template>
  <div id="register-page">
    <!-- 动态背景装饰 -->
    <div class="background-animation">
      <div class="floating-shape shape-1"></div>
      <div class="floating-shape shape-2"></div>
      <div class="floating-shape shape-3"></div>
      <div class="floating-shape shape-4"></div>
      <div class="floating-elements">
        <div class="floating-element el-1">💰</div>
        <div class="floating-element el-2">📈</div>
        <div class="floating-element el-3">💳</div>
      </div>
    </div>

    <!-- 返回按钮 -->
    <button class="back-btn" @click="goBack">
      <svg class="back-icon" viewBox="0 0 24 24">
        <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
      </svg>
      返回登录
    </button>

    <!-- 主容器 -->
    <div class="register-container">
      <!-- 左侧品牌展示区 -->
      <div class="brand-section">
        <div class="brand-content">
          <div class="brand-logo">
            <div class="logo-icon">🚀</div>
            <div class="logo-text">
              <h1>SmartWallet</h1>
              <p class="tagline">开启智能理财之旅</p>
            </div>
          </div>

          <div class="journey-steps">
            <div class="journey-title">
              <h2>只需三步</h2>
              <p>快速完成注册，开启财务管理</p>
            </div>

            <div class="step-items">
              <div class="step-item" :class="{ 'active': currentStep >= 0 }">
                <div class="step-number">1</div>
                <div class="step-info">
                  <h4>填写基本信息</h4>
                  <p>创建您的账户信息</p>
                </div>
              </div>
              <div class="step-item" :class="{ 'active': currentStep >= 1 }">
                <div class="step-number">2</div>
                <div class="step-info">
                  <h4>验证身份</h4>
                  <p>确保账户安全</p>
                </div>
              </div>
              <div class="step-item" :class="{ 'active': currentStep >= 2 }">
                <div class="step-number">3</div>
                <div class="step-info">
                  <h4>同意协议</h4>
                  <p>完成注册</p>
                </div>
              </div>
            </div>

            <div class="benefits-list">
              <div class="benefit-item">
                <svg class="benefit-icon" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                <span>免费使用所有基础功能</span>
              </div>
              <div class="benefit-item">
                <svg class="benefit-icon" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                <span>新用户奖励 ¥50</span>
              </div>
              <div class="benefit-item">
                <svg class="benefit-icon" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
                <span>数据加密存储，安全可靠</span>
              </div>
            </div>

            <div class="testimonial-box">
              <div class="testimonial-content">
                "注册流程非常顺畅，几分钟就完成了设置。"
              </div>
              <div class="testimonial-author">
                <div class="author-avatar">👩‍💼</div>
                <div class="author-info">
                  <div class="author-name">李女士</div>
                  <div class="author-title">资深用户</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧注册表单区 -->
      <div class="form-section">
        <div class="form-wrapper">
          <!-- 步骤指示器 -->
          <div class="steps-indicator">
            <div class="steps-progress">
              <div class="progress-bar">
                <div 
                  class="progress-fill"
                  :style="{ width: `${(currentStep / (steps.length - 1)) * 100}%` }"
                ></div>
              </div>
              <div class="steps-dots">
                <div 
                  v-for="(step, index) in steps"
                  :key="step.id"
                  class="step-dot"
                  :class="{ 
                    'active': currentStep === index,
                    'completed': currentStep > index
                  }"
                  @click="goToStep(index)"
                >
                  <div class="dot-inner">
                    <span v-if="currentStep > index" class="check-icon">✓</span>
                    <span v-else>{{ index + 1 }}</span>
                  </div>
                  <div class="step-label">{{ step.label }}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- 步骤1：基本信息 -->
          <div v-if="currentStep === 0" class="step-content step-1">
            <div class="step-header">
              <h3>创建您的账户</h3>
              <p>设置您的用户名和密码</p>
            </div>

            <form @submit.prevent="nextStep" class="register-form">
              <!-- 用户名输入 -->
              <div class="form-group">
                <label for="username" class="input-label">
                  <svg class="input-icon" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                  用户名
                  <span class="required">*</span>
                </label>
                <div class="input-wrapper">
                  <input
                    type="text"
                    id="username"
                    v-model="formData.username"
                    placeholder="请输入4-16位用户名"
                    required
                    class="form-input"
                    :class="{ 
                      'valid': usernameStatus === 'valid',
                      'invalid': usernameStatus === 'invalid'
                    }"
                    @input="checkUsername"
                    @focus="setInputFocus('username')"
                    @blur="removeInputFocus('username')"
                  >
                  <div class="input-status" v-if="usernameStatus">
                    <span 
                      class="status-text"
                      :class="{
                        'checking': usernameStatus === 'checking',
                        'valid': usernameStatus === 'valid',
                        'invalid': usernameStatus === 'invalid'
                      }"
                    >
                      <span v-if="usernameStatus === 'checking'" class="spinner"></span>
                      {{ getUsernameStatusText() }}
                    </span>
                  </div>
                  <div class="input-focus-line"></div>
                </div>
                <div class="input-hint">
                  用户名可由字母、数字和下划线组成
                </div>
              </div>

              <!-- 邮箱输入 -->
              <div class="form-group">
                <label for="email" class="input-label">
                  <svg class="input-icon" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                  邮箱地址
                  <span class="required">*</span>
                </label>
                <div class="input-wrapper">
                  <input
                    type="email"
                    id="email"
                    v-model="formData.email"
                    placeholder="请输入常用邮箱"
                    required
                    class="form-input"
                    :class="{ 
                      'valid': emailStatus === 'valid',
                      'invalid': emailStatus === 'invalid'
                    }"
                    @input="checkEmail"
                    @focus="setInputFocus('email')"
                    @blur="removeInputFocus('email')"
                  >
                  <div class="input-status" v-if="emailStatus">
                    <span 
                      class="status-text"
                      :class="{
                        'valid': emailStatus === 'valid',
                        'invalid': emailStatus === 'invalid'
                      }"
                    >
                      {{ getEmailStatusText() }}
                    </span>
                  </div>
                  <div class="input-focus-line"></div>
                </div>
                <div class="input-hint">
                  我们将通过此邮箱发送验证信息
                </div>
              </div>

              <!-- 密码输入 -->
              <div class="form-group">
                <label for="password" class="input-label">
                  <svg class="input-icon" viewBox="0 0 24 24">
                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                  </svg>
                  设置密码
                  <span class="required">*</span>
                </label>
                <div class="input-wrapper">
                  <input
                    :type="showPassword ? 'text' : 'password'"
                    id="password"
                    v-model="formData.password"
                    placeholder="至少8位，包含字母和数字"
                    required
                    class="form-input"
                    @input="updatePasswordStrength"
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

                <!-- 密码强度指示器 -->
                <div class="password-strength">
                  <div class="strength-header">
                    <span class="strength-label">密码强度</span>
                    <span class="strength-value">{{ getStrengthText(passwordStrength) }}</span>
                  </div>
                  <div class="strength-meter">
                    <div 
                      v-for="n in 4" 
                      :key="n"
                      class="strength-segment"
                      :class="{ 
                        'weak': passwordStrength >= 1 && n === 1,
                        'fair': passwordStrength >= 2 && n <= 2,
                        'good': passwordStrength >= 3 && n <= 3,
                        'strong': passwordStrength >= 4 && n <= 4
                      }"
                    ></div>
                  </div>
                  <div class="password-requirements">
                    <div class="requirement" :class="{ 'met': passwordRequirements.length }">
                      <svg class="requirement-icon" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                      </svg>
                      至少8个字符
                    </div>
                    <div class="requirement" :class="{ 'met': passwordRequirements.uppercase }">
                      <svg class="requirement-icon" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                      </svg>
                      包含大写字母
                    </div>
                    <div class="requirement" :class="{ 'met': passwordRequirements.number }">
                      <svg class="requirement-icon" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                      </svg>
                      包含数字
                    </div>
                    <div class="requirement" :class="{ 'met': passwordRequirements.special }">
                      <svg class="requirement-icon" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                      </svg>
                      包含特殊字符
                    </div>
                  </div>
                </div>
              </div>

              <!-- 确认密码 -->
              <div class="form-group">
                <label for="confirmPassword" class="input-label">
                  <svg class="input-icon" viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                  </svg>
                  确认密码
                  <span class="required">*</span>
                </label>
                <div class="input-wrapper">
                  <input
                    :type="showConfirmPassword ? 'text' : 'password'"
                    id="confirmPassword"
                    v-model="formData.confirmPassword"
                    placeholder="请再次输入密码"
                    required
                    class="form-input"
                    :class="{ 
                      'valid': passwordMatch === 'match',
                      'invalid': passwordMatch === 'mismatch'
                    }"
                    @input="checkPasswordMatch"
                    @focus="setInputFocus('confirmPassword')"
                    @blur="removeInputFocus('confirmPassword')"
                  >
                  <button
                    type="button"
                    class="password-toggle"
                    @click="showConfirmPassword = !showConfirmPassword"
                    :title="showConfirmPassword ? '隐藏密码' : '显示密码'"
                  >
                    <svg class="eye-icon" viewBox="0 0 24 24">
                      <path v-if="showConfirmPassword" d="M12 6.5c3.79 0 7.17 2.13 8.82 5.5-1.65 3.37-5.02 5.5-8.82 5.5S4.83 15.37 3.18 12C4.83 8.63 8.21 6.5 12 6.5m0-2C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zm0 5a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 1 0-5m0-2c-2.48 0-4.5 2.02-4.5 4.5s2.02 4.5 4.5 4.5 4.5-2.02 4.5-4.5-2.02-4.5-4.5-4.5z"/>
                      <path v-else d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/>
                    </svg>
                  </button>
                  <div class="input-status" v-if="passwordMatch">
                    <span 
                      class="status-text"
                      :class="{
                        'valid': passwordMatch === 'match',
                        'invalid': passwordMatch === 'mismatch'
                      }"
                    >
                      {{ passwordMatch === 'match' ? '密码匹配' : '密码不匹配' }}
                    </span>
                  </div>
                  <div class="input-focus-line"></div>
                </div>
              </div>

              <button 
                type="submit" 
                class="next-step-btn"
                :disabled="!canProceedToNextStep"
              >
                下一步
                <svg class="btn-arrow" viewBox="0 0 24 24">
                  <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                </svg>
              </button>
            </form>
          </div>

          <!-- 步骤2：验证信息 -->
          <div v-else-if="currentStep === 1" class="step-content step-2">
            <div class="step-header">
              <h3>验证您的身份</h3>
              <p>为确保账户安全，请验证您的联系方式</p>
            </div>

            <form @submit.prevent="nextStep" class="register-form">
              <!-- 手机号码 -->
              <div class="form-group">
                <label for="phone" class="input-label">
                  <svg class="input-icon" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                  手机号码
                  <span class="optional">（可选）</span>
                </label>
                <div class="phone-input-wrapper">
                  <select 
                    v-model="formData.phonePrefix" 
                    class="phone-prefix"
                    @focus="setInputFocus('phone')"
                  >
                    <option value="+86">+86 中国</option>
                    <option value="+1">+1 美国</option>
                    <option value="+852">+852 香港</option>
                    <option value="+886">+886 台湾</option>
                  </select>
                  <div class="phone-number-wrapper">
                    <input
                      type="tel"
                      id="phone"
                      v-model="formData.phone"
                      placeholder="请输入手机号码"
                      class="form-input phone-input"
                      @input="checkPhone"
                      @focus="setInputFocus('phone')"
                      @blur="removeInputFocus('phone')"
                    >
                    <div class="input-focus-line"></div>
                  </div>
                  <button
                    type="button"
                    class="send-code-btn"
                    @click="sendVerificationCode"
                    :disabled="verificationCode.countdown > 0 || !formData.phone"
                  >
                    <span v-if="verificationCode.countdown > 0">
                      {{ verificationCode.countdown }}s
                    </span>
                    <span v-else>发送验证码</span>
                  </button>
                </div>
                <div class="input-hint">
                  手机号码用于重要通知和账户安全验证
                </div>
              </div>

              <!-- 邮箱验证码 -->
              <div class="form-group">
                <label class="input-label">
                  <svg class="input-icon" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                  邮箱验证码
                  <span class="required">*</span>
                </label>
                <div class="verification-info" v-if="verificationCode.sent">
                  <svg class="info-icon" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  验证码已发送至 {{ formData.email }}
                </div>
                <div class="verification-inputs">
                  <input
                    v-for="n in 6"
                    :key="n"
                    type="text"
                    maxlength="1"
                    v-model="verificationCode.digits[n-1]"
                    class="code-input"
                    :class="{ 'filled': verificationCode.digits[n-1] }"
                    @input="handleCodeInput(n-1, $event)"
                    @keydown.delete="handleCodeDelete(n-1, $event)"
                    @paste="handleCodePaste"
                    @focus="setInputFocus('code')"
                  >
                </div>
                <div class="verification-hint">
                  请输入6位验证码，有效期15分钟
                </div>
              </div>

              <div class="step-actions">
                <button type="button" class="prev-step-btn" @click="prevStep">
                  <svg class="prev-icon" viewBox="0 0 24 24">
                    <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
                  </svg>
                  上一步
                </button>
                <button 
                  type="submit" 
                  class="next-step-btn"
                  :disabled="!canProceedToNextStep"
                >
                  下一步
                  <svg class="btn-arrow" viewBox="0 0 24 24">
                    <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                  </svg>
                </button>
              </div>
            </form>
          </div>

          <!-- 步骤3：隐私协议 -->
          <div v-else class="step-content step-3">
            <div class="step-header">
              <h3>隐私与服务协议</h3>
              <p>请阅读并同意我们的条款</p>
            </div>

            <div class="agreement-content">
              <div class="agreement-scroll">
                <h4>用户服务协议</h4>
                <p>欢迎注册并使用SmartWallet智能钱包服务。在您注册成为我们的用户之前，请仔细阅读本《用户服务协议》（以下简称"本协议"）。</p>
                
                <h5>1. 服务说明</h5>
                <p>SmartWallet是一款个人财务管理工具，为您提供记账、预算、统计分析等功能，帮助您更好地管理个人财务。</p>
                
                <h5>2. 用户权利与义务</h5>
                <ul>
                  <li>您需要提供真实、准确、完整的注册信息</li>
                  <li>您需要妥善保管账户信息和密码</li>
                  <li>您同意遵守相关法律法规，不利用本服务从事非法活动</li>
                </ul>
                
                <h5>3. 数据隐私保护</h5>
                <p>我们高度重视您的隐私保护：</p>
                <ul>
                  <li>所有财务数据都经过加密存储</li>
                  <li>我们不会将您的个人数据出售给第三方</li>
                  <li>您可以随时导出或删除您的数据</li>
                </ul>
                
                <h5>4. 免责声明</h5>
                <p>本应用仅提供财务管理工具，不提供投资建议或金融服务。对于因使用本应用而导致的任何直接或间接损失，我们不承担法律责任。</p>
              </div>

              <div class="agreement-checkboxes">
                <label class="checkbox-container">
                  <input
                    type="checkbox"
                    v-model="agreements.service"
                    class="checkbox-input"
                  >
                  <span class="checkbox-custom"></span>
                  <span class="checkbox-text">
                    我已阅读并同意 
                    <a href="#" class="agreement-link" @click.prevent="showServiceAgreement">
                      《用户服务协议》
                    </a>
                  </span>
                </label>

                <label class="checkbox-container">
                  <input
                    type="checkbox"
                    v-model="agreements.privacy"
                    class="checkbox-input"
                  >
                  <span class="checkbox-custom"></span>
                  <span class="checkbox-text">
                    我已阅读并同意 
                    <a href="#" class="agreement-link" @click.prevent="showPrivacyPolicy">
                      《隐私政策》
                    </a>
                  </span>
                </label>

                <label class="checkbox-container">
                  <input
                    type="checkbox"
                    v-model="agreements.marketing"
                    class="checkbox-input"
                  >
                  <span class="checkbox-custom"></span>
                  <span class="checkbox-text">
                    我愿意接收产品更新、优惠信息和活动通知（可选）
                  </span>
                </label>
              </div>

              <div class="step-actions">
                <button type="button" class="prev-step-btn" @click="prevStep">
                  <svg class="prev-icon" viewBox="0 0 24 24">
                    <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
                  </svg>
                  上一步
                </button>
                <button 
                  type="button" 
                  class="register-btn"
                  @click="handleRegister"
                  :disabled="!canRegister || isRegistering"
                >
                  <span class="btn-content">
                    <span class="btn-text">
                      {{ isRegistering ? '注册中...' : '完成注册' }}
                    </span>
                    <svg class="btn-icon" viewBox="0 0 24 24">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                    </svg>
                  </span>
                  <div v-if="isRegistering" class="btn-loading">
                    <div class="loading-spinner"></div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <!-- 错误提示 -->
          <div v-if="errorMessage" class="error-message">
            <svg class="error-icon" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
            </svg>
            {{ errorMessage }}
          </div>

          <!-- 底部链接 -->
          <div class="footer-links">
            <span class="footer-text">已有账户？</span>
            <router-link to="/" class="login-link">
              立即登录
            </router-link>
          </div>
        </div>
      </div>
    </div>

    <!-- 注册成功模态框 -->
    <div v-if="showSuccess" class="success-modal">
      <div class="success-overlay" @click="goToHome"></div>
      <div class="success-card">
        <div class="success-header">
          <div class="success-icon">🎉</div>
          <h3>注册成功！</h3>
          <p>欢迎加入 SmartWallet 大家庭</p>
        </div>
        
        <div class="success-details">
          <div class="detail-item">
            <svg class="detail-icon" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
            <div class="detail-content">
              <div class="detail-title">{{ formData.username }}</div>
              <div class="detail-subtitle">您的用户名</div>
            </div>
          </div>
          <div class="detail-item">
            <svg class="detail-icon" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
            </svg>
            <div class="detail-content">
              <div class="detail-title">{{ formData.email }}</div>
              <div class="detail-subtitle">已验证邮箱</div>
            </div>
          </div>
          <div class="detail-item">
            <svg class="detail-icon" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
            <div class="detail-content">
              <div class="detail-title">¥50.00</div>
              <div class="detail-subtitle">新用户奖励</div>
            </div>
          </div>
        </div>

        <div class="success-actions">
          <button class="success-btn primary" @click="goToHome">
            开始使用
          </button>
          <button class="success-btn secondary" @click="goToTutorial">
            查看教程
          </button>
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
import { ref, reactive, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 步骤管理
const steps = [
  { id: 'basic', label: '基本信息' },
  { id: 'verify', label: '验证信息' },
  { id: 'agreement', label: '隐私协议' }
]

const currentStep = ref(0)

// 表单数据
const formData = reactive({
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  phone: '',
  phonePrefix: '+86'
})

// 验证状态
const usernameStatus = ref('') // '', 'checking', 'valid', 'invalid'
const emailStatus = ref('')
const phoneStatus = ref('')
const passwordMatch = ref('') // '', 'match', 'mismatch'
const showPassword = ref(false)
const showConfirmPassword = ref(false)

// 密码强度
const passwordStrength = ref(0)
const passwordRequirements = reactive({
  length: false,
  uppercase: false,
  number: false,
  special: false
})

// 验证码
const verificationCode = reactive({
  digits: Array(6).fill(''),
  sent: false,
  countdown: 0,
  timer: null
})

// 协议
const agreements = reactive({
  service: false,
  privacy: false,
  marketing: false
})

// UI状态
const isRegistering = ref(false)
const errorMessage = ref('')
const showSuccess = ref(false)
const focusedInput = ref('')

// 计算属性
const canProceedToNextStep = computed(() => {
  switch (currentStep.value) {
    case 0:
      return (
        formData.username &&
        formData.email &&
        formData.password &&
        formData.confirmPassword &&
        usernameStatus.value === 'valid' &&
        emailStatus.value === 'valid' &&
        passwordMatch.value === 'match' &&
        passwordStrength.value >= 2
      )
    case 1:
      return verificationCode.digits.every(digit => digit !== '')
    case 2:
      return agreements.service && agreements.privacy
    default:
      return false
  }
})

const canRegister = computed(() => {
  return canProceedToNextStep.value && agreements.service && agreements.privacy
})

// 方法
const goBack = () => {
  router.push('/')
}

const nextStep = () => {
  if (currentStep.value < steps.length - 1) {
    currentStep.value++
  }
}

const prevStep = () => {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

const goToStep = (index) => {
  if (index <= currentStep.value) {
    currentStep.value = index
  }
}

// 输入框焦点状态
const setInputFocus = (inputName) => {
  focusedInput.value = inputName
}

const removeInputFocus = (inputName) => {
  if (inputName === focusedInput.value) {
    focusedInput.value = ''
  }
}

// 用户名检查
const checkUsername = () => {
  const username = formData.username.trim()
  
  if (!username) {
    usernameStatus.value = ''
    return
  }

  if (username.length < 4) {
    usernameStatus.value = 'invalid'
    return
  }

  if (username.length > 16) {
    usernameStatus.value = 'invalid'
    return
  }

  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    usernameStatus.value = 'invalid'
    return
  }

  // 模拟检查用户名是否可用
  usernameStatus.value = 'checking'
  setTimeout(() => {
    const mockTakenUsernames = ['admin', 'user', 'test']
    if (mockTakenUsernames.includes(username.toLowerCase())) {
      usernameStatus.value = 'invalid'
    } else {
      usernameStatus.value = 'valid'
    }
  }, 800)
}

const getUsernameStatusText = () => {
  switch (usernameStatus.value) {
    case 'checking': return '检查中...'
    case 'valid': return '用户名可用'
    case 'invalid': return '用户名不符合要求'
    default: return ''
  }
}

// 邮箱检查
const checkEmail = () => {
  const email = formData.email.trim()
  
  if (!email) {
    emailStatus.value = ''
    return
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  emailStatus.value = emailRegex.test(email) ? 'valid' : 'invalid'
}

const getEmailStatusText = () => {
  return emailStatus.value === 'valid' ? '邮箱格式正确' : '请输入有效的邮箱地址'
}

// 手机号检查
const checkPhone = () => {
  const phone = formData.phone.trim()
  
  if (!phone) {
    phoneStatus.value = ''
    return
  }

  const phoneRegex = /^[1-9]\d{4,14}$/
  phoneStatus.value = phoneRegex.test(phone) ? 'valid' : 'invalid'
}

// 密码强度检查
const updatePasswordStrength = () => {
  const password = formData.password
  
  // 重置状态
  passwordRequirements.length = password.length >= 8
  passwordRequirements.uppercase = /[A-Z]/.test(password)
  passwordRequirements.number = /[0-9]/.test(password)
  passwordRequirements.special = /[^A-Za-z0-9]/.test(password)
  
  // 计算强度分数
  let strength = 0
  if (passwordRequirements.length) strength++
  if (passwordRequirements.uppercase) strength++
  if (passwordRequirements.number) strength++
  if (passwordRequirements.special) strength++
  
  passwordStrength.value = strength
}

const getStrengthText = (strength) => {
  const texts = ['极弱', '弱', '中', '强', '极强']
  return texts[strength] || '未知'
}

// 密码匹配检查
const checkPasswordMatch = () => {
  if (!formData.confirmPassword) {
    passwordMatch.value = ''
    return
  }
  
  passwordMatch.value = formData.password === formData.confirmPassword ? 'match' : 'mismatch'
}

// 发送验证码
const sendVerificationCode = () => {
  if (!formData.email || verificationCode.countdown > 0) return
  
  verificationCode.sent = true
  verificationCode.countdown = 60
  
  // 生成随机验证码（仅用于演示）
  const mockCode = Math.floor(100000 + Math.random() * 900000).toString()
  console.log('验证码:', mockCode) // 开发环境中显示
  
  verificationCode.timer = setInterval(() => {
    verificationCode.countdown--
    if (verificationCode.countdown <= 0) {
      clearInterval(verificationCode.timer)
      verificationCode.timer = null
    }
  }, 1000)
  
  // 模拟发送邮件
  setTimeout(() => {
    console.log(`验证码已发送至 ${formData.email}`)
  }, 500)
}

// 验证码输入处理
const handleCodeInput = (index, event) => {
  const value = event.target.value
  
  if (value && /[0-9]/.test(value)) {
    verificationCode.digits[index] = value
    
    // 自动聚焦到下一个输入框
    if (index < 5) {
      const nextInput = document.querySelectorAll('.code-input')[index + 1]
      if (nextInput) nextInput.focus()
    }
  } else {
    verificationCode.digits[index] = ''
  }
}

const handleCodeDelete = (index, event) => {
  if (event.key === 'Delete' || event.key === 'Backspace') {
    verificationCode.digits[index] = ''
    
    // 自动聚焦到上一个输入框
    if (index > 0) {
      const prevInput = document.querySelectorAll('.code-input')[index - 1]
      if (prevInput) prevInput.focus()
    }
  }
}

const handleCodePaste = (event) => {
  event.preventDefault()
  const pastedData = event.clipboardData.getData('text')
  
  if (/^\d{6}$/.test(pastedData)) {
    const digits = pastedData.split('')
    digits.forEach((digit, index) => {
      if (index < 6) {
        verificationCode.digits[index] = digit
      }
    })
  }
}

// 协议查看
const showServiceAgreement = () => {
  alert('完整用户服务协议内容...')
}

const showPrivacyPolicy = () => {
  alert('完整隐私政策内容...')
}

// 注册处理
const handleRegister = async () => {
  if (!canRegister.value) return
  
  try {
    isRegistering.value = true
    errorMessage.value = ''
    
    // 模拟注册API调用
    await new Promise((resolve, reject) => {
      setTimeout(() => {
        // 模拟用户数据保存
        const userData = {
          id: Date.now(),
          username: formData.username,
          email: formData.email,
          phone: formData.phone ? formData.phonePrefix + formData.phone : '',
          createdAt: new Date().toISOString()
        }
        
        // 保存到localStorage
        const existingUsers = JSON.parse(localStorage.getItem('smartWallet_users') || '[]')
        existingUsers.push(userData)
        localStorage.setItem('smartWallet_users', JSON.stringify(existingUsers))
        
        // 创建初始用户数据
        const userProfile = {
          username: formData.username,
          name: formData.username,
          email: formData.email,
          balance: 50.00, // 新用户奖励
          recordCount: 0,
          joinedAt: new Date().toISOString()
        }
        
        localStorage.setItem('smartWallet_user', JSON.stringify(userProfile))
        localStorage.setItem('smartWallet_token', `mock_token_${Date.now()}`)
        
        resolve()
      }, 2000)
    })
    
    // 显示成功界面
    showSuccess.value = true
    
  } catch (error) {
    errorMessage.value = error.message || '注册失败，请重试'
  } finally {
    isRegistering.value = false
  }
}

// 成功后的导航
const goToHome = () => {
  router.push('/home')
}

const goToTutorial = () => {
  alert('教程页面开发中...')
  goToHome()
}

// 生命周期
onMounted(() => {
  // 添加键盘事件监听
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      goBack()
    }
    if (event.key === 'ArrowLeft' && event.ctrlKey) {
      prevStep()
    }
    if (event.key === 'ArrowRight' && event.ctrlKey) {
      nextStep()
    }
  })
})

onUnmounted(() => {
  if (verificationCode.timer) {
    clearInterval(verificationCode.timer)
  }
})
</script>

<style scoped>
/* 全局样式 */
#register-page {
  min-height: 100vh;
  background: linear-gradient(135deg, 
    #6a11cb 0%, 
    #2575fc 25%, 
    #00f2fe 50%, 
    #4facfe 75%, 
    #43e97b 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  position: relative;
  overflow-x: hidden;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

/* 动态背景装饰 */
.background-animation {
  position: absolute;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.floating-shape {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  animation: float 25s ease-in-out infinite;
}

.shape-1 {
  width: 180px;
  height: 180px;
  top: 10%;
  right: 5%;
  animation-delay: 0s;
}

.shape-2 {
  width: 140px;
  height: 140px;
  bottom: 15%;
  left: 8%;
  animation-delay: 5s;
  background: rgba(255, 255, 255, 0.15);
}

.shape-3 {
  width: 100px;
  height: 100px;
  top: 40%;
  right: 15%;
  animation-delay: 10s;
  background: rgba(255, 255, 255, 0.12);
}

.shape-4 {
  width: 80px;
  height: 80px;
  bottom: 30%;
  left: 20%;
  animation-delay: 15s;
  background: rgba(255, 255, 255, 0.08);
}

.floating-elements {
  position: absolute;
  width: 100%;
  height: 100%;
}

.floating-element {
  position: absolute;
  font-size: 32px;
  opacity: 0.3;
  animation: float 20s ease-in-out infinite;
}

.el-1 {
  top: 20%;
  left: 5%;
  animation-delay: 2s;
}

.el-2 {
  top: 60%;
  right: 10%;
  animation-delay: 7s;
}

.el-3 {
  bottom: 20%;
  left: 15%;
  animation-delay: 12s;
}

/* 返回按钮 */
.back-btn {
  position: absolute;
  top: 24px;
  left: 24px;
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 10px 20px;
  border-radius: 24px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  z-index: 100;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateX(-4px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.back-icon {
  width: 18px;
  height: 18px;
  fill: currentColor;
}

/* 主容器 */
.register-container {
  display: flex;
  width: 100%;
  max-width: 1200px;
  min-height: 700px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 32px;
  box-shadow: 
    0 20px 60px rgba(0, 0, 0, 0.15),
    inset 0 0 0 1px rgba(255, 255, 255, 0.3);
  overflow: hidden;
  position: relative;
  z-index: 1;
}

/* 左侧品牌展示区 */
.brand-section {
  flex: 1;
  background: linear-gradient(135deg, 
    rgba(106, 17, 203, 0.9) 0%, 
    rgba(37, 117, 252, 0.9) 100%);
  padding: 60px 40px;
  color: white;
  position: relative;
  overflow: hidden;
}

.brand-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}

.brand-content {
  position: relative;
  z-index: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 40px;
}

.logo-icon {
  font-size: 48px;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.2));
}

.logo-text h1 {
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.5px;
  margin-bottom: 4px;
  background: linear-gradient(135deg, #ffffff 0%, rgba(255, 255, 255, 0.8) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

.tagline {
  font-size: 14px;
  opacity: 0.9;
}

.journey-steps {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.journey-title h2 {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 8px;
}

.journey-title p {
  font-size: 14px;
  opacity: 0.8;
  margin-bottom: 40px;
}

.step-items {
  margin-bottom: 40px;
}

.step-item {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  backdrop-filter: blur(10px);
  border: 1px solid transparent;
  transition: all 0.3s ease;
}

.step-item.active {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.3);
  transform: translateX(8px);
}

.step-number {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 16px;
  flex-shrink: 0;
}

.step-item.active .step-number {
  background: white;
  color: #2575fc;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.step-info h4 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 4px;
}

.step-info p {
  font-size: 13px;
  opacity: 0.8;
}

.benefits-list {
  margin-bottom: 40px;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  font-size: 14px;
}

.benefit-icon {
  width: 20px;
  height: 20px;
  fill: #10B981;
  flex-shrink: 0;
}

.testimonial-box {
  margin-top: auto;
  background: rgba(255, 255, 255, 0.1);
  padding: 24px;
  border-radius: 20px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.testimonial-content {
  font-size: 15px;
  line-height: 1.6;
  margin-bottom: 16px;
  font-style: italic;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 12px;
}

.author-avatar {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.author-info {
  flex: 1;
}

.author-name {
  font-weight: 600;
  font-size: 14px;
}

.author-title {
  font-size: 12px;
  opacity: 0.7;
}

/* 右侧表单区 */
.form-section {
  flex: 1;
  padding: 60px 40px;
  display: flex;
  flex-direction: column;
}

.form-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* 步骤指示器 */
.steps-indicator {
  margin-bottom: 40px;
}

.steps-progress {
  position: relative;
}

.progress-bar {
  height: 4px;
  background: #e5e7eb;
  border-radius: 2px;
  overflow: hidden;
  position: absolute;
  top: 18px;
  left: 0;
  right: 0;
  z-index: 1;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #10B981 0%, #2575fc 100%);
  transition: width 0.5s ease;
}

.steps-dots {
  display: flex;
  justify-content: space-between;
  position: relative;
  z-index: 2;
}

.step-dot {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}

.dot-inner {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: white;
  border: 3px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: #9ca3af;
  transition: all 0.3s ease;
  margin-bottom: 8px;
}

.step-dot.active .dot-inner {
  border-color: #2575fc;
  background: #2575fc;
  color: white;
  box-shadow: 0 4px 12px rgba(37, 117, 252, 0.3);
}

.step-dot.completed .dot-inner {
  border-color: #10B981;
  background: #10B981;
  color: white;
}

.check-icon {
  font-size: 18px;
}

.step-label {
  font-size: 12px;
  color: #6b7280;
  font-weight: 500;
  transition: color 0.3s ease;
}

.step-dot.active .step-label {
  color: #2575fc;
  font-weight: 600;
}

.step-dot.completed .step-label {
  color: #10B981;
}

/* 步骤内容 */
.step-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  animation: slideIn 0.5s ease;
}

.step-header {
  margin-bottom: 32px;
}

.step-header h3 {
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 8px;
}

.step-header p {
  color: #6b7280;
  font-size: 16px;
}

/* 注册表单 */
.register-form {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.form-group {
  margin-bottom: 24px;
}

.input-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #374151;
  margin-bottom: 8px;
  font-weight: 500;
}

.required {
  color: #ef4444;
  font-size: 12px;
}

.optional {
  color: #9ca3af;
  font-size: 12px;
  font-weight: normal;
}

.input-icon {
  width: 20px;
  height: 20px;
  fill: #6b7280;
}

.input-wrapper {
  position: relative;
}

.form-input {
  width: 100%;
  padding: 16px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-size: 16px;
  transition: all 0.3s ease;
  background: white;
  outline: none;
}

.form-input:focus {
  border-color: #2575fc;
  background: #fafbff;
}

.form-input.valid {
  border-color: #10B981;
}

.form-input.invalid {
  border-color: #ef4444;
}

.input-focus-line {
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, #2575fc 0%, #10B981 100%);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.form-input:focus ~ .input-focus-line {
  transform: scaleX(1);
}

.input-status {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
}

.status-text {
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.status-text.checking {
  color: #f59e0b;
}

.status-text.valid {
  color: #10B981;
}

.status-text.invalid {
  color: #ef4444;
}

.spinner {
  display: inline-block;
  width: 12px;
  height: 12px;
  border: 2px solid #f59e0b;
  border-radius: 50%;
  border-top-color: transparent;
  animation: spin 1s linear infinite;
}

.input-hint {
  font-size: 12px;
  color: #6b7280;
  margin-top: 8px;
}

/* 密码强度 */
.password-strength {
  margin-top: 16px;
}

.strength-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.strength-label {
  font-size: 12px;
  color: #374151;
}

.strength-value {
  font-size: 12px;
  font-weight: 600;
}

.strength-meter {
  display: flex;
  gap: 4px;
  margin-bottom: 12px;
}

.strength-segment {
  flex: 1;
  height: 4px;
  background: #e5e7eb;
  border-radius: 2px;
  transition: all 0.3s ease;
}

.strength-segment.weak {
  background: #ef4444;
}

.strength-segment.fair {
  background: #f59e0b;
}

.strength-segment.good {
  background: #10B981;
}

.strength-segment.strong {
  background: #3b82f6;
}

.password-requirements {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.requirement {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #9ca3af;
}

.requirement.met {
  color: #10B981;
}

.requirement-icon {
  width: 16px;
  height: 16px;
  fill: currentColor;
}

/* 密码可见切换 */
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
}

.password-toggle:hover {
  color: #2575fc;
}

.eye-icon {
  width: 20px;
  height: 20px;
  fill: currentColor;
}

/* 手机号输入 */
.phone-input-wrapper {
  display: flex;
  gap: 8px;
}

.phone-prefix {
  padding: 16px 12px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-size: 14px;
  background: white;
  color: #374151;
  outline: none;
  transition: border-color 0.3s ease;
  min-width: 120px;
}

.phone-prefix:focus {
  border-color: #2575fc;
}

.phone-number-wrapper {
  flex: 1;
  position: relative;
}

.phone-input {
  padding-right: 120px;
}

.send-code-btn {
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  background: #2575fc;
  color: white;
  border: none;
  border-radius: 0 12px 12px 0;
  padding: 0 16px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.send-code-btn:hover:not(:disabled) {
  background: #1d4ed8;
}

.send-code-btn:disabled {
  background: #9ca3af;
  cursor: not-allowed;
}

/* 验证码部分 */
.verification-info {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #10B981;
  margin-bottom: 12px;
  padding: 12px 16px;
  background: #f0fdf4;
  border-radius: 8px;
  border: 1px solid #bbf7d0;
}

.info-icon {
  width: 16px;
  height: 16px;
  fill: #10B981;
}

.verification-inputs {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}

.code-input {
  flex: 1;
  height: 56px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  text-align: center;
  font-size: 20px;
  font-weight: 600;
  outline: none;
  transition: all 0.3s ease;
}

.code-input:focus {
  border-color: #2575fc;
  box-shadow: 0 0 0 3px rgba(37, 117, 252, 0.1);
}

.code-input.filled {
  border-color: #10B981;
  background: #f0fdf4;
}

.verification-hint {
  font-size: 12px;
  color: #6b7280;
}

/* 协议内容 */
.agreement-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.agreement-scroll {
  flex: 1;
  background: #f9fafb;
  padding: 20px;
  border-radius: 16px;
  margin-bottom: 24px;
  overflow-y: auto;
  max-height: 200px;
}

.agreement-scroll h4 {
  color: #1f2937;
  font-size: 16px;
  margin-bottom: 12px;
}

.agreement-scroll h5 {
  color: #374151;
  font-size: 14px;
  margin: 16px 0 8px 0;
}

.agreement-scroll p {
  color: #6b7280;
  font-size: 13px;
  line-height: 1.5;
  margin-bottom: 12px;
}

.agreement-scroll ul {
  color: #6b7280;
  font-size: 13px;
  padding-left: 20px;
  margin-bottom: 12px;
}

.agreement-scroll li {
  margin-bottom: 4px;
}

.agreement-checkboxes {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 32px;
}

.checkbox-container {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  cursor: pointer;
  user-select: none;
  padding: 12px;
  border-radius: 8px;
  transition: background-color 0.3s ease;
}

.checkbox-container:hover {
  background: #f9fafb;
}

.checkbox-input {
  display: none;
}

.checkbox-custom {
  width: 20px;
  height: 20px;
  border: 2px solid #d1d5db;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  flex-shrink: 0;
  margin-top: 2px;
}

.checkbox-input:checked + .checkbox-custom {
  background: #2575fc;
  border-color: #2575fc;
}

.checkbox-input:checked + .checkbox-custom::after {
  content: "✓";
  color: white;
  font-size: 12px;
}

.checkbox-text {
  font-size: 14px;
  color: #374151;
  line-height: 1.4;
}

.agreement-link {
  color: #2575fc;
  text-decoration: none;
}

.agreement-link:hover {
  text-decoration: underline;
}

/* 步骤操作按钮 */
.step-actions {
  display: flex;
  gap: 16px;
  margin-top: auto;
}

.prev-step-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 18px;
  background: white;
  color: #374151;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.prev-step-btn:hover {
  background: #f9fafb;
  border-color: #d1d5db;
  transform: translateX(-4px);
}

.prev-icon {
  width: 20px;
  height: 20px;
  fill: currentColor;
}

.next-step-btn, .register-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  color: white;
  border: none;
  border-radius: 12px;
  padding: 18px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.next-step-btn:hover:not(:disabled), .register-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(37, 117, 252, 0.3);
}

.next-step-btn:disabled, .register-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-arrow, .btn-icon {
  width: 20px;
  height: 20px;
  fill: currentColor;
  transition: transform 0.3s ease;
}

.next-step-btn:hover .btn-arrow {
  transform: translateX(4px);
}

.register-btn .btn-content {
  display: flex;
  align-items: center;
  gap: 8px;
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
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
}

.loading-spinner {
  width: 24px;
  height: 24px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  border-top-color: white;
  animation: spin 1s linear infinite;
}

/* 错误消息 */
.error-message {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #fee;
  color: #dc2626;
  padding: 14px 16px;
  border-radius: 12px;
  font-size: 14px;
  margin-top: 16px;
  animation: slideIn 0.3s ease;
  border: 1px solid #fecaca;
}

.error-icon {
  width: 20px;
  height: 20px;
  fill: #dc2626;
  flex-shrink: 0;
}

/* 底部链接 */
.footer-links {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid #e5e7eb;
}

.footer-text {
  color: #6b7280;
  font-size: 14px;
}

.login-link {
  color: #2575fc;
  text-decoration: none;
  font-weight: 600;
  font-size: 14px;
}

.login-link:hover {
  text-decoration: underline;
}

/* 成功模态框 */
.success-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.success-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.success-card {
  position: relative;
  background: white;
  border-radius: 24px;
  padding: 40px;
  width: 90%;
  max-width: 400px;
  text-align: center;
  animation: slideUp 0.5s ease;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

.success-header {
  margin-bottom: 32px;
}

.success-icon {
  font-size: 64px;
  margin-bottom: 16px;
  animation: bounce 1s ease;
}

.success-card h3 {
  font-size: 24px;
  color: #1f2937;
  margin-bottom: 8px;
}

.success-card p {
  color: #6b7280;
  font-size: 16px;
}

.success-details {
  background: #f9fafb;
  padding: 24px;
  border-radius: 16px;
  margin-bottom: 32px;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.detail-item:last-child {
  margin-bottom: 0;
}

.detail-icon {
  width: 24px;
  height: 24px;
  fill: #6b7280;
  flex-shrink: 0;
}

.detail-content {
  flex: 1;
  text-align: left;
}

.detail-title {
  font-size: 16px;
  color: #1f2937;
  font-weight: 600;
}

.detail-subtitle {
  font-size: 12px;
  color: #6b7280;
}

.success-actions {
  display: flex;
  gap: 12px;
}

.success-btn {
  flex: 1;
  padding: 16px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.success-btn.primary {
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  color: white;
  border: none;
}

.success-btn.primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(37, 117, 252, 0.3);
}

.success-btn.secondary {
  background: white;
  color: #2575fc;
  border: 2px solid #2575fc;
}

.success-btn.secondary:hover {
  background: #f9fafb;
  transform: translateY(-2px);
}

/* 版本信息 */
.version-info {
  position: absolute;
  bottom: 20px;
  right: 20px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
  z-index: 2;
}

/* 动画 */
@keyframes float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  33% { transform: translateY(-20px) rotate(120deg); }
  66% { transform: translateY(10px) rotate(240deg); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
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

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .register-container {
    flex-direction: column;
    max-width: 500px;
  }
  
  .brand-section {
    padding: 40px 32px;
  }
  
  .form-section {
    padding: 40px 32px;
  }
  
  .step-items {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }
  
  .step-item {
    flex-direction: column;
    text-align: center;
    padding: 16px;
  }
  
  .benefits-list {
    display: none;
  }
}

@media (max-width: 480px) {
  #register-page {
    padding: 0;
  }
  
  .register-container {
    min-height: 100vh;
    border-radius: 0;
  }
  
  .brand-section {
    padding: 32px 24px;
  }
  
  .form-section {
    padding: 32px 24px;
  }
  
  .steps-dots {
    flex-direction: column;
    gap: 24px;
  }
  
  .progress-bar {
    width: 4px;
    height: 100%;
    left: 18px;
    top: 0;
  }
  
  .step-dot {
    flex-direction: row;
    align-items: center;
  }
  
  .dot-inner {
    margin-bottom: 0;
    margin-right: 12px;
  }
  
  .step-items {
    grid-template-columns: 1fr;
  }
  
  .phone-input-wrapper {
    flex-direction: column;
  }
  
  .phone-prefix {
    width: 100%;
  }
  
  .phone-input {
    padding-right: 16px;
  }
  
  .send-code-btn {
    position: relative;
    border-radius: 12px;
    margin-top: 8px;
    height: 48px;
  }
  
  .password-requirements {
    grid-template-columns: 1fr;
  }
}
</style>