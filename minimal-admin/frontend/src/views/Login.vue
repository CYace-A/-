<template>
  <n-layout style="height: 100vh; display: flex; justify-content: center; align-items: center;">
    <n-card style="width: 400px;" title="登录">
      <n-form :model="form">
        <n-form-item label="用户名">
          <n-input v-model:value="form.username" placeholder="admin" />
        </n-form-item>
        <n-form-item label="密码">
          <n-input v-model:value="form.password" type="password" placeholder="123456" />
        </n-form-item>
        <n-button type="primary" block @click="handleLogin">登录</n-button>
      </n-form>
    </n-card>
  </n-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from '../store/user'

const form = ref({ username: 'admin', password: '123456' })
const store = useUserStore()

const handleLogin = async () => {
  try {
    await store.login(form.value)
  } catch (error) {
    alert('登录失败：' + error.message)
  }
}
</script>