<!-- UserProfile.vue -->

<template>
  <el-card>
    <h3>个人资料</h3>
    <el-form :model="form" ref="formRef">
      <el-form-item label="用户名" prop="username">
        <el-input v-model="form.username" />
      </el-form-item>
      <el-form-item label="邮箱" prop="email">
        <el-input v-model="form.email" />
      </el-form-item>
      <el-button type="primary" @click="updateProfile">更新资料</el-button>
    </el-form>
  </el-card>
</template>

<script>
export default {
  data() {
    return {
      form: {
        username: '',
        email: ''
      }
    };
  },
  created() {
    this.fetchUserProfile();
  },
  methods: {
    async fetchUserProfile() {
      try {
        const userInfo = await this.$store.dispatch('fetchUserInfo');
        this.form.username = userInfo.username;
        this.form.email = userInfo.email;
      } catch (error) {
        this.$message.error('获取用户信息失败');
      }
    },
    async updateProfile() {
      try {
        await this.$store.dispatch('updateUserInfo', this.form);
        this.$message.success('个人资料更新成功');
      } catch (error) {
        this.$message.error('更新失败，请重试');
      }
    }
  }
};
</script>
