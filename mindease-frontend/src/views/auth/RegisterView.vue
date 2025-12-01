<template>
  <div class="register-container">
    <!-- 背景装饰层 -->
    <div class="noise-overlay"></div>
    <div class="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
    </div>

    <!-- 注册卡片 -->
    <div class="register-card glass-card animate-fade-in">
      <div class="register-header">
        <h1>注册账号</h1>
        <p>加入 MindEase，开启心理健康之旅</p>
      </div>

      <el-form
        ref="registerFormRef"
        :model="registerForm"
        :rules="registerRules"
        class="register-form"
      >
        <el-form-item prop="username">
          <el-input
            v-model="registerForm.username"
            placeholder="请输入用户名"
            size="large"
            prefix-icon="User"
          />
        </el-form-item>

        <el-form-item prop="nickname">
          <el-input
            v-model="registerForm.nickname"
            placeholder="请输入昵称"
            size="large"
            prefix-icon="Avatar"
          />
        </el-form-item>

        <el-form-item prop="password">
          <el-input
            v-model="registerForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            prefix-icon="Lock"
            show-password
          />
        </el-form-item>

        <el-form-item prop="confirmPassword">
          <el-input
            v-model="registerForm.confirmPassword"
            type="password"
            placeholder="请确认密码"
            size="large"
            prefix-icon="Lock"
            show-password
            @keyup.enter="handleRegister"
          />
        </el-form-item>

        <el-form-item>
          <button
            type="button"
            :disabled="loading"
            class="btn-accent w-full"
            @click="handleRegister"
          >
            <i class="fas fa-user-plus mr-2" v-if="!loading"></i>
            <span v-if="loading">注册中...</span>
            <span v-else>注册</span>
          </button>
        </el-form-item>
      </el-form>

      <div class="register-footer">
        <span>已有账号？</span>
        <router-link to="/login">立即登录</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { ElMessage, type FormInstance, type FormRules } from "element-plus";
import { register } from "@/api/auth";

const router = useRouter();

const registerFormRef = ref<FormInstance>();
const loading = ref(false);

const registerForm = reactive({
  username: "",
  nickname: "",
  password: "",
  confirmPassword: "",
});

const validateConfirmPassword = (rule: any, value: any, callback: any) => {
  if (value !== registerForm.password) {
    callback(new Error("两次输入的密码不一致"));
  } else {
    callback();
  }
};

const registerRules: FormRules = {
  username: [
    { required: true, message: "请输入用户名", trigger: "blur" },
    {
      min: 3,
      max: 20,
      message: "用户名长度在 3 到 20 个字符",
      trigger: "blur",
    },
  ],
  nickname: [{ required: true, message: "请输入昵称", trigger: "blur" }],
  password: [
    { required: true, message: "请输入密码", trigger: "blur" },
    { min: 6, message: "密码长度不能少于6位", trigger: "blur" },
  ],
  confirmPassword: [
    { required: true, message: "请确认密码", trigger: "blur" },
    { validator: validateConfirmPassword, trigger: "blur" },
  ],
};

const handleRegister = async () => {
  if (!registerFormRef.value) return;

  await registerFormRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true;
      try {
        await register({
          username: registerForm.username,
          nickname: registerForm.nickname,
          password: registerForm.password,
        });

        ElMessage.success("注册成功，请登录");
        router.push("/login");
      } catch (error) {
        console.error("注册失败:", error);
      } finally {
        loading.value = false;
      }
    }
  });
};
</script>

<style scoped>
/* 注册容器 - 使用CSS变量 */
.register-container {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--ease-bg);
  padding: 20px;
}

/* 注册卡片 - glass-card样式已在shared-styles中定义 */
.register-card {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 420px;
  padding: 48px 40px;
  border-radius: 2rem;
}

/* 标题区域 */
.register-header {
  text-align: center;
  margin-bottom: 40px;
}

.register-header h1 {
  font-size: 32px;
  font-weight: bold;
  color: var(--ease-dark);
  margin-bottom: 8px;
}

.register-header p {
  font-size: 14px;
  color: var(--gray-500);
}

/* 表单区域 */
.register-form {
  margin-bottom: 24px;
}

/* 页脚 */
.register-footer {
  text-align: center;
  font-size: 14px;
  color: var(--gray-500);
}

.register-footer a {
  color: var(--ease-accent);
  text-decoration: none;
  margin-left: 8px;
  transition: color 0.3s ease;
}

.register-footer a:hover {
  color: var(--ease-accent-dark);
}

/* 工具类 */
.w-full {
  width: 100%;
}

.mr-2 {
  margin-right: 0.5rem;
}

/* 固定定位辅助类 */
.fixed {
  position: fixed;
}

.inset-0 {
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
}

.overflow-hidden {
  overflow: hidden;
}

.pointer-events-none {
  pointer-events: none;
}

.z-0 {
  z-index: 0;
}
</style>
