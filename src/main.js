import { createApp } from 'vue';  // 从 Vue 3 导入 createApp
import App from './App.vue';
import router from './router';
import store from './store';
import ElementPlus from 'element-plus';  // 引入 ElementPlus
import 'element-plus/dist/index.css';  // 引入 ElementPlus 样式
import './assets/styles/main.scss';  // 全局样式

// 引入 mock.js，用于开发阶段模拟数据
if (process.env.NODE_ENV === 'development') {
  require('./mock');
}

// 创建 Vue 实例
const app = createApp(App);

// 使用插件
app.use(router);
app.use(store);
app.use(ElementPlus);

// 挂载到 #app 元素
app.mount('#app');
