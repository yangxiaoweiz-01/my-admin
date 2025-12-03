// src/mock/index.js
import Mock from 'mockjs'

// 模拟用户数据
Mock.mock('/api/users', 'get', {
  'code': 200,
  'message': '请求成功',
  'data': {
    'total': 50,  // 总用户数
    'users|10': [{  // 每次请求返回 10 条用户数据
      'id|+1': 1,
      'username': '@cname',  // 随机生成中文姓名
      'email': '@email',  // 随机生成邮箱
      'status|1': ['active', 'inactive'],  // 随机生成用户状态
      'role|1': ['admin', 'user']  // 随机生成角色
    }]
  }
})

Mock.setup({
  timeout: '200-600'  // 模拟延迟
})
