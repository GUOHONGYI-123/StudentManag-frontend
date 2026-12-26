# Student Management System（学生管理系统 - 前端）

一个用 Vue 3 + Vite + Element Plus + Axios 写的学生管理系统前端练习项目，用来学习前后端分离开发，对接本地的 Spring Boot 后端。

## 目前完成的功能（v1.0）

- [☑️] 登录与退出（已对接后端 `/login` 接口，目前先用 `localStorage` 做基础登录判断）
- [☑️] 学生列表展示与分页
- [☑️] 按学生姓名搜索与重置
- [☑️] 新增、编辑、删除学生

## 后续计划

- [ ] 班级管理页面（`ClassList.vue`）
- [ ] 数据统计仪表盘（`DashboardView.vue`）
- [ ] 登录安全升级（改用 JWT Token + 拦截器）

## 启动方式

> 启动前请先确保后端 Spring Boot 服务已在 `http://localhost:8080` 运行。

```bash
npm install
npm run dev
```

启动后浏览器访问：`http://localhost:5173`

## 主要目录结构

```text
src/
├── main.js                # 入口文件，挂载路由和 Element Plus
├── App.vue                # 整体布局（侧边栏 + 顶栏）
├── router/index.js        # 路由配置与基础登录拦截
├── utils/request.js       # Axios 封装（指向后端地址）
└── views/
    ├── LoginView.vue      # 登录页
    ├── StudentList.vue    # 学生管理（增删改查 + 分页搜索）
    ├── DashboardView.vue  # 仪表盘（开发中）
    ├── ClassList.vue      # 班级管理（开发中）
    └── SettingsView.vue   # 设置页（开发中）
```
