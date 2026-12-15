<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()

const formRef = ref()
const form = ref({ username: '', password: '' })

const rules = {
  username: [{ required: true, message: 'Please enter the username', trigger: 'blur' }],
  password: [{ required: true, message: 'Please enter the password', trigger: 'blur' }]
}

async function handleLogin() {
  try {
    await formRef.value.validate()   // 不通过就抛异常
  } catch {
    return
  }

  // 账号密码直接写死在这里判断
  if (form.value.username === 'admin' && form.value.password === '123456') {
    localStorage.setItem('isLogin', 'yes')   // 记住“已登录”
    ElMessage.success('Welcome back!')
    router.push('/students')
  } else {
    ElMessage.error('Wrong username or password')
  }
}
</script>

<template>
  <div class="login-page">
    <el-card style="width: 400px">
      <h2 style="text-align: center">Student Management System</h2>

      <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
        <el-form-item label="Username" prop="username">
          <el-input v-model="form.username" placeholder="admin" />
        </el-form-item>
        <el-form-item label="Password" prop="password">
          <el-input v-model="form.password" type="password" placeholder="123456" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleLogin">Sign in</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<style scoped>
.login-page {
  height: 100vh;
  display: flex;               /* 让登录框在页面正中间 */
  align-items: center;
  justify-content: center;
}
</style>
