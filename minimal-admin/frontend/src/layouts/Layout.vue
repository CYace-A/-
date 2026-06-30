<template>
  <n-layout style="height: 100vh;">
    <n-layout-sider bordered>
      <n-menu :options="menuOptions" @update:value="handleMenuSelect" />
    </n-layout-sider>
    <n-layout>
      <n-layout-header bordered style="padding: 0 20px; display: flex; justify-content: space-between;">
        <span>最小后台</span>
        <n-button @click="store.logout()">退出</n-button>
      </n-layout-header>
      <n-layout-content style="padding: 20px;">
        <router-view />
      </n-layout-content>
    </n-layout>
  </n-layout>
</template>

<script setup>
import { computed } from 'vue'
import { useUserStore } from '../store/user'
import { useRouter } from 'vue-router'

const store = useUserStore()
const router = useRouter()

const menuOptions = computed(() => {
  return store.menus.map(menu => ({
    label: menu.meta.title,
    key: menu.path,
    children: menu.children?.map(child => ({
      label: child.meta.title,
      key: child.path
    }))
  }))
})

const handleMenuSelect = (key) => {
  router.push(key)
}
</script>