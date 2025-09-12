// 模拟数据
export const articles = [
  {
    id: 1,
    title: "Vue 3.0 Composition API 深度解析",
    summary: "详细介绍Vue 3.0中Composition API的使用方法和最佳实践，帮助开发者更好地理解和使用这一全新的API设计...",
    content: `
# Vue 3.0 Composition API 深度解析

Vue 3.0 带来了许多令人兴奋的新特性，其中最重要的就是 Composition API。这个新的API设计为Vue带来了更好的逻辑复用、更好的TypeScript支持，以及更灵活的组织代码的方式。

## 什么是 Composition API？

Composition API 是Vue 3.0中引入的一套基于函数的API，它提供了一种更灵活的方式来编写组件逻辑。与传统的Options API不同，Composition API允许我们将相关的逻辑组合在一起。

## 基本用法

\`\`\`javascript
import { ref, computed, onMounted } from 'vue'

export default {
  setup() {
    const count = ref(0)
    const doubleCount = computed(() => count.value * 2)
    
    const increment = () => {
      count.value++
    }
    
    onMounted(() => {
      console.log('组件已挂载')
    })
    
    return {
      count,
      doubleCount,
      increment
    }
  }
}
\`\`\`

## 优势

1. **更好的逻辑复用**：可以将相关逻辑提取到组合函数中
2. **更好的TypeScript支持**：函数式API天然支持类型推导
3. **更灵活的代码组织**：相关逻辑可以放在一起，而不是分散在不同的选项中

## 总结

Composition API为Vue开发者提供了一种全新的编写组件的方式，虽然学习曲线可能会比较陡峭，但是它带来的好处是显而易见的。
    `,
    author: {
      id: 1,
      name: "张伟",
      avatar: "https://picsum.photos/40/40?random=1",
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
    cover: "https://picsum.photos/300/200?random=1",
    viewCount: 1250,
    likeCount: 89,
    commentCount: 23,
    bookmarkCount: 45,
    isLiked: false,
    isBookmarked: false
  },
  {
    id: 2,
    title: "React Hooks 实战指南",
    summary: "从基础到进阶，全面解析React Hooks的使用技巧和最佳实践，包含自定义Hook的开发方法...",
    content: `
# React Hooks 实战指南

React Hooks是React 16.8引入的重要特性，它让函数组件拥有了状态管理和生命周期的能力。

## 常用Hooks

### useState
\`\`\`javascript
const [count, setCount] = useState(0)
\`\`\`

### useEffect
\`\`\`javascript
useEffect(() => {
  document.title = \`点击了 \${count} 次\`
}, [count])
\`\`\`

### 自定义Hook
\`\`\`javascript
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue)
  
  const increment = () => setCount(count + 1)
  const decrement = () => setCount(count - 1)
  
  return { count, increment, decrement }
}
\`\`\`

## 最佳实践

1. 遵循Hooks规则
2. 合理使用依赖数组
3. 避免在循环或条件语句中使用Hooks
    `,
    author: {
      id: 2,
      name: "李明",
      avatar: "https://picsum.photos/40/40?random=2",
      level: "资深前端架构师"
    },
    publishTime: "2024-01-14T14:20:00Z",
    updateTime: "2024-01-14T14:20:00Z",
    category: {
      id: 1,
      name: "前端技术",
      slug: "frontend"
    },
    tags: ["React", "JavaScript", "Hooks"],
    cover: "https://picsum.photos/300/200?random=2",
    viewCount: 980,
    likeCount: 67,
    commentCount: 15,
    bookmarkCount: 32,
    isLiked: false,
    isBookmarked: false
  },
  {
    id: 3,
    title: "Node.js 微服务架构实践",
    summary: "基于Node.js构建微服务架构的完整指南，包含服务发现、负载均衡、监控等核心内容...",
    content: `
# Node.js 微服务架构实践

微服务架构是现代软件开发的重要趋势，Node.js凭借其轻量级和高性能的特性，成为构建微服务的热门选择。

## 微服务架构优势

1. **服务独立**：每个服务可以独立开发、部署和扩展
2. **技术多样性**：不同服务可以使用不同的技术栈
3. **故障隔离**：单个服务的故障不会影响整个系统

## 核心组件

### API Gateway
\`\`\`javascript
const express = require('express')
const httpProxy = require('http-proxy-middleware')

const app = express()

app.use('/user', httpProxy({
  target: 'http://user-service:3001',
  changeOrigin: true
}))

app.use('/order', httpProxy({
  target: 'http://order-service:3002',
  changeOrigin: true
}))
\`\`\`

### 服务注册与发现
使用Consul或etcd实现服务注册与发现机制。

### 配置管理
集中化配置管理，支持动态配置更新。

## 最佳实践

1. 合理划分服务边界
2. 实现健康检查
3. 完善的日志和监控
4. 使用容器化部署
    `,
    author: {
      id: 3,
      name: "王芳",
      avatar: "https://picsum.photos/40/40?random=3",
      level: "后端技术专家"
    },
    publishTime: "2024-01-13T09:15:00Z",
    updateTime: "2024-01-13T09:15:00Z",
    category: {
      id: 2,
      name: "后端开发",
      slug: "backend"
    },
    tags: ["Node.js", "微服务", "架构设计"],
    cover: "https://picsum.photos/300/200?random=3",
    viewCount: 1580,
    likeCount: 124,
    commentCount: 31,
    bookmarkCount: 89,
    isLiked: false,
    isBookmarked: false
  },
  {
    id: 4,
    title: "Flutter 跨平台开发实战",
    summary: "深入探讨Flutter框架的核心概念、组件系统和状态管理，分享跨平台移动应用开发的实战经验...",
    content: `
# Flutter 跨平台开发实战

Flutter是Google推出的跨平台移动应用开发框架，使用Dart语言编写，可以同时构建iOS和Android应用。

## Flutter核心概念

### Widget
Flutter中一切皆Widget，Widget是Flutter应用的基本构建块。

\`\`\`dart
class MyWidget extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Container(
      child: Text('Hello Flutter'),
    );
  }
}
\`\`\`

### 状态管理
\`\`\`dart
class CounterWidget extends StatefulWidget {
  @override
  _CounterWidgetState createState() => _CounterWidgetState();
}

class _CounterWidgetState extends State<CounterWidget> {
  int _counter = 0;

  void _incrementCounter() {
    setState(() {
      _counter++;
    });
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text('计数: $_counter'),
        ElevatedButton(
          onPressed: _incrementCounter,
          child: Text('增加'),
        ),
      ],
    );
  }
}
\`\`\`

## 开发优势

1. **一套代码，多端运行**
2. **热重载，快速开发**
3. **性能接近原生**
4. **丰富的Widget库**

## 实战技巧

1. 合理使用StatelessWidget和StatefulWidget
2. 学会使用Provider进行状态管理
3. 掌握布局Widget的使用
4. 优化应用性能
    `,
    author: {
      id: 4,
      name: "刘强",
      avatar: "https://picsum.photos/40/40?random=4",
      level: "移动端技术负责人"
    },
    publishTime: "2024-01-12T16:45:00Z",
    updateTime: "2024-01-12T16:45:00Z",
    category: {
      id: 3,
      name: "移动开发",
      slug: "mobile"
    },
    tags: ["Flutter", "Dart", "跨平台", "移动开发"],
    cover: "https://picsum.photos/300/200?random=4",
    viewCount: 1120,
    likeCount: 92,
    commentCount: 18,
    bookmarkCount: 56,
    isLiked: false,
    isBookmarked: false
  },
  {
    id: 5,
    title: "深度学习在计算机视觉中的应用",
    summary: "探讨深度学习技术在图像识别、目标检测、语义分割等计算机视觉任务中的应用和发展趋势...",
    content: `
# 深度学习在计算机视觉中的应用

深度学习技术在计算机视觉领域取得了突破性进展，从图像分类到目标检测，再到语义分割，深度学习都展现出了强大的能力。

## 核心技术

### 卷积神经网络(CNN)
CNN是计算机视觉的基础架构：

\`\`\`python
import torch
import torch.nn as nn

class SimpleCNN(nn.Module):
    def __init__(self, num_classes=10):
        super(SimpleCNN, self).__init__()
        self.conv1 = nn.Conv2d(3, 32, 3, padding=1)
        self.conv2 = nn.Conv2d(32, 64, 3, padding=1)
        self.pool = nn.MaxPool2d(2, 2)
        self.fc1 = nn.Linear(64 * 8 * 8, 512)
        self.fc2 = nn.Linear(512, num_classes)
        self.relu = nn.ReLU()
        
    def forward(self, x):
        x = self.pool(self.relu(self.conv1(x)))
        x = self.pool(self.relu(self.conv2(x)))
        x = x.view(-1, 64 * 8 * 8)
        x = self.relu(self.fc1(x))
        x = self.fc2(x)
        return x
\`\`\`

### 目标检测算法

#### YOLO系列
- YOLOv1: 单阶段检测的开创者
- YOLOv5: 平衡准确率和速度
- YOLOv8: 最新的SOTA模型

#### R-CNN系列
- R-CNN: 两阶段检测的奠基者
- Fast R-CNN: 提升检测速度
- Faster R-CNN: 端到端训练

### 语义分割

#### FCN (Fully Convolutional Networks)
\`\`\`python
class FCN(nn.Module):
    def __init__(self, num_classes):
        super(FCN, self).__init__()
        # 编码器
        self.encoder = torchvision.models.resnet50(pretrained=True)
        # 解码器
        self.decoder = nn.ConvTranspose2d(2048, num_classes, 32, stride=32)
        
    def forward(self, x):
        features = self.encoder(x)
        output = self.decoder(features)
        return output
\`\`\`

## 应用场景

1. **自动驾驶**: 道路检测、车辆识别、行人检测
2. **医疗影像**: 病灶检测、器官分割、疾病诊断
3. **安防监控**: 人脸识别、行为分析、异常检测
4. **工业检测**: 缺陷检测、质量控制、自动化生产

## 发展趋势

1. **Transformer在视觉中的应用**: Vision Transformer (ViT)
2. **自监督学习**: 减少对标注数据的依赖
3. **轻量化模型**: MobileNet, EfficientNet
4. **多模态融合**: 结合文本、语音等多种模态

## 实践建议

1. 掌握PyTorch/TensorFlow等深度学习框架
2. 理解数据预处理和数据增强技术
3. 学会模型调优和超参数搜索
4. 关注最新的研究进展和开源项目
    `,
    author: {
      id: 5,
      name: "陈华",
      avatar: "https://picsum.photos/40/40?random=5",
      level: "AI算法工程师"
    },
    publishTime: "2024-01-11T11:30:00Z",
    updateTime: "2024-01-11T11:30:00Z",
    category: {
      id: 4,
      name: "人工智能",
      slug: "ai"
    },
    tags: ["深度学习", "计算机视觉", "CNN", "PyTorch"],
    cover: "https://picsum.photos/300/200?random=5",
    viewCount: 2100,
    likeCount: 156,
    commentCount: 42,
    bookmarkCount: 98,
    isLiked: false,
    isBookmarked: false
  },
  {
    id: 6,
    title: "Docker容器化开发最佳实践",
    summary: "全面介绍Docker容器技术的核心概念、实用命令和在开发环境中的最佳实践，助力现代化开发流程...",
    content: `
# Docker容器化开发最佳实践

Docker已经成为现代软件开发和部署的标准工具，它通过容器技术实现了应用的标准化打包和部署。

## Docker基础概念

### 镜像(Image)
Docker镜像是一个只读的模板，用于创建容器。

\`\`\`dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

### 容器(Container)
容器是镜像的运行实例。

\`\`\`bash
# 运行容器
docker run -d -p 3000:3000 --name myapp myapp:latest

# 查看容器日志
docker logs myapp

# 进入容器
docker exec -it myapp /bin/bash
\`\`\`

### 数据卷(Volume)
用于持久化存储数据。

\`\`\`bash
# 创建数据卷
docker volume create mydata

# 使用数据卷
docker run -v mydata:/data myapp:latest
\`\`\`

## Docker Compose

用于定义和运行多容器应用：

\`\`\`yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    depends_on:
      - db
  
  db:
    image: postgres:13
    environment:
      POSTGRES_DB: myapp
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
    volumes:
      - db_data:/var/lib/postgresql/data

volumes:
  db_data:
\`\`\`

## 最佳实践

### 1. 优化镜像大小
- 使用精简的基础镜像
- 多阶段构建
- 清理不必要的文件

\`\`\`dockerfile
# 多阶段构建示例
FROM node:16-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:16-alpine AS runtime
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

### 2. 安全性考虑
- 不使用root用户运行容器
- 及时更新基础镜像
- 扫描镜像漏洞

\`\`\`dockerfile
# 创建非root用户
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001
USER nextjs
\`\`\`

### 3. 日志管理
- 配置日志驱动
- 集中化日志收集
- 日志轮转

### 4. 健康检查
\`\`\`dockerfile
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \\
  CMD curl -f http://localhost:3000/health || exit 1
\`\`\`

## 开发环境集成

### 1. 本地开发
\`\`\`bash
# 开发环境运行
docker run -v $(pwd):/app -p 3000:3000 node:16-alpine npm run dev
\`\`\`

### 2. CI/CD集成
\`\`\`yaml
# GitHub Actions示例
- name: Build Docker image
  run: docker build -t myapp:latest .

- name: Push to registry
  run: docker push myapp:latest
\`\`\`

## 容器监控

### 1. 资源监控
\`\`\`bash
# 查看容器资源使用情况
docker stats

# 限制容器资源
docker run --memory=512m --cpus=1 myapp:latest
\`\`\`

### 2. 日志监控
使用ELK Stack或Prometheus+Grafana进行监控。

## 总结

Docker容器化技术为现代软件开发带来了标准化、可移植性和可扩展性。掌握Docker的核心概念和最佳实践，能够显著提升开发效率和部署质量。

关键要点：
- 理解镜像、容器、数据卷等核心概念
- 掌握Dockerfile编写技巧
- 使用Docker Compose管理多容器应用
- 注重安全性和性能优化
- 集成到CI/CD流程中
    `,
    author: {
      id: 6,
      name: "赵敏",
      avatar: "https://picsum.photos/40/40?random=6",
      level: "DevOps工程师"
    },
    publishTime: "2024-01-10T08:20:00Z",
    updateTime: "2024-01-10T08:20:00Z",
    category: {
      id: 5,
      name: "开发工具",
      slug: "devtools"
    },
    tags: ["Docker", "容器化", "DevOps", "部署"],
    cover: "https://picsum.photos/300/200?random=6",
    viewCount: 1680,
    likeCount: 118,
    commentCount: 29,
    bookmarkCount: 75,
    isLiked: false,
    isBookmarked: false
  }
]

export const categories = [
  {
    id: 1,
    name: "前端技术",
    slug: "frontend",
    description: "前端开发相关技术文章",
    articleCount: 156,
    icon: "🎨",
    color: "#42b883"
  },
  {
    id: 2,
    name: "后端开发",
    slug: "backend",
    description: "后端开发技术和架构设计",
    articleCount: 98,
    icon: "⚙️",
    color: "#f39c12"
  },
  {
    id: 3,
    name: "移动开发",
    slug: "mobile",
    description: "iOS、Android及跨平台开发",
    articleCount: 67,
    icon: "📱",
    color: "#e74c3c"
  },
  {
    id: 4,
    name: "人工智能",
    slug: "ai",
    description: "机器学习、深度学习等AI技术",
    articleCount: 89,
    icon: "🤖",
    color: "#9b59b6"
  },
  {
    id: 5,
    name: "开发工具",
    slug: "devtools",
    description: "开发工具、部署运维相关",
    articleCount: 45,
    icon: "🔧",
    color: "#1abc9c"
  }
]

export const tags = [
  "Vue.js", "React", "Angular", "JavaScript", "TypeScript",
  "Node.js", "Python", "Java", "Go", "Rust",
  "iOS", "Android", "Flutter", "React Native",
  "机器学习", "深度学习", "数据科学", "算法",
  "Docker", "Kubernetes", "CI/CD", "AWS", "微服务"
]

export const users = [
  {
    id: 1,
    username: "zhangwei",
    name: "张伟",
    email: "zhangwei@example.com",
    avatar: "https://picsum.photos/40/40?random=1",
    bio: "5年前端开发经验，专注于Vue.js生态",
    level: "高级前端工程师",
    followers: 1200,
    following: 350,
    articlesCount: 45,
    likesCount: 890
  },
  {
    id: 2,
    username: "liming",
    name: "李明",
    email: "liming@example.com",
    avatar: "https://picsum.photos/40/40?random=2",
    bio: "资深前端架构师，React技术专家",
    level: "资深前端架构师",
    followers: 2100,
    following: 180,
    articlesCount: 78,
    likesCount: 1560
  }
]

export const comments = [
  {
    id: 1,
    articleId: 1,
    userId: 2,
    user: {
      id: 2,
      name: "李明",
      avatar: "https://picsum.photos/40/40?random=2",
      level: "资深前端架构师"
    },
    content: "写得很详细，对Composition API的理解很深入！特别是关于setup函数和响应式原理的解释，让我受益匪浅。",
    publishTime: "2024-01-15T12:30:00Z",
    likeCount: 8,
    isLiked: false,
    parentId: null,
    replies: [
      {
        id: 2,
        articleId: 1,
        userId: 1,
        parentId: 1,
        user: {
          id: 1,
          name: "张伟",
          avatar: "https://picsum.photos/40/40?random=1",
          level: "高级前端工程师"
        },
        content: "谢谢，后续会继续分享更多Vue 3相关内容，包括性能优化和最佳实践。",
        publishTime: "2024-01-15T13:15:00Z",
        likeCount: 3,
        isLiked: false
      },
      {
        id: 15,
        articleId: 1,
        userId: 3,
        parentId: 1,
        user: {
          id: 3,
          name: "王芳",
          avatar: "https://picsum.photos/40/40?random=3",
          level: "后端技术专家"
        },
        content: "@李明 同感，作为后端开发者也从中学到了很多前端的知识。",
        publishTime: "2024-01-15T14:20:00Z",
        likeCount: 1,
        isLiked: false
      }
    ]
  },
  {
    id: 3,
    articleId: 1,
    userId: 4,
    user: {
      id: 4,
      name: "刘强",
      avatar: "https://picsum.photos/40/40?random=4",
      level: "移动端技术负责人"
    },
    content: "Composition API确实是Vue 3的一大亮点，不过对于初学者来说可能需要一些时间适应。建议可以结合实际项目来学习。",
    publishTime: "2024-01-15T15:45:00Z",
    likeCount: 12,
    isLiked: false,
    parentId: null,
    replies: []
  },
  {
    id: 4,
    articleId: 2,
    userId: 5,
    user: {
      id: 5,
      name: "陈华",
      avatar: "https://picsum.photos/40/40?random=5",
      level: "AI算法工程师"
    },
    content: "React Hooks的文章写得很棒！自定义Hook的部分特别实用，已经在项目中应用了。",
    publishTime: "2024-01-14T16:20:00Z",
    likeCount: 6,
    isLiked: false,
    parentId: null,
    replies: [
      {
        id: 5,
        articleId: 2,
        userId: 2,
        parentId: 4,
        user: {
          id: 2,
          name: "李明",
          avatar: "https://picsum.photos/40/40?random=2",
          level: "资深前端架构师"
        },
        content: "@陈华 很高兴文章对你有帮助！自定义Hook确实是React的强大特性。",
        publishTime: "2024-01-14T17:30:00Z",
        likeCount: 2,
        isLiked: false
      }
    ]
  },
  {
    id: 6,
    articleId: 2,
    userId: 6,
    user: {
      id: 6,
      name: "赵敏",
      avatar: "https://picsum.photos/40/40?random=6",
      level: "DevOps工程师"
    },
    content: "useEffect的依赖数组部分讲得很清楚，之前经常在这里踩坑。",
    publishTime: "2024-01-14T18:10:00Z",
    likeCount: 4,
    isLiked: false,
    parentId: null,
    replies: []
  },
  {
    id: 7,
    articleId: 3,
    userId: 1,
    user: {
      id: 1,
      name: "张伟",
      avatar: "https://picsum.photos/40/40?random=1",
      level: "高级前端工程师"
    },
    content: "微服务架构的文章非常详细！特别是API Gateway的实现部分，对我们正在进行的项目很有帮助。",
    publishTime: "2024-01-13T10:45:00Z",
    likeCount: 15,
    isLiked: false,
    parentId: null,
    replies: [
      {
        id: 8,
        articleId: 3,
        userId: 3,
        parentId: 7,
        user: {
          id: 3,
          name: "王芳",
          avatar: "https://picsum.photos/40/40?random=3",
          level: "后端技术专家"
        },
        content: "@张伟 感谢反馈！如果在实施过程中遇到问题，欢迎随时交流讨论。",
        publishTime: "2024-01-13T11:20:00Z",
        likeCount: 5,
        isLiked: false
      }
    ]
  },
  {
    id: 9,
    articleId: 4,
    userId: 2,
    user: {
      id: 2,
      name: "李明",
      avatar: "https://picsum.photos/40/40?random=2",
      level: "资深前端架构师"
    },
    content: "Flutter的跨平台开发确实很强大，不过在性能调优方面还需要多多实践。期待更多关于Flutter性能优化的文章。",
    publishTime: "2024-01-12T19:30:00Z",
    likeCount: 9,
    isLiked: false,
    parentId: null,
    replies: []
  },
  {
    id: 10,
    articleId: 5,
    userId: 6,
    user: {
      id: 6,
      name: "赵敏",
      avatar: "https://picsum.photos/40/40?random=6",
      level: "DevOps工程师"
    },
    content: "深度学习在计算机视觉的应用真的很广泛，文章中的代码示例很实用！已经在我们的项目中尝试应用。",
    publishTime: "2024-01-11T14:15:00Z",
    likeCount: 11,
    isLiked: false,
    parentId: null,
    replies: [
      {
        id: 11,
        articleId: 5,
        userId: 5,
        parentId: 10,
        user: {
          id: 5,
          name: "陈华",
          avatar: "https://picsum.photos/40/40?random=5",
          level: "AI算法工程师"
        },
        content: "@赵敏 很高兴对你有帮助！如果在实际应用中遇到问题，可以一起探讨。",
        publishTime: "2024-01-11T15:30:00Z",
        likeCount: 3,
        isLiked: false
      },
      {
        id: 12,
        articleId: 5,
        userId: 4,
        parentId: 10,
        user: {
          id: 4,
          name: "刘强",
          avatar: "https://picsum.photos/40/40?random=4",
          level: "移动端技术负责人"
        },
        content: "对于移动端的AI应用，还需要考虑模型大小和推理速度的平衡。",
        publishTime: "2024-01-11T16:45:00Z",
        likeCount: 7,
        isLiked: false
      }
    ]
  },
  {
    id: 13,
    articleId: 6,
    userId: 1,
    user: {
      id: 1,
      name: "张伟",
      avatar: "https://picsum.photos/40/40?random=1",
      level: "高级前端工程师"
    },
    content: "Docker容器化的最佳实践写得很全面，多阶段构建的例子特别有用。我们团队正准备迁移到容器化部署。",
    publishTime: "2024-01-10T09:20:00Z",
    likeCount: 13,
    isLiked: false,
    parentId: null,
    replies: [
      {
        id: 14,
        articleId: 6,
        userId: 6,
        parentId: 13,
        user: {
          id: 6,
          name: "赵敏",
          avatar: "https://picsum.photos/40/40?random=6",
          level: "DevOps工程师"
        },
        content: "@张伟 如果在容器化迁移过程中遇到问题，随时可以交流。建议先从简单的服务开始。",
        publishTime: "2024-01-10T10:15:00Z",
        likeCount: 4,
        isLiked: false
      }
    ]
  }
]

// Mock API 服务
export const mockAPI = {
  // 文章相关
  getArticles(params = {}) {
    const { category, tag, page = 1, limit = 10, sort = 'latest' } = params
    let filteredArticles = [...articles]
    
    if (category) {
      filteredArticles = filteredArticles.filter(article => 
        article.category.slug === category
      )
    }
    
    if (tag) {
      filteredArticles = filteredArticles.filter(article => 
        article.tags.includes(tag)
      )
    }
    
    // 排序
    if (sort === 'popular') {
      filteredArticles.sort((a, b) => b.viewCount - a.viewCount)
    } else if (sort === 'likes') {
      filteredArticles.sort((a, b) => b.likeCount - a.likeCount)
    } else {
      filteredArticles.sort((a, b) => new Date(b.publishTime) - new Date(a.publishTime))
    }
    
    const start = (page - 1) * limit
    const end = start + limit
    
    return {
      data: filteredArticles.slice(start, end),
      total: filteredArticles.length,
      page,
      limit
    }
  },
  
  getArticleDetail(id) {
    return articles.find(article => article.id === parseInt(id))
  },
  
  getPopularArticles(limit = 5) {
    return [...articles]
      .sort((a, b) => b.viewCount - a.viewCount)
      .slice(0, limit)
  },
  
  // 分类相关
  getCategories() {
    return categories
  },
  
  getArticlesByCategory(categoryId, params = {}) {
    const category = categories.find(cat => cat.id === parseInt(categoryId))
    if (!category) return { data: [], total: 0 }
    
    return this.getArticles({ ...params, category: category.slug })
  },
  
  // 标签相关
  getTags() {
    return tags
  },
  
  getArticlesByTag(tagName, params = {}) {
    return this.getArticles({ ...params, tag: tagName })
  },
  
  // 搜索相关
  searchArticles(keyword, params = {}) {
    const { page = 1, limit = 10 } = params
    const filteredArticles = articles.filter(article =>
      article.title.toLowerCase().includes(keyword.toLowerCase()) ||
      article.summary.toLowerCase().includes(keyword.toLowerCase()) ||
      article.tags.some(tag => tag.toLowerCase().includes(keyword.toLowerCase()))
    )
    
    const start = (page - 1) * limit
    const end = start + limit
    
    return {
      data: filteredArticles.slice(start, end),
      total: filteredArticles.length,
      page,
      limit,
      keyword
    }
  },
  
  // 用户相关
  getUserInfo(userId) {
    return users.find(user => user.id === parseInt(userId))
  },
  
  // 评论相关
  getComments(articleId, params = {}) {
    const { page = 1, limit = 10, sort = 'latest' } = params
    let articleComments = comments.filter(comment => comment.articleId === parseInt(articleId) && !comment.parentId)
    
    // 排序
    if (sort === 'popular') {
      articleComments.sort((a, b) => b.likeCount - a.likeCount)
    } else {
      articleComments.sort((a, b) => new Date(b.publishTime) - new Date(a.publishTime))
    }
    
    const start = (page - 1) * limit
    const end = start + limit
    
    return {
      data: articleComments.slice(start, end),
      total: articleComments.length,
      page,
      limit
    }
  },
  
  getCommentDetail(commentId) {
    return comments.find(comment => comment.id === parseInt(commentId))
  },
  
  addComment(commentData) {
    const newComment = {
      id: Math.max(...comments.map(c => c.id), 0) + 1,
      articleId: commentData.articleId,
      userId: commentData.userId || 1, // 默认用户ID
      user: commentData.user || {
        id: 1,
        name: "游客用户",
        avatar: "https://picsum.photos/40/40?random=99",
        level: "普通用户"
      },
      content: commentData.content,
      publishTime: new Date().toISOString(),
      likeCount: 0,
      isLiked: false,
      parentId: commentData.parentId || null,
      replies: []
    }
    
    if (commentData.parentId) {
      // 这是一个回复
      const parentComment = comments.find(c => c.id === commentData.parentId)
      if (parentComment) {
        if (!parentComment.replies) {
          parentComment.replies = []
        }
        parentComment.replies.push(newComment)
      }
    } else {
      // 这是一个顶级评论
      comments.push(newComment)
    }
    
    return newComment
  },
  
  likeComment(commentId) {
    const comment = this.findCommentById(commentId)
    if (comment) {
      if (comment.isLiked) {
        comment.likeCount--
        comment.isLiked = false
      } else {
        comment.likeCount++
        comment.isLiked = true
      }
    }
    return comment
  },
  
  deleteComment(commentId) {
    const commentIndex = comments.findIndex(c => c.id === parseInt(commentId))
    if (commentIndex !== -1) {
      const deletedComment = comments.splice(commentIndex, 1)[0]
      return deletedComment
    }
    
    // 查找回复中的评论
    for (let comment of comments) {
      if (comment.replies) {
        const replyIndex = comment.replies.findIndex(r => r.id === parseInt(commentId))
        if (replyIndex !== -1) {
          const deletedReply = comment.replies.splice(replyIndex, 1)[0]
          return deletedReply
        }
      }
    }
    
    return null
  },
  
  findCommentById(commentId) {
    // 查找顶级评论
    let comment = comments.find(c => c.id === parseInt(commentId))
    if (comment) return comment
    
    // 查找回复
    for (let topComment of comments) {
      if (topComment.replies) {
        comment = topComment.replies.find(r => r.id === parseInt(commentId))
        if (comment) return comment
      }
    }
    
    return null
  },
  
  getCommentCount(articleId) {
    const articleComments = comments.filter(comment => comment.articleId === parseInt(articleId))
    let totalCount = articleComments.filter(c => !c.parentId).length // 顶级评论数
    
    // 加上所有回复数
    articleComments.forEach(comment => {
      if (comment.replies) {
        totalCount += comment.replies.length
      }
    })
    
    return totalCount
  },
  
  // 模拟异步请求
  async request(apiCall) {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(apiCall())
      }, Math.random() * 500 + 200) // 200-700ms随机延迟
    })
  }
}