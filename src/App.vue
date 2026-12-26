<script setup>
import { useRoute, useRouter } from 'vue-router'
import request from './utils/request'

const route = useRoute()     // 当前在哪个页面（用 route.path 看地址）
const router = useRouter()   // 用来跳转页面

function logout() {
  localStorage.removeItem('isLogin')
  router.push('/login')
}
</script>

<template>
  <!-- 登录页：整页只显示登录框 -->
  <RouterView v-if="route.path === '/login'" />

  <!-- 其他页面：左边侧边栏 + 右边（顶栏 + 页面内容） -->
  <div v-else class="layout">
    <div class="sidebar">
      <div class="logo">Student Management System</div>
      <router-link to="/dashboard">Dashboard</router-link>
      <router-link to="/students">Students</router-link>
      <router-link to="/classes">Classes</router-link>
      <router-link to="/settings">Settings</router-link>
    </div>

    <div class="right">
      <div class="header">
        <span>Hello, Admin</span>
        <el-button @click="logout">Logout</el-button>
      </div>
      <div class="main">
        <RouterView />
      </div>
    </div>
  </div>
</template>

<style>
body {
  margin: 0;
  background: #f5f7fa;
}

.layout {
  display: flex;          /* 侧边栏和右边并排 */
  height: 100vh;
}

.sidebar {
  width: 220px;
  background: #fff;
  border-right: 1px solid #e4e7ed;
}

.logo {
  height: 60px;
  display: flex;          /* 让文字上下居中，就算换行也不会挤出去 */
  align-items: center;
  padding: 0 16px;
  font-weight: bold;
  color: #409eff;
  border-bottom: 1px solid #e4e7ed;
  font-size:13px;
}

/* 侧边栏里的每个链接 */
.sidebar a {
  display: block;
  padding: 14px 20px;
  color: #303133;
  text-decoration: none;
}

/* 当前所在页面的链接变蓝（router-link 会自动加上这个 class） */
.sidebar a.router-link-active {
  color: #409eff;
  background: #ecf5ff;
}

.right {
  flex: 1;                /* 占满剩下的宽度 */
}

.header {
  height: 60px;
  padding: 0 20px;
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
  display: flex;
  align-items: center;
  justify-content: space-between;   /* 标题在左，按钮在右 */
}

.main {
  padding: 20px;
}
</style>
