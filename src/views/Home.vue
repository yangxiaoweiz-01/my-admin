<template>
  <div>
    <h2>欢迎，{{ username }}！</h2>
    <div v-if="role === 'admin'">
      <el-button @click="goToUserManagement">用户管理</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView',
  computed: {
    username() {
      return this.$store.state.user ? this.$store.state.user.username : '游客'
    },
    role() {
      return this.$store.state.role
    }
  },
  methods: {
    goToUserManagement() {
      this.$router.push('/user')  // 跳转到用户管理页面
    }
  }
}
</script>

<style scoped>
/* 样式可以根据需要调整 */
</style>
