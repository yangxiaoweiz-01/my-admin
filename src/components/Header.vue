<template>
  <el-header>
    <div class="header-content">
      <span>后台管理系统</span>
      <el-dropdown @command="handleLogout">
        <span class="el-dropdown-link">
          {{ username || '欢迎您' }} <i class="el-icon-arrow-down el-icon--right"></i>
        </span>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item command="logout">退出登录</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
  </el-header>
</template>

<script>
export default {
  computed: {
    username() {
      return this.$store.state.user ? this.$store.state.user.username : ''
    }
  },
  methods: {
    handleLogout(command) {
      if (command === 'logout') {
        // 触发 Vuex 中的 logout mutation
        this.$store.commit('logout');
        
        // 清除本地存储中的 token
        localStorage.removeItem('token');
        
        // 跳转到登录页
        this.$router.push('/login');
      }
    }
  }
}
</script>

<style scoped>
.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  font-size: 16px;
}

.el-dropdown-link {
  cursor: pointer;
  font-weight: bold;
  color: #333;
  display: flex;
  align-items: center;
}

.el-dropdown-link i {
  margin-left: 5px;
}
</style>
