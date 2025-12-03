// src/store/index.js
import { createStore } from 'vuex';  // 使用 vuex 4.x 的 createStore 方法
import axios from '../api/request';  // 引入 axios

export default createStore({
  state: {
    token: localStorage.getItem('token') || '',
    user: JSON.parse(localStorage.getItem('user')) || null,
    role: localStorage.getItem('role') || 'user',
  },
  mutations: {
    setToken(state, token) {
      state.token = token;
      localStorage.setItem('token', token);
    },
    setUser(state, user) {
      state.user = user;
      localStorage.setItem('user', JSON.stringify(user));
    },
    setRole(state, role) {
      state.role = role;
      localStorage.setItem('role', role);
    },
    logout(state) {
      state.token = '';
      state.user = null;
      state.role = 'user';
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('role');
    }
  },
  actions: {
    // 登录操作
    async login({ commit }, { username, password }) {
      try {
        const response = await axios.post('/login', { username, password });
        const { token, user, role } = response.data;

        commit('setToken', token);
        commit('setUser', user);
        commit('setRole', role);

        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('role', role);

        return response.data;
      } catch (error) {
        console.error('登录失败', error);
        throw error;  // 抛出错误，以便在组件中处理
      }
    },

    // 注册操作
    async register({ commit }, { username, email, password }) {
      try {
        const response = await axios.post('/register', { username, email, password });
        const { token, user } = response.data;

        commit('setToken', token);
        commit('setUser', user);

        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));

        return response.data;
      } catch (error) {
        console.error('注册失败', error);
        throw error; // 抛出错误以供外部捕获
      }
    },
  },
  modules: {}
});
