<!-- Register.vue -->

<template>
  <el-card>
    <h3>注册</h3>
    <el-form :model="form" ref="formRef">
      <el-form-item label="用户名" prop="username">
        <el-input v-model="form.username" />
      </el-form-item>
      <el-form-item label="邮箱" prop="email">
        <el-input v-model="form.email" />
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input v-model="form.password" type="password" />
      </el-form-item>
      <el-button type="primary" @click="onRegister">注册</el-button>
    </el-form>
  </el-card>
</template>

<script>
export default {
  name: 'RegisterView',
  data() {
    return {
      form: {
        username: '',
        email: '',
        password: ''
      }
    };
  },
  methods: {
    async onRegister() {
      try {
        const { username, email, password } = this.form;
        const response = await this.$store.dispatch('register', { username, email, password });
        this.$router.push('/home');  // 注册成功后跳转到首页
      } catch (error) {
        this.$message.error('注册失败，请重试');
      }
    }
  }
};
</script>
