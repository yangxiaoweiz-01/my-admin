<template>
  <div>
    <h1>角色管理</h1>
    <!-- 角色列表 -->
    <el-table :data="roles" style="width: 100%">
      <el-table-column label="角色名" prop="name"></el-table-column>
      <el-table-column label="角色描述" prop="description"></el-table-column>
      <el-table-column label="操作">
        <template slot-scope="scope">
          <el-button @click="editRole(scope.row)">编辑</el-button>
          <el-button @click="deleteRole(scope.row.id)" type="danger">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 新建角色弹框 -->
    <el-dialog :visible.sync="dialogVisible" title="创建角色" width="30%">
      <el-form :model="roleForm" ref="roleForm" label-width="80px">
        <el-form-item label="角色名" prop="name">
          <el-input v-model="roleForm.name"></el-input>
        </el-form-item>
        <el-form-item label="角色描述" prop="description">
          <el-input v-model="roleForm.description"></el-input>
        </el-form-item>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitRole">提交</el-button>
      </div>
    </el-dialog>

    <!-- 创建角色按钮 -->
    <el-button type="primary" @click="openDialog">新建角色</el-button>
  </div>
</template>

<script>
import axios from '../api/request.js'; // 引入配置好的 axios 实例

export default {
  data() {
    return {
      roles: [],  // 存储角色数据
      dialogVisible: false,  // 控制弹框的显示
      roleForm: {  // 新建角色表单数据
        name: '',
        description: ''
      }
    };
  },
  created() {
    this.fetchRoles();  // 页面加载时获取角色数据
  },
  methods: {
    // 获取角色列表
    async fetchRoles() {
      try {
        const response = await axios.get('/api/roles');  // 发起 GET 请求到后端 API 获取角色数据
        this.roles = response.data.data;  // 将返回的数据存储到 roles 数组中
      } catch (error) {
        console.error('获取角色列表失败', error);
      }
    },

    // 删除角色
    async deleteRole(roleId) {
      try {
        await axios.delete(`/roles/${roleId}`);  // 发起 DELETE 请求删除角色
        this.fetchRoles();  // 刷新角色列表
        this.$message.success('角色删除成功');
      } catch (error) {
        console.error('删除角色失败', error);
        this.$message.error('删除角色失败');
      }
    },

    // 编辑角色
    editRole(role) {
      // 跳转到编辑角色页面
      this.$router.push({ name: 'EditRole', params: { id: role.id } });
    },

    // 打开新建角色弹框
    openDialog() {
      this.dialogVisible = true;  // 打开弹框
    },

    // 提交新建角色表单
    async submitRole() {
      try {
        // 发送 POST 请求到后端 API 创建角色
        const response = await axios.post('/roles', this.roleForm);
        this.roles.push(response.data.data);  // 将新创建的角色添加到角色列表
        this.dialogVisible = false;  // 关闭弹框
        this.$message.success('角色创建成功');
      } catch (error) {
        console.error('创建角色失败', error);
        this.$message.error('创建角色失败');
      }
    }
  }
};
</script>

<style scoped>
.dialog-footer {
  text-align: right;
}

.el-table {
  margin-top: 20px;
}
</style>
