// 文章分类常量
export const ARTICLE_CATEGORIES = [
  { value: 'frontend', label: '前端', icon: 'el-icon-monitor' },
  { value: 'backend', label: '后端', icon: 'el-icon-cpu' },
  { value: 'mobile', label: '移动开发', icon: 'el-icon-mobile-phone' },
  { value: 'ai', label: '人工智能', icon: 'el-icon-magic-stick' },
  { value: 'devtools', label: '开发工具', icon: 'el-icon-tools' },
  { value: 'career', label: '代码人生', icon: 'el-icon-user' },
  { value: 'reading', label: '阅读', icon: 'el-icon-reading' }
]

// 文章排序方式
export const ARTICLE_SORT_OPTIONS = [
  { value: 'hot', label: '综合排序' },
  { value: 'newest', label: '最新发布' },
  { value: 'popular', label: '最多点赞' },
  { value: 'commented', label: '最多评论' }
]

// 用户角色
export const USER_ROLES = {
  ADMIN: 'admin',
  MODERATOR: 'moderator',
  USER: 'user',
  GUEST: 'guest'
}

// 文章状态
export const ARTICLE_STATUS = {
  DRAFT: 'draft',
  PUBLISHED: 'published',
  ARCHIVED: 'archived',
  DELETED: 'deleted'
}

// 评论状态
export const COMMENT_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
  DELETED: 'deleted'
}

// 通知类型
export const NOTIFICATION_TYPES = {
  LIKE: 'like',
  COMMENT: 'comment',
  FOLLOW: 'follow',
  SYSTEM: 'system'
}

// 响应式断点
export const BREAKPOINTS = {
  MOBILE: 768,
  TABLET: 1024,
  DESKTOP: 1200,
  WIDE: 1440
}

// 文件上传限制
export const UPLOAD_LIMITS = {
  IMAGE: {
    MAX_SIZE: 5 * 1024 * 1024, // 5MB
    ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
  },
  AVATAR: {
    MAX_SIZE: 2 * 1024 * 1024, // 2MB
    ALLOWED_TYPES: ['image/jpeg', 'image/png']
  },
  DOCUMENT: {
    MAX_SIZE: 10 * 1024 * 1024, // 10MB
    ALLOWED_TYPES: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
  }
}

// 默认用户头像
export const DEFAULT_AVATAR = '/images/default-avatar.png'

// 默认文章封面
export const DEFAULT_COVER = '/images/default-cover.jpg'

// API错误代码
export const API_ERROR_CODES = {
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  VALIDATION_ERROR: 422,
  RATE_LIMIT: 429,
  SERVER_ERROR: 500
}

// 本地存储键名
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER_INFO: 'userInfo',
  THEME: 'theme',
  LANGUAGE: 'language',
  SEARCH_HISTORY: 'searchHistory',
  READ_HISTORY: 'readHistory',
  DRAFT_CONTENT: 'draftContent'
}

// 正则表达式
export const REGEX = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE: /^1[3-9]\d{9}$/,
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/,
  USERNAME: /^[a-zA-Z0-9_]{3,20}$/,
  URL: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/
}

// 颜色主题
export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  AUTO: 'auto'
}

// 语言选项
export const LANGUAGES = [
  { value: 'zh-CN', label: '简体中文' },
  { value: 'en-US', label: 'English' }
]

// 文章标签颜色
export const TAG_COLORS = [
  '#f56c6c',
  '#e6a23c',
  '#5cb87a',
  '#1989fa',
  '#6f7ad3',
  '#9c26b0',
  '#ed4014',
  '#19be6b',
  '#ff9900',
  '#2d8cf0'
]

// 编辑器工具栏配置
export const EDITOR_TOOLBAR = [
  'bold',
  'italic',
  'underline',
  'strikethrough',
  '|',
  'heading-1',
  'heading-2',
  'heading-3',
  '|',
  'quote',
  'unordered-list',
  'ordered-list',
  '|',
  'link',
  'image',
  'code',
  'table',
  '|',
  'preview',
  'fullscreen'
]

// 分页默认设置
export const PAGINATION_DEFAULTS = {
  PAGE_SIZE: 20,
  PAGE_SIZES: [10, 20, 50, 100],
  CURRENT_PAGE: 1
}

// 动画持续时间
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500
}

// 防抖节流默认延迟
export const DEBOUNCE_DELAY = 300
export const THROTTLE_DELAY = 100

// 图片压缩质量
export const IMAGE_QUALITY = 0.8

// 缓存键名
export const CACHE_KEYS = {
  HOT_TAGS: 'hotTags',
  RECOMMEND_AUTHORS: 'recommendAuthors',
  CATEGORIES: 'categories'
}

// 缓存过期时间（毫秒）
export const CACHE_EXPIRES = {
  SHORT: 5 * 60 * 1000, // 5分钟
  MEDIUM: 30 * 60 * 1000, // 30分钟
  LONG: 2 * 60 * 60 * 1000, // 2小时
  VERY_LONG: 24 * 60 * 60 * 1000 // 24小时
}