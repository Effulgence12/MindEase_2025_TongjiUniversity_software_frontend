import { createRouter, createWebHistory } from "vue-router";
import { useUserStore } from "@/stores/user";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/login",
      name: "Login",
      component: () => import("@/views/auth/LoginView.vue"),
      meta: { requiresAuth: false },
    },
    {
      path: "/register",
      name: "Register",
      component: () => import("@/views/auth/RegisterView.vue"),
      meta: { requiresAuth: false },
    },
    {
      path: "/",
      name: "Layout",
      component: () => import("@/components/layout/MainLayout.vue"),
      redirect: "/home",
      meta: { requiresAuth: true },
      children: [
        {
          path: "/home",
          name: "Home",
          component: () => import("@/views/HomeView.vue"),
          meta: { title: "首页", role: "user" },
        },
        {
          path: "/counselor/dashboard",
          name: "CounselorDashboard",
          component: () =>
            import("@/views/counselor/CounselorDashboardView.vue"),
          meta: { title: "咨询师工作台", role: "counselor" },
        },
        {
          path: "/mood-diary",
          name: "MoodDiary",
          component: () => import("@/views/mood/MoodDiaryView.vue"),
          meta: { title: "情绪日记" },
        },
        {
          path: "/mood-diary/:id",
          name: "MoodDiaryDetail",
          component: () => import("@/views/mood/MoodDiaryDetailView.vue"),
          meta: { title: "日记详情" },
        },
        {
          path: "/assessment",
          name: "Assessment",
          component: () => import("@/views/assessment/AssessmentView.vue"),
          meta: { title: "心理测评" },
        },
        {
          path: "/ai-chat",
          name: "AIChat",
          component: () => import("@/views/chat/AIChatView.vue"),
          meta: { title: "AI咨询" },
        },
        {
          path: "/counselor-list",
          name: "CounselorList",
          component: () => import("@/views/counselor/CounselorListView.vue"),
          meta: { title: "咨询师推荐" },
        },
        {
          path: "/booking/:counselorId",
          name: "Booking",
          component: () => import("@/views/appointment/BookingView.vue"),
          meta: { title: "预约咨询" },
        },
        {
          path: "/profile",
          name: "Profile",
          component: () => import("@/views/profile/ProfileView.vue"),
          meta: { title: "个人中心" },
        },
        {
          path: "/my-appointments",
          name: "MyAppointments",
          component: () => import("@/views/appointment/MyAppointmentsView.vue"),
          meta: { title: "我的预约" },
        },
        {
          path: "/emotion-report",
          name: "EmotionReport",
          component: () => import("@/views/report/EmotionReportView.vue"),
          meta: { title: "情绪报告" },
        },
      ],
    },
  ],
});

// 路由守卫
router.beforeEach((to, from, next) => {
  const userStore = useUserStore();

  // 需要登录的页面
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next("/login");
  }
  // 已登录用户访问登录/注册页，重定向到首页
  else if (
    (to.path === "/login" || to.path === "/register") &&
    userStore.isLoggedIn
  ) {
    next("/home");
  } else {
    next();
  }
});

export default router;
