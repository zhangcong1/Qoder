# 技术博客网站前端开发设计文档

## 概述

基于当前Vue.js 2.x项目，开发一个类似稀土掘金的技术博客网站。项目专注于前端界面交互实现，采用模拟数据方式，不涉及后端接口。主要实现文章浏览、分类筛选、用户交互等核心功能。

### 技术栈
- **框架**: Vue.js 2.6.14
- **构建工具**: Vue CLI 5.0
- **样式**: CSS3 + 响应式设计
- **数据**: 本地模拟数据
- **路由**: Vue Router (待添加)
- **状态管理**: Vuex (待添加)

## 组件架构

### 组件层级结构

```mermaid
graph TD
    A[App.vue] --> B[Header 导航栏]
    A --> C[Main 主体区域]
    A --> D[Footer 底部]
    
    B --> B1[Logo]
    B --> B2[Navigation 导航菜单]
    B --> B3[SearchBox 搜索框]
    B --> B4[UserMenu 用户菜单]
    
    C --> C1[Sidebar 侧边栏]
    C --> C2[Content 内容区]
    
    C1 --> C1a[CategoryList 分类列表]
    C1 --> C1b[TagCloud 标签云]
    C1 --> C1c[HotArticles 热门文章]
    
    C2 --> C2a[ArticleList 文章列表]
    C2 --> C2b[ArticleDetail 文章详情]
    C2 --> C2c[Pagination 分页组件]
    
    C2a --> C2a1[ArticleCard 文章卡片]
    C2b --> C2b1[ArticleHeader 文章头部]
    C2b --> C2b2[ArticleContent 文章内容]
    C2b --> C2b3[ArticleActions 文章操作]
    C2b --> C2b4[CommentSection 评论区]
```

### 核心组件定义

#### 1. Header 组件 (Header.vue)
**功能**: 顶部导航栏，包含logo、导航菜单、搜索框、用户菜单
**Props**: 
- `user`: Object - 用户信息
**State**:
- `searchKeyword`: String - 搜索关键词
- `isUserMenuOpen`: Boolean - 用户菜单开启状态

#### 2. ArticleCard 组件 (ArticleCard.vue)
**功能**: 文章卡片展示组件
**Props**:
- `article`: Object - 文章数据对象
  - `id`: Number - 文章ID
  - `title`: String - 文章标题
  - `summary`: String - 文章摘要
  - `author`: Object - 作者信息
  - `publishTime`: String - 发布时间
  - `category`: String - 分类
  - `tags`: Array - 标签数组
  - `viewCount`: Number - 阅读量
  - `likeCount`: Number - 点赞数
  - `commentCount`: Number - 评论数
  - `cover`: String - 封面图片URL

#### 3. ArticleDetail 组件 (ArticleDetail.vue)
**功能**: 文章详情页面
**Props**:
- `articleId`: Number - 文章ID
**State**:
- `article`: Object - 文章详细信息
- `comments`: Array - 评论列表
- `isLiked`: Boolean - 点赞状态
- `isBookmarked`: Boolean - 收藏状态

#### 4. Sidebar 组件 (Sidebar.vue)
**功能**: 侧边栏，包含分类、标签云、热门文章
**State**:
- `categories`: Array - 分类列表
- `tags`: Array - 标签列表
- `hotArticles`: Array - 热门文章列表

## 路由与导航

### 路由配置

```mermaid
graph LR
    A[/ 首页] --> B[文章列表]
    A --> C[/category/:id 分类页]
    A --> D[/article/:id 文章详情]
    A --> E[/tag/:name 标签页]
    A --> F[/search 搜索结果]
    A --> G[/about 关于页面]
```

### 路由表设计

| 路径 | 组件 | 功能描述 |
|------|------|----------|
| `/` | Home.vue | 首页文章列表 |
| `/category/:id` | CategoryPage.vue | 分类文章列表 |
| `/article/:id` | ArticleDetail.vue | 文章详情页 |
| `/tag/:name` | TagPage.vue | 标签文章列表 |
| `/search` | SearchResults.vue | 搜索结果页 |
| `/about` | About.vue | 关于页面 |

### 导航菜单结构

```mermaid
graph TD
    A[主导航] --> A1[首页]
    A --> A2[前端技术]
    A --> A3[后端开发]
    A --> A4[移动开发]
    A --> A5[人工智能]
    A --> A6[开发工具]
    A --> A7[关于]
    
    A2 --> A2a[Vue.js]
    A2 --> A2b[React]
    A2 --> A2c[Angular]
    A2 --> A2d[CSS]
    
    A3 --> A3a[Node.js]
    A3 --> A3b[Java]
    A3 --> A3c[Python]
    A3 --> A3d[数据库]
```

## 样式策略

