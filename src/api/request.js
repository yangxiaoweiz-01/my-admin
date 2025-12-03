import axios from 'axios';
import NProgress from 'nprogress';
import 'nprogress/nprogress.css';

const service = axios.create({
  baseURL: process.env.VUE_APP_BASE_API,
  timeout: 3000
});

service.interceptors.request.use(config => {
  NProgress.start();
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

service.interceptors.response.use(
  response => {
    NProgress.done();
    return response;
  },
  error => {
    NProgress.done();
    console.error('请求错误', error);
    return Promise.reject(error);
  }
);

export default service;
