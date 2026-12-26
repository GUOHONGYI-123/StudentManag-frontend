<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import request from '@/utils/request'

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
  const res=await request.post('/login',form.value)
  if(res.data.code===200){
      localStorage.setItem('isLogin','yes')
      ElMessage.success('Login successfully')
      router.push('/students')
    }
    else{
      ElMessage.error('Login failed')
    }
  formRef.value?.clearValidate()
}
</script>

<template>
  <div class="login-page">
    <el-card style="width: 400px">
      <h2 style="text-align: center">Student Management System</h2>

      <el-form ref="formRef" :model="form" :rules="rules" label-width="90px">
        <el-form-item label="Username" prop="username">
          <el-input v-model="form.username" placeholder="Please enter Username" />
        </el-form-item>
        <el-form-item label="Password" prop="password">
          <el-input v-model="form.password" type="password" placeholder="Please enter Password" show-password />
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