### 设计系统

#### 色彩规范
- **主色调**: #1e80ff (掘金蓝)
- **辅助色**: #f4f5f5 (背景灰)
- **文字色**: #2e3135 (深灰)
- **次要文字**: #8a919f (中灰)
- **边框色**: #e4e6ea (浅灰)
- **成功色**: #52c41a (绿色)
- **警告色**: #faad14 (橙色)
- **错误色**: #f5222d (红色)

#### 字体规范
- **主字体**: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Ubuntu, sans-serif
- **代码字体**: 'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', Consolas, 'Courier New', monospace

#### 间距系统
- **基础间距**: 4px
- **小间距**: 8px
- **中间距**: 16px
- **大间距**: 24px
- **特大间距**: 32px

### 响应式设计

#### 断点设置
```css
/* 移动端 */
@media (max-width: 768px) { ... }

/* 平板端 */
@media (min-width: 769px) and (max-width: 1024px) { ... }

/* 桌面端 */
@media (min-width: 1025px) { ... }
```

#### 布局适配策略
- **桌面端**: 三栏布局 (侧边栏 + 内容区 + 推荐栏)
- **平板端**: 双栏布局 (内容区 + 侧边栏)
- **移动端**: 单栏布局 + 可折叠侧边栏

## 状态管理

### Vuex Store 结构

```mermaid
graph TD
    A[Store] --> B[modules]
    B --> B1[article 文章模块]
    B --> B2[user 用户模块]  
    B --> B3[category 分类模块]
    B --> B4[search 搜索模块]
    
    B1 --> B1a[state: articles, currentArticle]
    B1 --> B1b[mutations: SET_ARTICLES, SET_CURRENT_ARTICLE]
    B1 --> B1c[actions: fetchArticles, fetchArticleDetail]
    B1 --> B1d[getters: filteredArticles, popularArticles]
    
    B2 --> B2a[state: userInfo, isLoggedIn]
    B2 --> B2b[mutations: SET_USER_INFO, SET_LOGIN_STATUS]
    B2 --> B2c[actions: login, logout]
    
    B3 --> B3a[state: categories, selectedCategory]
    B3 --> B3b[mutations: SET_CATEGORIES, SET_SELECTED_CATEGORY]
    B3 --> B3c[actions: fetchCategories, selectCategory]
    
    B4 --> B4a[state: searchResults, searchKeyword]
    B4 --> B4b[mutations: SET_SEARCH_RESULTS, SET_SEARCH_KEYWORD]
    B4 --> B4c[actions: performSearch, clearSearch]
```

### 数据流设计

```mermaid
sequenceDiagram
    participant U as User
    participant C as Component
    participant A as Actions
    participant M as Mutations
    participant S as State
    participant API as MockAPI
    
    U->>C: 用户操作
    C->>A: dispatch action
    A->>API: 调用模拟API
    API->>A: 返回模拟数据
    A->>M: commit mutation
    M->>S: 更新状态
    S->>C: 状态变更
    C->>U: 更新界面
```

## 数据模拟层

### 模拟数据结构

#### 文章数据模型
```javascript
{
  id: 1,
  title: "Vue 3.0 Composition API 深度解析",
  summary: "详细介绍Vue 3.0中Composition API的使用方法和最佳实践...",
  content: "文章详细内容...",
  author: {
    id: 1,
    name: "张三",
    avatar: "/avatars/avatar1.jpg",
    level: "高级前端工程师"
  },
  publishTime: "2024-01-15T10:30:00Z",
  updateTime: "2024-01-15T10:30:00Z",
  category: {
    id: 1,
    name: "前端技术",
    slug: "frontend"
  },
  tags: ["Vue.js", "JavaScript", "前端框架"],
  cover: "/images/vue3-cover.jpg",
  viewCount: 1250,
  likeCount: 89,
  commentCount: 23,
  bookmarkCount: 45,
  isLiked: false,
  isBookmarked: false
}
```

#### 用户数据模型
```javascript
{
  id: 1,
  username: "techblogger",
  name: "张三",
  email: "zhangsan@example.com",
  avatar: "/avatars/avatar1.jpg",
  bio: "5年前端开发经验，专注于Vue.js生态",
  level: "高级前端工程师",
  followers: 1200,
  following: 350,
  articlesCount: 45,
  likesCount: 890
}
```

#### 分类数据模型
```javascript
{
  id: 1,
  name: "前端技术",
  slug: "frontend",
  description: "前端开发相关技术文章",
  articleCount: 156,
  icon: "frontend-icon.svg",
  color: "#42b883"
}
```

### Mock API 服务

