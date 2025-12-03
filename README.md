# MindEase 前端仓库

同济大学软件工程课程设计 - 智能心理健康支持平台

## 1. 仓库结构

```
front/                                  # 前端根目录
├── html_example/                       # UI原型设计(!!不具备实际功能)
│
├── mindease-frontend/                  # Vue3 实际开发项目
│   ├── src/
│   │   ├── api/                       # API接口封装
│   │   │   ├── request.ts            # Axios封装（已完成）
│   │   │   ├── auth.ts               # 认证接口（已完成）
│   │   │   └── mood.ts               # 情绪日记接口（已完成）
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   └── MainLayout.vue    # 主布局（已完成）
│   │   │   └── common/               # 公共组件（待开发）
│   │   ├── views/
│   │   │   ├── auth/
│   │   │   │   ├── LoginView.vue     # 登录页（已完成）
│   │   │   │   └── RegisterView.vue  # 注册页（已完成）
│   │   │   ├── HomeView.vue          # 首页（已完成）
│   │   │   ├── mood/                 # 情绪日记模块（待开发）
│   │   │   ├── assessment/           # 心理测评模块（待开发）
│   │   │   ├── chat/                 # AI咨询模块（待开发）
│   │   │   ├── counselor/            # 咨询师模块（待开发）
│   │   │   ├── appointment/          # 预约模块（待开发）
│   │   │   ├── report/               # 报告模块（待开发）
│   │   │   └── user/                 # 用户中心（待开发）
│   │   ├── stores/
│   │   │   └── user.ts               # 用户状态管理（已完成）
│   │   ├── router/
│   │   │   └── index.ts              # 路由配置（已完成）
│   │   └── main.ts                   # 入口文件（已完成）
│   ├── public/                        # 静态资源
│   ├── .env.development               # 开发环境配置
│   ├── .env.production                # 生产环境配置
│   ├── package.json                   # 项目依赖
│   ├── vite.config.ts                 # Vite构建配置
│   └── tsconfig.json                  # TypeScript配置
│
├── .gitignore                          # Git忽略规则
└── README.md                           # 本文件
```

## 2. 技术栈

- **框架**: Vue 3 + TypeScript
- **UI 组件库**: Element Plus
- **状态管理**: Pinia
- **路由**: Vue Router
- **HTTP 请求**: Axios
- **图表**: ECharts
- **构建工具**: Vite
- **原型设计**: Tailwind CSS

## 3. 快速开始

### 前置要求

- Node.js 20.19.0+ 或 22.12.0+
- npm 或 pnpm

### 安装依赖

```bash
cd mindease-frontend
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 访问地址

- **Vue3 开发项目**: http://localhost:5173 (具体端口号详见启动后终端)

### 默认路由

- `/login` - 登录页
- `/register` - 注册页
- `/home` - 首页（需登录）
- `/mood-diary` - 情绪日记（需登录）
- `/ai-chat` - AI 咨询（需登录）
- `/counselor-list` - 咨询师列表（需登录）

## 4. 环境配置

### 开发环境配置(有后端之后)

编辑 `mindease-frontend/.env.development`：

1. 与后端联调：
   mock 开关设置为 false

```env
VITE_API_BASE_URL=http://localhost:8080/api
# Mock开关（true=使用假数据，false=调用真实API）
# 后端未完成时设置为 true，后端完成后改成 false
VITE_USE_MOCK=false
```

注意：当前状态由于前后端进度差异，联调时部分功能可能有各种报错

2. 本地测试(仅测试前端显示)：
   mock 开关设置为 true
   运行前端后，在登录页点击演示模式按钮进入演示模式

```env
VITE_API_BASE_URL=http://localhost:8080/api
# Mock开关（true=使用假数据，false=调用真实API）
# 后端未完成时设置为 true，后端完成后改成 false
VITE_USE_MOCK=true
```

### 生产环境配置(待定)

编辑 `mindease-frontend/.env.production`：

```env
VITE_API_BASE_URL=https://api.mindease.com/api
```

## 5. API 接口清单

初步的 api 规范见根目录下的`api_word.md`
后续等待后端提供的接口文档或 swagger、Apifox 文档

## 6. 待开发的计划(初步规划)

### 优先级 P0（第一周）

- [x] 登录/注册页面
- [x] 主布局框架
- [x] 情绪日记编辑页
- [x] 首页 Dashboard（情绪趋势图）

### 优先级 P1（第二周）

- [ ] 心理测评页面
- [ ] AI 咨询聊天界面
- [ ] 咨询师列表页

### 优先级 P2（第三周）

- [ ] 咨询师预约页面
- [ ] 我的预约管理
- [ ] 情绪报告页面

### 优先级 P3（第四周）

- [x] 个人中心
- [ ] 通知中心
- [ ] UI 优化和测试

## 7. 日志

### 11.28

1. 前端仓库初始化
2. 登录/注册页面
3. HTML 原型设计整理

### 12.02

1. 情绪日记模块 基本完成
2. 添加了一些公共组件详见 src/components/
3. 完善了公共样式详见 src/assets/main.css
4. 由于暂时没有后端，动态 Mock 系统替代静态数据测试

### 12.03

1. 基本完成个人中心(个人中心目前缺少：图片上传接口)
2. 前后端初步联调

**MindEase Frontend Repository** | 同济大学软件工程课程设计 2025
