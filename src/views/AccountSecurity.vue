<template>
  <el-card>
    <h3>安全设置</h3>
    <el-form :model="form" :rules="rules" ref="formRef">
      <el-form-item label="旧密码" prop="oldPassword">
        <el-input v-model="form.oldPassword" type="password" />
      </el-form-item>
      <el-form-item label="新密码" prop="newPassword">
        <el-input v-model="form.newPassword" type="password" />
      </el-form-item>
      <el-form-item label="确认密码" prop="confirmPassword">
        <el-input v-model="form.confirmPassword" type="password" />
      </el-form-item>
      <el-button type="primary" @click="updatePassword">修改密码</el-button>
    </el-form>
  </el-card>
</template>

<script>
export default {
  name: 'AccountSecurity',
  data() {
    return {
      form: {
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
      },
      rules: {
        oldPassword: [{ required: true, message: '请输入旧密码', trigger: 'blur' }],
        newPassword: [{ required: true, message: '请输入新密码', trigger: 'blur' }],
        confirmPassword: [{ required: true, message: '请确认新密码', trigger: 'blur' }]
      }
    }
  },
  methods: {
    updatePassword() {
      if (this.form.newPassword === this.form.confirmPassword) {
        console.log('修改密码', this.form.newPassword)
      } else {
        this.$message.error('新密码与确认密码不匹配')
      }
    }
  }
}
</script>
