module.exports = {
  transpileDependencies: [],
  css: {
    loaderOptions: {
      sass: {
        additionalData: `@import "@/assets/styles/variables.scss";`
      }
    }
  },
  devServer: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000', // 你的本地后端接口地址
        changeOrigin: true,
        pathRewrite: { '^/api': '' }
      }
    }
  }
}
