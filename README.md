# my-admin

## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```

### Lints and fixes files
```
npm run lint
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).

my-admin-frontend/                    # 前端项目根目录
├── public/                           # 公共静态文件（如index.html）
│   └── index.html                    # 单页面应用的 HTML 模板
├── src/                              # 源代码
│   ├── assets/                       # 静态资源（图片、字体等）
│   │   └── styles/                   # 样式文件
│   ├── components/                   # 公共组件
│   │   ├── Header.vue                # 顶部导航栏
│   │   ├── Sidebar.vue               # 侧边栏
│   │   └── Footer.vue                # 页脚
│   ├── pages/                        # 页面组件
│   │   ├── Home.vue                  # 首页
│   │   ├── UserManagement.vue        # 用户管理页面
│   │   ├── RoleManagement.vue        # 角色管理页面
│   │   ├── UserProfile.vue           # 个人资料页面
│   │   └── AccountSecurity.vue       # 安全设置页面
│   ├── router/                       # 路由配置
│   │   └── index.js                  # 路由配置文件
│   ├── store/                        # Vuex 状态管理
│   │   └── index.js                  # Vuex 状态管理
│   ├── utils/                        # 工具函数
│   │   └── axios.js                  # axios 配置及 API 请求封装
│   ├── App.vue                       # 根组件
│   ├── main.js                       # 入口文件
│   └── permission.js                 # 路由权限控制
├── .gitignore                        # Git 忽略文件
├── package.json                      # 前端依赖
└── vue.config.js                     # Vue 配置文件

