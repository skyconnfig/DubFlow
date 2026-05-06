# 项目架构文档

## 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| Vue | 3.5+ | 前端框架 |
| Vite | 6.x | 构建工具 |
| TypeScript | 5.x | 类型系统 |
| Naive UI | 2.41+ | UI 组件库 |
| Pinia | 2.x | 状态管理 |
| Vue Router | 4.x | 路由管理 |
| Axios | 1.x | HTTP 请求 |
| ECharts | 5.x | 数据可视化 |
| SCSS | - | CSS 预处理器 |

## 目录结构

```
frontend/
├── docs/                    # 项目文档
│   ├── api/                 # 接口文档 (7 个模块)
│   └── project/             # 架构文档
├── public/                  # 静态资源
├── src/
│   ├── api/                 # HTTP 请求层
│   │   ├── index.ts         # Axios 封装 (拦截器/错误处理)
│   │   ├── auth.ts          # 认证模块
│   │   ├── user.ts          # 用户管理
│   │   ├── role.ts          # 角色管理
│   │   ├── menu.ts          # 菜单管理
│   │   ├── log.ts           # 日志管理
│   │   ├── dashboard.ts     # 仪表盘
│   │   └── business.ts      # 业务模块
│   ├── assets/styles/       # 全局样式
│   ├── components/          # 通用组件
│   ├── composables/         # 组合函数
│   ├── layouts/             # 布局组件
│   ├── plugins/             # 插件配置
│   ├── router/              # 路由配置
│   ├── stores/              # Pinia 状态
│   ├── types.ts             # 全局类型定义
│   ├── utils/               # 工具函数
│   └── views/               # 页面视图
│       ├── login/
│       ├── dashboard/
│       ├── user/
│       ├── role/
│       ├── menu/
│       ├── log/
│       ├── online/
│       └── business/
```

## 数据流

```
View (组件) → Store (Pinia) → API (Axios) → Backend
                                                    ↓
View (组件) ← Store (Pinia) ← API (Axios) ← Backend
```

## 路由设计

- **静态路由**: `/login` (无需登录)
- **动态路由**: `/dashboard`, `/user`, `/role`, 等（需登录，通过路由守卫校验）
- **History 模式**: `createWebHistory()`

## 布局结构

```
AdminLayout
├── AppSidebar (折叠菜单)
├── AppHeader (面包屑 + 用户)
├── AppTabs (多标签页)
└── <router-view> (页面内容)
```
