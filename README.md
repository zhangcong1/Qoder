# 技术博客网站前端

一个基于 Vue.js 2.x 构建的现代化技术博客网站前端应用，类似稀土掘金的设计风格，提供完整的文章浏览、用户交互、内容管理功能。

## 🚀 技术栈

- **前端框架**: Vue.js 2.6.14
- **路由管理**: Vue Router 3.x
- **状态管理**: Vuex 3.x
- **UI 组件库**: Element UI 2.15.0
- **HTTP 客户端**: Axios 1.6.0
- **样式处理**: SCSS
- **构建工具**: Vue CLI 5.x
- **测试框架**: Jest + Vue Test Utils

## 📁 项目结构

```
src/
├── assets/           # 静态资源
├── components/       # 通用组件
│   ├── AppLayout.vue     # 主布局组件
│   ├── AppHeader.vue     # 顶部导航
│   ├── AppFooter.vue     # 底部信息
│   ├── ArticleCard.vue   # 文章卡片
│   ├── ArticleList.vue   # 文章列表
│   ├── UserAvatar.vue    # 用户头像
│   ├── SearchBox.vue     # 搜索框
│   └── ...
├── views/            # 页面组件
│   ├── Home.vue          # 首页
│   ├── ArticleDetail.vue # 文章详情
│   └── UserCenter.vue    # 用户中心
├── router/           # 路由配置
├── store/            # Vuex 状态管理
│   ├── modules/
│   │   ├── user.js       # 用户模块
│   │   ├── article.js    # 文章模块
│   │   ├── ui.js         # UI状态模块
│   │   └── search.js     # 搜索模块
│   └── index.js
├── services/         # API服务层
├── utils/            # 工具函数
├── styles/           # 全局样式
│   ├── variables.scss    # CSS变量
│   ├── reset.scss        # 重置样式
│   ├── base.scss         # 基础样式
│   └── ...
└── plugins/          # 插件配置
```

## ✨ 主要功能

### 🏠 首页功能
- 文章列表展示（瀑布流布局）
- 分类标签筛选
- 热门文章轮播
- 实时搜索
- 无限滚动加载

### 📖 文章功能
- 文章详情展示
- Markdown 渲染
- 代码高亮
- 点赞收藏功能
- 评论互动
- 文章分享

### 👤 用户功能
- 用户认证（登录/注册）
- 个人中心
- 文章发布
- 收藏夹管理
- 关注系统

### 🔍 搜索功能
- 实时搜索建议
- 搜索历史
- 高级筛选
- 搜索结果高亮

### 📱 响应式设计
- 移动端适配
- 平板端优化
- 桌面端完整体验

## 🛠️ 安装和运行

### 环境要求
- Node.js >= 14.0.0
- npm >= 6.0.0 或 yarn >= 1.22.0

### 安装依赖
```bash
npm install
# 或
yarn install
```

### 开发环境运行
```bash
npm run serve
# 或
yarn serve
```

访问 http://localhost:8080 查看应用

### 生产环境构建
```bash
npm run build
# 或
yarn build
```

### 运行测试
```bash
# 运行单元测试
npm run test:unit

# 监听模式运行测试
npm run test:watch

# 生成测试覆盖率报告
npm run test:coverage
```

### 代码检查
```bash
npm run lint
# 或
yarn lint
```

## 🎨 设计系统

项目采用统一的设计系统，包含：

- **颜色系统**: 主色调、辅助色、语义色
- **字体系统**: 字体大小、行高、字重规范
- **间距系统**: 统一的间距尺度
- **组件规范**: 统一的组件设计原则
- **响应式断点**: 移动端、平板、桌面端适配

## 📊 状态管理

使用 Vuex 进行状态管理，分为以下模块：

- **user**: 用户信息、认证状态
- **article**: 文章数据、列表状态
- **ui**: 界面状态、主题设置
- **search**: 搜索状态、历史记录

## 🔧 配置说明

### 环境变量
创建 `.env.local` 文件配置本地环境变量：

```env
# API 基础地址
VUE_APP_API_BASE_URL=http://localhost:3000/api

# 应用标题
VUE_APP_TITLE=技术博客
```

### Vue CLI 配置
详细配置请查看 `vue.config.js` 文件。

## 🧪 测试

项目使用 Jest 和 Vue Test Utils 进行单元测试，包含：

- 组件测试
- Vuex store 测试
- 工具函数测试
- API 服务测试

测试文件位于 `tests/unit/` 目录下。

## 📝 开发规范

- 遵循 Vue.js 官方风格指南
- 使用 ESLint 进行代码检查
- 组件命名采用 PascalCase
- 文件命名采用 kebab-case
- 提交信息遵循 Conventional Commits 规范

## 🚀 部署

### Nginx 配置示例
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location /api/ {
        proxy_pass http://your-api-server;
    }
}
```

## 🤝 贡献

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

MIT License

## 📞 联系

如有问题或建议，请联系：
- Email: your-email@example.com
- GitHub: @your-username

---

⭐ 如果这个项目对你有帮助，请给个 Star！
