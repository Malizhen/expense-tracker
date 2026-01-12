# 记账本应用 - 快速启动指南

## 第一步：安装 Node.js

### macOS 安装方式

**方式 1：使用 Homebrew（推荐）**

```bash
# 安装 Homebrew（如果还没安装）
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# 使用 Homebrew 安装 Node.js
brew install node

# 验证安装
node --version
npm --version
```

**方式 2：从官网下载安装包**

1. 访问 https://nodejs.org/
2. 下载 LTS 版本（长期支持版本）
3. 运行安装包并按提示完成安装

## 第二步：安装项目依赖

```bash
cd /Users/malizhen/Documents/Code/expense-tracker
npm install
```

## 第三步：配置 Supabase

### 3.1 创建 Supabase 项目

1. 访问 [https://supabase.com/](https://supabase.com/)
2. 注册/登录账户
3. 点击 "New Project"
4. 填写项目信息：
   - Name: expense-tracker（或自定义名称）
   - Database Password: 设置一个强密码（请记住）
   - Region: 选择离你最近的区域（如 Singapore）
5. 点击 "Create new project" 并等待初始化完成（约 2 分钟）

### 3.2 执行数据库初始化脚本

1. 在 Supabase Dashboard 左侧菜单找到 "SQL Editor"
2. 点击 "New query"
3. 打开本地的 `supabase-setup.sql` 文件
4. 复制全部内容
5. 粘贴到 SQL Editor
6. 点击右下角的 "Run" 按钮
7. 看到 "Success. No rows returned" 表示执行成功

### 3.3 获取 API 密钥

1. 在 Supabase Dashboard 左侧菜单点击 "Project Settings"（齿轮图标）
2. 选择 "API" 选项卡
3. 找到以下信息并复制：
   - **Project URL**：形如 `https://xxxxx.supabase.co`
   - **anon public key**：一串很长的密钥

### 3.4 配置环境变量

1. 在项目根目录复制环境变量模板：
   ```bash
   cp .env.example .env
   ```

2. 编辑 `.env` 文件，填入刚才复制的信息：
   ```env
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=your-long-anon-key-here
   ```

## 第四步：启动应用

```bash
npm run dev
```

启动成功后，浏览器会自动打开 `http://localhost:3000`

## 第五步：注册并使用

1. 点击"注册"按钮
2. 输入邮箱和密码（密码至少 6 位）
3. 注册成功后返回登录页面
4. 输入刚才注册的邮箱和密码登录
5. 开始使用记账本！

## 常见问题

### Q: 启动后显示连接错误？
A: 检查 `.env` 文件中的 Supabase URL 和密钥是否正确配置。

### Q: 注册后无法登录？
A: Supabase 默认需要邮箱验证。在 Supabase Dashboard 的 Authentication > Settings 中，可以关闭 "Enable email confirmations" 选项。

### Q: 如何查看数据库中的数据？
A: 在 Supabase Dashboard 中点击左侧的 "Table Editor"，可以直接查看和编辑数据。

### Q: 端口 3000 被占用？
A: 修改 `vite.config.ts` 中的 `server.port` 为其他端口号，如 3001。

## 开发指南

### 查看代码错误
```bash
npm run lint
```

### 构建生产版本
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

## 技术支持

如遇到问题，可以参考：
- [Supabase 文档](https://supabase.com/docs)
- [React 文档](https://react.dev/)
- [Vite 文档](https://vitejs.dev/)

---

祝使用愉快！ 💰✨
