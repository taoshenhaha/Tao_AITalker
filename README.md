# 前后端分离的后台管理系统

## 项目概述

这是一个前后端分离的后台管理系统，初步实现了用户注册、登录、退出功能。

### 技术栈

- **后端**：Node.js + Express.js + Sequelize ORM
- **数据库**：SQLite（文件数据库，无需额外配置）
- **前端**：Vue 3 + Vue Router + Pinia + Element Plus
- **通信**：Axios，使用JWT进行身份验证

## 项目结构

```
backend/              # 后端代码
├── src/
│   ├── config/       # 配置文件
│   ├── models/       # Sequelize模型
│   ├── routes/       # 路由文件
│   ├── controllers/  # 控制器
│   ├── middleware/   # 中间件
│   ├── utils/        # 工具函数
│   └── app.js        # 主应用文件
├── .env              # 环境变量配置
└── package.json      # 项目依赖

frontend/             # 前端代码
├── src/
│   ├── api/          # Axios封装
│   ├── router/       # 路由配置
│   ├── stores/       # Pinia状态管理
│   ├── views/        # 页面组件
│   ├── components/   # 可复用组件
│   ├── App.vue       # 根组件
│   └── main.js       # 入口文件
├── index.html        # HTML模板
├── vite.config.js    # Vite配置
└── package.json      # 项目依赖
```

## 安装步骤

### 1. 安装后端依赖

```bash
cd backend
npm install
```

### 2. 配置环境变量

项目使用SQLite数据库，无需配置数据库连接信息。JWT密钥已在代码中硬编码，可根据需要修改 `backend/src/utils/jwt.js` 文件中的 `JWT_SECRET` 常量。

### 3. 安装前端依赖

```bash
cd ../frontend
npm install
```

## 启动项目

### 1. 启动后端服务器

```bash
cd backend
npm run dev
```

后端服务器将运行在 `http://localhost:3000`。

### 2. 启动前端开发服务器

```bash
cd ../frontend
npm run dev
```

前端应用将运行在 `http://localhost:8080`。

## API接口

### 认证接口

- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/logout` - 用户退出
- `GET /api/auth/me` - 获取当前用户信息（需鉴权）

## 数据库设计

项目使用SQLite数据库，Sequelize ORM会自动创建必要的表结构。表结构如下：

### users表

| 字段名 | 数据类型 | 约束 | 描述 |
| :--- | :--- | :--- | :--- |
| id | INTEGER | PRIMARY KEY, AUTOINCREMENT | 用户ID |
| username | VARCHAR(255) | NOT NULL, UNIQUE | 用户名 |
| email | VARCHAR(255) | NOT NULL, UNIQUE | 邮箱 |
| password_hash | VARCHAR(255) | NOT NULL | 加密后的密码 |
| createdAt | DATETIME | NOT NULL | 创建时间 |
| updatedAt | DATETIME | NOT NULL | 更新时间 |

## 安全要求

- 密码至少8位，包含字母和数字
- 使用HTTPS（开发环境可暂缓）
- 防止SQL注入（Sequelize已处理）
- 敏感信息不存储在客户端

## 功能流程

### 注册流程
1. 前端：用户填写用户名、邮箱、密码、确认密码 → 提交到 `/api/auth/register`
2. 后端：验证数据唯一性 → 密码加密 → 创建用户记录 → 返回成功信息
3. 前端：注册成功自动跳转到登录页

### 登录流程
1. 前端：用户输入用户名/邮箱、密码 → 提交到 `/api/auth/login`
2. 后端：验证用户存在性 → 验证密码 → 生成JWT Token（有效期为24小时）
3. 前端：接收Token，存储到Pinia和localStorage → 跳转到Dashboard
4. 后续请求：Axios拦截器自动在请求头中添加 `Authorization: Bearer <token>`

### 退出流程
1. 前端：调用 `/api/auth/logout`（可选，也可纯前端清除Token）
2. 清除Pinia状态和localStorage中的Token
3. 重定向到登录页