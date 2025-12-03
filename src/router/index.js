import { createRouter, createWebHistory } from 'vue-router';  // 引入新的 API
import store from '@/store';  // 引入 Vuex store

import Home from '@/views/Home.vue';
import About from '@/views/About.vue';
import UserManagement from '@/views/UserManagement.vue';
import RoleManagement from '@/views/RoleManagement.vue';
import UserProfile from '@/views/UserProfile.vue';
import AccountSecurity from '@/views/AccountSecurity.vue';
import Login from '@/views/Login.vue';

// 不再使用 Vue.use(Router)，直接创建路由实例
const routes = [
  { path: '/', redirect: '/home' },
  { path: '/home', name: 'Home', component: Home },
  { path: '/about', name: 'About', component: About },
  { path: '/user', name: 'UserManagement', component: UserManagement, meta: { requiresAuth: true, role: 'admin' } },
  { path: '/roles', name: 'RoleManagement', component: RoleManagement, meta: { requiresAuth: true, role: 'admin' } },
  { path: '/profile', name: 'UserProfile', component: UserProfile, meta: { requiresAuth: true } },
  { path: '/security', name: 'AccountSecurity', component: AccountSecurity, meta: { requiresAuth: true } },
  { path: '/login', name: 'Login', component: Login }
];

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),  // 使用 HTML5 history 模式
  routes,
});

router.beforeEach((to, from, next) => {
  // 从 Vuex store 获取 token 和 role
  const token = store.state.token || localStorage.getItem('token');
  const role = store.state.role || localStorage.getItem('role');

  // 如果路由需要认证并且用户没有登录，跳转到登录页面
  if (to.meta.requiresAuth && !token) {
    return next({ name: 'Login' });
  }

  // 如果路由需要特定角色权限，并且用户角色不匹配，跳转到首页
  if (to.meta.role && to.meta.role !== role) {
    return next({ name: 'Home' });
  }

  // 如果没有问题，继续导航
  next();
});

export default router;
