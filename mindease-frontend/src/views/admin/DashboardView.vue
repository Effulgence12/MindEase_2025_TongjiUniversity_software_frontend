<template>
  <div class="admin-dashboard page-container">
    <div class="dashboard-header">
      <h1 class="page-title">
        <i class="fas fa-user-shield"></i>
        管理员工作台
      </h1>
      <p class="page-subtitle">欢迎，{{ userStore.userInfo?.nickname }}</p>
    </div>

    <!-- 待开发提示 -->
    <div class="dev-notice glass-panel">
      <i class="fas fa-tools"></i>
      <h2>功能开发中</h2>
      <p>管理员工作台正在开发中，敬请期待...</p>

      <div class="planned-features">
        <h3>计划功能</h3>
        <ul>
          <li>
            <i class="fas fa-user-check"></i> 咨询师审核 - 审批咨询师资质申请
          </li>
          <li>
            <i class="fas fa-users-cog"></i> 用户管理 - 查看和管理所有用户
          </li>
          <li><i class="fas fa-chart-bar"></i> 数据统计 - 平台运营数据分析</li>
          <li>
            <i class="fas fa-exclamation-triangle"></i> 投诉处理 -
            处理用户投诉和反馈
          </li>
          <li><i class="fas fa-cog"></i> 系统设置 - 平台参数配置</li>
          <li><i class="fas fa-file-alt"></i> 日志查看 - 系统操作日志</li>
        </ul>
      </div>
    </div>

    <!-- 快速操作 -->
    <div class="quick-actions">
      <button class="btn-secondary" @click="handleLogout">
        <i class="fas fa-sign-out-alt"></i>
        退出登录
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import { useUserStore } from "@/stores/user";
import { ElMessage, ElMessageBox } from "element-plus";

const router = useRouter();
const userStore = useUserStore();

const handleLogout = async () => {
  try {
    await ElMessageBox.confirm("确定要退出登录吗？", "提示", {
      confirmButtonText: "确定",
      cancelButtonText: "取消",
      type: "warning",
    });

    userStore.logout();
    ElMessage.success("已退出登录");
    router.push("/login");
  } catch {
    // 用户取消
  }
};
</script>

<style scoped>
.admin-dashboard {
  min-height: 100vh;
  padding: var(--spacing-2xl);
}

.dashboard-header {
  margin-bottom: var(--spacing-2xl);
  text-align: center;
}

.dashboard-header .page-title {
  color: var(--ease-accent);
  margin-bottom: var(--spacing-sm);
}

.dashboard-header .page-title i {
  margin-right: var(--spacing-sm);
}

.dev-notice {
  max-width: 800px;
  margin: 0 auto var(--spacing-xl);
  padding: var(--spacing-2xl);
  text-align: center;
}

.dev-notice > i {
  font-size: 4rem;
  color: var(--ease-accent);
  margin-bottom: var(--spacing-lg);
}

.dev-notice h2 {
  font-size: var(--font-2xl);
  color: var(--ease-dark);
  margin-bottom: var(--spacing-md);
}

.dev-notice > p {
  font-size: var(--font-lg);
  color: var(--gray-600);
  margin-bottom: var(--spacing-xl);
}

.planned-features {
  background: rgba(123, 158, 137, 0.05);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  margin-top: var(--spacing-xl);
}

.planned-features h3 {
  font-size: var(--font-xl);
  color: var(--ease-dark);
  margin-bottom: var(--spacing-md);
}

.planned-features ul {
  list-style: none;
  padding: 0;
  text-align: left;
}

.planned-features li {
  padding: var(--spacing-sm) var(--spacing-md);
  margin-bottom: var(--spacing-sm);
  background: white;
  border-radius: var(--radius-md);
  color: var(--gray-700);
  font-size: var(--font-base);
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.planned-features li i {
  color: var(--ease-accent);
  font-size: var(--font-lg);
  width: 24px;
  text-align: center;
}

.quick-actions {
  display: flex;
  justify-content: center;
  gap: var(--spacing-md);
  margin-top: var(--spacing-2xl);
}

.quick-actions button {
  min-width: 150px;
}

.quick-actions i {
  margin-right: var(--spacing-sm);
}
</style>
