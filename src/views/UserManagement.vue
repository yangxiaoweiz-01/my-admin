<template>
  <el-card>
    <h3>用户管理</h3>
    <el-table :data="userList" stripe>
      <el-table-column prop="id" label="ID" />
      <el-table-column prop="username" label="用户名" />
      <el-table-column prop="email" label="邮箱" />
      <el-table-column prop="status" label="状态" />
      <el-table-column prop="role" label="角色" />
      <el-table-column label="操作">
        <template v-slot="scope">
          <el-button size="mini" @click="editUser(scope.row)">编辑</el-button>
          <el-button size="mini" type="danger" @click="deleteUser(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script>
import Mock from 'mockjs';

export default {
  name: 'UserManagement',
  data() {
    return {
      userList: []  // 用户数据
    };
  },
  created() {
    this.fetchUsers();  // 获取用户数据
  },
  methods: {
    fetchUsers() {
      // 使用 Mock.js 模拟数据
      const response = Mock.mock({
        'data': {
          'users|10': [  // 模拟10个用户
            {
              'id|+1': 1,  // 自动递增ID
              'username': '@name',  // 使用 Mock.js 生成随机用户名
              'email': '@email',  // 随机生成邮箱
              'status|1': ['active', 'inactive'],  // 随机选择状态
              'role|1': ['admin', 'user']  // 随机分配角色
            }
          ]
        }
      });

      // 确保 response.data 存在
      if (response.data && Array.isArray(response.data.users)) {
        this.userList = response.data.users;  // 将模拟数据赋值给 userList
      } else {
        console.error('数据格式不正确');
      }
    },
    editUser(user) {
      console.log('编辑用户', user);
    },
    deleteUser(user) {
      console.log('删除用户', user);
    }
  }
}
</script>
