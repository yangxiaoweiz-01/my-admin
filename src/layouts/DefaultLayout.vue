<template>
  <el-container style="height: 100vh">
    <el-aside width="200px" class="aside">
      <el-menu :default-active="active" @select="onSelect">
        <el-menu-item index="/home">首页</el-menu-item>
        <el-menu-item index="/user">用户管理</el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="header">后台管理系统</el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
export default {
  data() {
    return {
      active: this.$route.path  // 初始时设置 active 为当前路由
    };
  },
  watch: {
    '$route'(to) {
      this.active = to.path;  // 路由变化时更新 active
    }
  },
  methods: {
    onSelect(index) {
      // 如果当前路由与目标路由相同，直接返回
      if (this.$route.path === index) {
        return;
      }
      
      // 路由不同才进行跳转，使用 replace 避免重复跳转
      this.$router.replace(index);
    }
  }
}
</script>

<style lang="scss" scoped>
.aside {
  background-color: #001529;
  color: #fff;
}

.header {
  background-color: #fff;
  border-bottom: 1px solid #eee;
}
</style>
