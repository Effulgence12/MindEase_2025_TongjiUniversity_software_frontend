<template>
  <div class="main-layout">
    <!-- 侧边栏 - 参考HTML原型设计 -->
    <aside class="sidebar" :class="{ collapsed: isCollapsed }">
      <!-- Logo区域 -->
      <div class="logo">
        <div class="logo-icon">M</div>
        <span v-show="!isCollapsed" class="logo-text">MindEase</span>
      </div>

      <!-- 导航菜单 -->
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapsed"
        router
        class="sidebar-menu"
        background-color="#ffffff"
        text-color="#2c3e50"
        active-text-color="#7b9e89"
      >
        <el-menu-item index="/home">
          <el-icon><HomeFilled /></el-icon>
          <template #title>首页</template>
        </el-menu-item>

        <el-menu-item index="/mood-diary">
          <el-icon><EditPen /></el-icon>
          <template #title>情绪日记</template>
        </el-menu-item>

        <el-menu-item index="/assessment">
          <el-icon><DocumentChecked /></el-icon>
          <template #title>心理测评</template>
        </el-menu-item>

        <el-menu-item index="/ai-chat">
          <el-icon><ChatDotRound /></el-icon>
          <template #title>AI咨询</template>
        </el-menu-item>

        <el-menu-item index="/counselor-list">
          <el-icon><User /></el-icon>
          <template #title>咨询师推荐</template>
        </el-menu-item>

        <el-menu-item index="/my-appointments">
          <el-icon><Calendar /></el-icon>
          <template #title>我的预约</template>
        </el-menu-item>

        <el-menu-item index="/emotion-report">
          <el-icon><DataAnalysis /></el-icon>
          <template #title>情绪报告</template>
        </el-menu-item>
      </el-menu>
    </aside>

    <!-- 主内容区 -->
    <div class="main-content">
      <!-- 顶部栏 -->
      <header class="header">
        <div class="header-left">
          <el-icon class="collapse-btn" @click="toggleCollapse">
            <Expand v-if="isCollapsed" />
            <Fold v-else />
          </el-icon>
          <span class="page-title">{{ currentPageTitle }}</span>
        </div>

        <div class="header-right">
          <el-dropdown @command="handleCommand">
            <div class="user-info">
              <el-avatar :src="userStore.userInfo?.avatar" />
              <span>{{ userStore.userInfo?.nickname }}</span>
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="profile">个人中心</el-dropdown-item>
                <el-dropdown-item command="logout" divided
                  >退出登录</el-dropdown-item
                >
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </header>

      <!-- 页面内容 -->
      <main class="page-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useUserStore } from "@/stores/user";
import { ElMessage } from "element-plus";

const route = useRoute();
const router = useRouter();
const userStore = useUserStore();

const isCollapsed = ref(false);

const activeMenu = computed(() => route.path);
const currentPageTitle = computed(() => (route.meta.title as string) || "");

const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value;
};

const handleCommand = (command: string) => {
  if (command === "profile") {
    router.push("/profile");
  } else if (command === "logout") {
    userStore.logout();
    ElMessage.success("退出登录成功");
    router.push("/login");
  }
};
</script>

<style scoped>
.main-layout {
  display: flex;
  height: 100vh;
  background: #f2f5f3;
}

.sidebar {
  width: 256px;
  background: #fff;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.05);
  transition: width 0.3s;
  overflow: hidden;
}

.sidebar.collapsed {
  width: 64px;
}

.logo {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 0 20px;
  border-bottom: 1px solid #f0f0f0;
}

.logo-icon {
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #7b9e89 0%, #5f7a6a 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 20px;
  font-weight: bold;
  flex-shrink: 0;
}

.logo-text {
  font-size: 20px;
  font-weight: bold;
  color: #2c3e50;
}

.sidebar-menu {
  border: none;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.header {
  height: 64px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.collapse-btn {
  font-size: 20px;
  cursor: pointer;
  transition: color 0.3s;
}

.collapse-btn:hover {
  color: #7b9e89;
}

.page-title {
  font-size: 18px;
  font-weight: 500;
  color: #2c3e50;
}

.header-right {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 8px;
  transition: background 0.3s;
}

.user-info:hover {
  background: #f2f5f3;
}

.page-content {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
}
</style>
