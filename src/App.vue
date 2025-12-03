<template>
  <div id="app">
    <el-container style="height: 100vh;">
      <!-- 侧边栏 -->
      <side-bar />
      <!-- 主体内容 -->
      <el-main>
        <router-view></router-view> <!-- 渲染匹配的路由组件 -->
      </el-main>
    </el-container>
  </div>
</template>

<script>
import SideBar from './components/SideBar'

export default {
  components: {
    SideBar
  }
}
</script>

<style scoped>
/* 添加一些样式 */
</style>