```javascript
// mockAPI.js 结构
const mockAPI = {
  // 文章相关
  getArticles(params) { /* 获取文章列表 */ },
  getArticleDetail(id) { /* 获取文章详情 */ },
  getPopularArticles() { /* 获取热门文章 */ },
  
  // 分类相关
  getCategories() { /* 获取分类列表 */ },
  getArticlesByCategory(categoryId) { /* 按分类获取文章 */ },
  
  // 标签相关
  getTags() { /* 获取标签列表 */ },
  getArticlesByTag(tagName) { /* 按标签获取文章 */ },
  
  // 搜索相关
  searchArticles(keyword) { /* 搜索文章 */ },
  
  // 用户相关
  getUserInfo() { /* 获取用户信息 */ },
  
  // 评论相关
  getComments(articleId) { /* 获取评论列表 */ }
}
```

## 功能模块设计

### 1. 文章列表模块

#### 功能特性
- 无限滚动加载
- 多种排序方式(最新、热门、推荐)
- 卡片式布局展示
- 快速预览功能

#### 交互设计
```mermaid
stateDiagram-v2
    [*] --> Loading: 进入页面
    Loading --> Loaded: 数据加载完成
    Loaded --> LoadingMore: 滚动到底部
    LoadingMore --> Loaded: 更多数据加载完成
    Loaded --> Filtering: 选择分类/标签
    Filtering --> Loaded: 过滤完成
    Loaded --> Searching: 输入搜索
    Searching --> Loaded: 搜索完成
```

### 2. 文章详情模块

#### 功能特性
- Markdown内容渲染
- 代码高亮显示
- 目录导航
- 文章操作(点赞、收藏、分享)
- 评论系统
- 相关文章推荐

#### 组件结构
```mermaid
graph TD
    A[ArticleDetail] --> B[ArticleHeader]
    A --> C[ArticleContent]
    A --> D[ArticleActions]
    A --> E[CommentSection]
    A --> F[RelatedArticles]
    
    B --> B1[标题]
    B --> B2[作者信息]
    B --> B3[发布时间]
    B --> B4[标签列表]
    
    C --> C1[目录导航]
    C --> C2[正文内容]
    C --> C3[代码块]
    
    D --> D1[点赞按钮]
    D --> D2[收藏按钮]
    D --> D3[分享按钮]
    
    E --> E1[评论列表]
    E --> E2[评论输入框]
```

### 3. 搜索模块

#### 搜索功能
- 实时搜索建议
- 搜索历史记录
- 高级搜索筛选
- 搜索结果高亮

#### 搜索流程
```mermaid
sequenceDiagram
    participant U as 用户
    participant S as 搜索框
    participant A as API
    participant R as 结果页
    
    U->>S: 输入关键词
    S->>A: 实时搜索请求
    A->>S: 返回搜索建议
    S->>U: 显示建议列表
    U->>S: 选择建议或回车
    S->>A: 执行搜索
    A->>R: 返回搜索结果
    R->>U: 展示结果页面
```

### 4. 用户交互模块

#### 交互功能
- 文章点赞/取消点赞
- 文章收藏/取消收藏
- 评论发布/删除
- 文章分享

#### 状态管理
```mermaid
stateDiagram-v2
    [*] --> NotInteracted: 初始状态
    NotInteracted --> Liked: 点击点赞
    Liked --> NotInteracted: 取消点赞
    NotInteracted --> Bookmarked: 点击收藏
    Bookmarked --> NotInteracted: 取消收藏
    NotInteracted --> LikedAndBookmarked: 同时点赞收藏
    LikedAndBookmarked --> Liked: 取消收藏
    LikedAndBookmarked --> Bookmarked: 取消点赞
```

## 测试策略

### 单元测试
- **组件测试**: 使用Vue Test Utils测试每个组件的功能
- **工具函数测试**: 测试数据处理、格式化等工具函数
- **Store测试**: 测试Vuex的actions、mutations、getters

### 测试用例示例

#### ArticleCard组件测试
```javascript
describe('ArticleCard.vue', () => {
  test('正确渲染文章信息', () => {
    // 测试组件是否正确显示文章标题、作者、时间等信息
  })
  
  test('点击文章卡片跳转到详情页', () => {
    // 测试路由跳转功能
  })
  
  test('点赞功能正常工作', () => {
    // 测试点赞状态切换和数据更新
  })
})
```

#### 搜索功能测试
```javascript
describe('Search functionality', () => {
  test('输入关键词显示搜索建议', () => {
    // 测试实时搜索建议功能
  })
  
  test('搜索结果正确过滤', () => {
    // 测试搜索结果的准确性
  })
})
```

### 端到端测试
- **用户流程测试**: 模拟用户完整的浏览、搜索、阅读流程
- **响应式测试**: 测试在不同屏幕尺寸下的布局和功能
- **性能测试**: 测试页面加载速度和交互响应时间