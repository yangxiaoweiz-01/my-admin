<!-- Login.vue -->

<template>
  <el-card>
    <h3>登录</h3>
    <el-form :model="form" ref="formRef">
      <el-form-item label="用户名" prop="username">
        <el-input v-model="form.username" />
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input v-model="form.password" type="password" />
      </el-form-item>
      <el-button type="primary" @click="onLogin">登录</el-button>
    </el-form>
  </el-card>
</template>

<script>
export default {
  name: 'LoginView',
  data() {
    return {
      form: {
        username: '',
        password: ''
      }
    };
  },
  methods: {
    async onLogin() {
      try {
        const { username, password } = this.form;
        const response = await this.$store.dispatch('login', { username, password });
        console.log('response', response);
        this.$router.push('/home');  // 登录成功后跳转到首页
      } catch (error) {
        this.$message.error('登录失败，请重试');
      }
    }
  }
};
</script>
