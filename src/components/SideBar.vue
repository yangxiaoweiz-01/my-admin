<template>
  <el-aside width="200px" class="sidebar">
    <el-menu
      :default-active="activeMenu"
      class="el-menu-vertical-demo"
      @select="handleSelect"
      unique-opened
    >
      <!-- 首页 -->
      <el-menu-item index="/" :route="{ path: '/' }">
        <i class="el-icon-house"></i>
        <span>首页</span>
      </el-menu-item>

      <!-- 用户管理 -->
      <el-submenu index="user-management">
        <template #title>
          <i class="el-icon-user"></i>
          <span>用户管理</span>
        </template>
        <el-menu-item index="/user" :route="{ path: '/user' }">用户列表</el-menu-item>
        <el-menu-item index="/roles" :route="{ path: '/roles' }">角色管理</el-menu-item>
      </el-submenu>

      <!-- 系统设置 -->
      <el-submenu index="settings">
        <template #title>
          <i class="el-icon-setting"></i>
          <span>系统设置</span>
        </template>
        <el-menu-item index="/profile" :route="{ path: '/profile' }">个人资料</el-menu-item>
        <el-menu-item index="/security" :route="{ path: '/security' }">安全设置</el-menu-item>
      </el-submenu>
    </el-menu>
  </el-aside>
</template>

<script>
export default {
  name: 'SideBar',
  data() {
    return {
      activeMenu: this.$route.path  // 默认选中菜单项
    }
  },
  watch: {
    // 路由变化时更新菜单项
    '$route'(to) {
      console.log('this.activeMenu', to);
      this.activeMenu = to.path
    }
  },
  methods: {
    handleSelect(index) {
      console.log('this.$route.path', this.$route.path, index);
      // 判断当前选中的菜单项是否是当前路由，避免重复跳转
      if (this.$route.path !== index) {
        this.$router.push(index);  // 跳转到对应的路由
      }
    }
  }
}
</script>

<style scoped>
.sidebar {
  background-color: #2c3e50;
  color: white;
  height: 100vh;
  padding-top: 20px;
}

.el-menu-vertical-demo {
  background-color: transparent;
}

.el-menu-item, .el-submenu {
  color: #ecf0f1;
}

.el-menu-item.is-active {
  background-color: #16a085;
}

.el-submenu > .el-menu-item {
  padding-left: 30px;
}

.el-menu-item i, .el-submenu i {
  margin-right: 10px;
}
</style>
