# 记账本应用 (Expense Tracker)

一款简洁实用的个人记账应用，基于 React + TypeScript + Supabase 构建。

## ✨ 特性

- 🔐 **用户认证**：邮箱注册登录，数据隔离安全
- 💰 **快速记账**：支持收入/支出记录，分类管理
- 📊 **数据统计**：月度汇总、分类占比分析
- 🏷️ **分类管理**：系统预设 + 自定义分类
- 📱 **响应式设计**：适配移动端和桌面端
- ☁️ **云端同步**：基于 Supabase 实时数据同步
- 🔒 **数据安全**：Row Level Security 权限控制

## 🛠️ 技术栈

### 前端
- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **TailwindCSS** - 样式框架
- **React Router** - 路由管理
- **Lucide React** - 图标库
- **date-fns** - 日期处理
- **Recharts** - 数据可视化

### 后端
- **Supabase** - BaaS 平台
  - PostgreSQL 数据库
  - 内置用户认证
  - Row Level Security
  - 实时数据订阅

## 📋 前置要求

- Node.js >= 16.0.0
- npm 或 yarn 或 pnpm
- Supabase 账户（免费）

## 🚀 快速开始

### 1. 安装依赖

```bash
cd /Users/malizhen/Documents/Code/expense-tracker
npm install
```

### 2. 配置 Supabase

#### 2.1 创建 Supabase 项目

1. 访问 [Supabase](https://supabase.com/) 并注册账户
2. 创建新项目
3. 等待项目初始化完成

#### 2.2 执行数据库脚本

1. 进入 Supabase Dashboard
2. 点击左侧菜单的 "SQL Editor"
3. 复制 `supabase-setup.sql` 文件内容
4. 粘贴到 SQL Editor 并执行

#### 2.3 获取 API 密钥

1. 在 Supabase Dashboard 左侧菜单点击 "Project Settings"
2. 选择 "API" 选项卡
3. 复制以下信息：
   - `Project URL`
   - `anon public key`

### 3. 配置环境变量

复制 `.env.example` 为 `.env` 并填写配置：

```bash
cp .env.example .env
```

编辑 `.env` 文件：

```env
VITE_SUPABASE_URL=your-project-url.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:3000 启动

## 📁 项目结构

```
expense-tracker/
├── src/
│   ├── components/          # UI 组件
│   │   ├── common/         # 通用组件（Button、Input、Modal）
│   │   └── layout/         # 布局组件
│   ├── contexts/           # React Context
│   │   ├── AuthContext.tsx        # 认证状态管理
│   │   └── TransactionContext.tsx # 交易状态管理
│   ├── pages/              # 页面组件
│   │   ├── LoginPage.tsx          # 登录页
│   │   ├── RegisterPage.tsx       # 注册页
│   │   ├── HomePage.tsx           # 首页
│   │   ├── StatisticsPage.tsx     # 统计页
│   │   ├── CategoriesPage.tsx     # 分类管理页
│   │   └── SettingsPage.tsx       # 设置页
│   ├── services/           # 服务层
│   │   ├── supabase.ts           # Supabase 客户端
│   │   ├── transactions.ts       # 交易服务
│   │   └── categories.ts         # 分类服务
│   ├── types/              # TypeScript 类型定义
│   │   └── index.ts
│   ├── App.tsx             # 应用入口
│   ├── main.tsx            # 渲染入口
│   └── index.css           # 全局样式
├── supabase-setup.sql      # 数据库初始化脚本
├── package.json
├── tsconfig.json
├── vite.config.ts
└── tailwind.config.js
```

## 🗄️ 数据库设计

### 核心表结构

#### categories（分类表）
- 支持系统预设和用户自定义分类
- 包含收入和支出两种类型
- 每个分类有图标和颜色标识

#### transactions（交易记录表）
- 记录每笔收入/支出
- 关联到具体分类
- 包含金额、日期、备注等信息

### Row Level Security 策略

- 用户只能查看和管理自己的数据
- 系统预设分类所有人可见但不可修改
- 自动关联用户 ID，无需手动指定

## 🔧 开发指南

### 启动开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

### 代码检查

```bash
npm run lint
```

## 📝 功能实现状态

### ✅ 已实现
- [x] 项目初始化和配置
- [x] Supabase 集成
- [x] 用户认证系统（登录/注册/登出）
- [x] TypeScript 类型系统
- [x] Context 状态管理
- [x] 交易服务层（CRUD 操作）
- [x] 分类服务层
- [x] 路由守卫
- [x] 数据库 Schema 和 RLS 策略
- [x] 首页基础界面（统计卡片、账单列表）
- [x] 分类展示页面
- [x] 设置页面

### 🚧 待完善
- [ ] 记账弹窗（完整功能）
- [ ] 账单详情弹窗（编辑、删除）
- [ ] 日期筛选器
- [ ] 账单列表分页加载
- [ ] 统计页图表（趋势图、饼图）
- [ ] 分类管理（添加、编辑、删除）
- [ ] 数据导出功能
- [ ] 搜索功能

## 🎨 设计规范

### 配色方案
- 主色调：#3B82F6（蓝色）
- 成功色：#10B981（绿色）
- 警告色：#EF4444（红色）
- 中性色：#F3F4F6（浅灰）

### 设计原则
- **简洁性**：避免过度工程化，聚焦核心功能
- **实用性**：面向真实日常使用场景
- **可扩展性**：模块化设计，易于添加新功能
- **类型安全**：TypeScript 严格模式，减少运行时错误

## 📚 相关文档

- [Supabase 文档](https://supabase.com/docs)
- [React 官方文档](https://react.dev/)
- [TailwindCSS 文档](https://tailwindcss.com/docs)
- [Vite 文档](https://vitejs.dev/)

## 💡 开发建议

### 下一步开发
1. 完善记账弹窗组件（金额输入、分类选择、日期选择）
2. 实现账单详情弹窗（查看、编辑、删除功能）
3. 添加日期筛选器组件
4. 开发统计页图表
5. 实现分类管理完整功能

### 后续优化建议
1. **功能增强**
   - 预算管理和超支提醒
   - 定期账单自动记录
   - 多账户支持（现金、银行卡、信用卡）
   - 账单拍照 OCR 识别

2. **用户体验**
   - 深色模式支持
   - 新手引导流程
   - 快捷键操作
   - 离线模式支持

3. **数据分析**
   - 年度财务报告
   - 消费习惯分析
   - 智能分类推荐
   - 数据对比功能

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

---

**开始记账，理性消费！** 💰✨
