# 部署指南

## 使用 Vercel 部署

### 前置要求

1. 注册 Vercel 账号：https://vercel.com/signup
2. 安装 Vercel CLI（可选）：`npm install -g vercel`
3. 已配置 Supabase 项目

### 方式一：通过 Vercel 网页部署（推荐）

1. **准备代码**
   ```bash
   cd /Users/malizhen/Documents/Code/expense-tracker
   git add .
   git commit -m "Initial commit"
   ```

2. **推送到 GitHub**
   - 在 GitHub 创建新仓库
   - 推送代码：
   ```bash
   git remote add origin <your-github-repo-url>
   git branch -M main
   git push -u origin main
   ```

3. **连接 Vercel**
   - 访问 https://vercel.com/new
   - 选择 "Import Git Repository"
   - 选择你的 GitHub 仓库
   - 点击 "Import"

4. **配置环境变量**
   在 Vercel 项目设置中添加：
   - `VITE_SUPABASE_URL`: 你的 Supabase 项目 URL
   - `VITE_SUPABASE_ANON_KEY`: 你的 Supabase Anon Key

5. **部署**
   - 点击 "Deploy"
   - 等待构建完成
   - 获取部署链接（如：https://your-app.vercel.app）

### 方式二：使用 Vercel CLI 部署

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   ```

3. **配置环境变量**
   创建 `.env.production` 文件：
   ```env
   VITE_SUPABASE_URL=your-project-url.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

4. **部署**
   ```bash
   cd /Users/malizhen/Documents/Code/expense-tracker
   vercel
   ```

5. **设置环境变量**
   ```bash
   vercel env add VITE_SUPABASE_URL
   vercel env add VITE_SUPABASE_ANON_KEY
   ```

6. **生产部署**
   ```bash
   vercel --prod
   ```

### 方式三：使用 Netlify 部署

1. **安装 Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **登录 Netlify**
   ```bash
   netlify login
   ```

3. **部署**
   ```bash
   cd /Users/malizhen/Documents/Code/expense-tracker
   netlify deploy --prod
   ```

4. **配置环境变量**
   - 在 Netlify Dashboard 中设置环境变量
   - 或使用命令：`netlify env:set VITE_SUPABASE_URL "your-url"`

## 部署前检查清单

- [ ] Supabase 项目已创建并执行了 SQL 脚本
- [ ] 环境变量已正确配置
- [ ] 依赖已安装（`npm install`）
- [ ] 构建成功（`npm run build`）
- [ ] Git 仓库已初始化
- [ ] 代码已提交

## 常见问题

### Q: 部署后显示空白页？
A: 检查浏览器控制台错误，通常是环境变量未配置。

### Q: 部署后无法连接数据库？
A: 确认 Supabase URL 和 Key 是否正确配置在 Vercel 环境变量中。

### Q: 如何更新部署？
A: 推送新代码到 GitHub，Vercel 会自动重新部署。

## 快速部署脚本

```bash
#!/bin/bash
# 快速部署到 Vercel

# 1. 提交代码
git add .
git commit -m "Deploy to production"

# 2. 推送到 GitHub
git push origin main

# 3. Vercel 自动部署（如已连接）
echo "部署中，请在 Vercel Dashboard 查看进度..."
```

## 访问应用

部署成功后，你将获得一个类似这样的链接：
- Vercel: `https://expense-tracker-xxx.vercel.app`
- Netlify: `https://expense-tracker-xxx.netlify.app`

## 自定义域名（可选）

1. 在 Vercel/Netlify Dashboard 中添加自定义域名
2. 在域名服务商处配置 DNS 记录
3. 等待 DNS 生效

---

**祝部署顺利！** 🚀
