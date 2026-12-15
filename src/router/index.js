import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import DashboardView from '../views/DashboardView.vue'
import StudentList from '../views/StudentList.vue'
import ClassList from '../views/ClassList.vue'
import SettingsView from '../views/SettingsView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/students' },   // 打开网站默认去学生页
    { path: '/login', component: LoginView },
    { path: '/dashboard', component: DashboardView },
    { path: '/students', component: StudentList },
    { path: '/classes', component: ClassList },
    { path: '/settings', component: SettingsView }
  ]
})

// 每次跳转页面前都会先执行这里：没登录就只能去登录页
router.beforeEach((to) => {
  const isLogin = localStorage.getItem('isLogin') === 'yes'
  if (!isLogin && to.path !== '/login') {
    return '/login'
  }
})

export default router
