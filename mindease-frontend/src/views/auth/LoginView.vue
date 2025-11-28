<template>
  <div class="login-container">
    <div class="login-card">
      <div class="login-header">
        <h1>MindEase</h1>
        <p>智能心理健康支持平台</p>
      </div>

      <!-- 开发提示 -->
      <el-alert
        title="开发提示"
        type="info"
        :closable="false"
        class="dev-tip"
      >
        后端未启动时，可使用"演示模式"查看前端界面
      </el-alert>

      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        class="login-form"
      >
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            size="large"
            prefix-icon="User"
          />
        </el-form-item>

        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            prefix-icon="Lock"
            show-password
            @keyup.enter="handleLogin"
          />
        </el-form-item>

        <el-form-item>
          <el-button
            type="primary"
            size="large"
            :loading="loading"
            class="login-btn"
            @click="handleLogin"
          >
            登录
          </el-button>
        </el-form-item>

        <el-form-item>
          <el-button
            size="large"
            class="demo-btn"
            @click="handleDemoLogin"
          >
            演示模式（跳过登录）
          </el-button>
        </el-form-item>
      </el-form>

      <div class="login-footer">
        <span>还没有账号？</span>
        <router-link to="/register">立即注册</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { login } from '@/api/auth'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const loginFormRef = ref<FormInstance>()
const loading = ref(false)

const loginForm = reactive({
  username: '',
  password: ''
})

const loginRules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ]
}

// 正常登录（需要后端API）
const handleLogin = async () => {
  if (!loginFormRef.value) return

  await loginFormRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        const res = await login(loginForm)

        // 保存 token 和用户信息
        userStore.setToken(res.data.token)
        userStore.setUserInfo({
          userId: res.data.userId,
          username: res.data.username,
          nickname: res.data.nickname,
          avatar: res.data.avatar,
          role: res.data.role
        })

        ElMessage.success('登录成功')
        router.push('/home')
      } catch (error) {
        console.error('登录失败:', error)
        ElMessage.error('登录失败，请检查后端服务是否启动')
      } finally {
        loading.value = false
      }
    }
  })
}

// 演示模式登录（Mock数据，用于前端开发测试）
const handleDemoLogin = () => {
  // 模拟Token
  const mockToken = 'mock_token_for_development_' + Date.now()

  // 模拟用户信息
  const mockUserInfo = {
    userId: 1001,
    username: 'demo_user',
    nickname: '演示用户',
    avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
    role: 'USER'
  }

  // 保存到状态管理
  userStore.setToken(mockToken)
  userStore.setUserInfo(mockUserInfo)

  ElMessage.success('已进入演示模式')
  router.push('/home')
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #7b9e89 0%, #5f7a6a 100%);
  padding: 20px;
}

.login-card {
  width: 100%;
  max-width: 420px;
  background: #fff;
  border-radius: 24px;
  padding: 48px 40px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
}

.login-header h1 {
  font-size: 32px;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 8px;
}

.login-header p {
  font-size: 14px;
  color: #666;
}

.login-form {
  margin-bottom: 24px;
}

.login-btn {
  width: 100%;
  background: #7b9e89;
  border-color: #7b9e89;
}

.login-btn:hover {
  background: #5f7a6a;
  border-color: #5f7a6a;
}

.login-footer {
  text-align: center;
  font-size: 14px;
  color: #666;
}

.login-footer a {
  color: #7b9e89;
  text-decoration: none;
  margin-left: 8px;
}

.login-footer a:hover {
  color: #5f7a6a;
}

.dev-tip {
  margin-bottom: 20px;
}

.demo-btn {
  width: 100%;
  border-color: #7b9e89;
  color: #7b9e89;
}

.demo-btn:hover {
  background: #f2f5f3;
  border-color: #5f7a6a;
  color: #5f7a6a;
}
</style>
