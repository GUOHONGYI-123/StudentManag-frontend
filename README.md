# Student Management System（前端练习版）

Vue 3 + Vite + Element Plus + Vue Router。没有后端，学生数据写在 `StudentList.vue` 的数组里，刷新页面会恢复。

```sh
npm install
npm run dev      # http://localhost:5173
```

登录账号：`admin` / `123456`（写死在 `LoginView.vue` 里）

## 目录结构

```
src/
├─ main.js               创建应用，装上路由和 Element Plus
├─ App.vue               侧边栏 + 顶栏的外框；登录页时只显示登录框
├─ router/index.js       路由表 + 没登录就跳到登录页
└─ views/
   ├─ LoginView.vue      登录页
   ├─ StudentList.vue    学生增删改查 + 搜索 + 分页
   ├─ DashboardView.vue  占位页
   ├─ ClassList.vue      占位页
   └─ SettingsView.vue   占位页
```

## 新增一个页面

1. 在 `src/views/` 里新建 `Xxx.vue`；
2. 在 `src/router/index.js` 里 import 它，并在 routes 里加 `{ path: '/xxx', component: Xxx }`；
3. 在 `App.vue` 的侧边栏里加 `<router-link to="/xxx">Xxx</router-link>`。
