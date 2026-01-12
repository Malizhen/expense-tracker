#!/bin/bash

# 记账本应用 - 一键部署脚本
# 适用于 macOS 系统

set -e

echo "======================================"
echo "  记账本应用 - 一键部署验收"
echo "======================================"
echo ""

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 项目目录
PROJECT_DIR="/Users/malizhen/Documents/Code/expense-tracker"

# 检查并安装 Node.js
echo "📌 步骤 1/5: 检查 Node.js..."
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}⚠️  Node.js 未安装${NC}"
    echo "正在安装 Node.js..."
    
    if command -v brew &> /dev/null; then
        brew install node
    else
        echo -e "${RED}❌ 请先安装 Homebrew: https://brew.sh/${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}✅ Node.js 已安装: $(node --version)${NC}"
fi

# 进入项目目录
cd "$PROJECT_DIR" || exit 1

# 安装依赖
echo ""
echo "📌 步骤 2/5: 安装项目依赖..."
if [ ! -d "node_modules" ]; then
    echo "正在安装依赖（首次安装可能需要几分钟）..."
    npm install
else
    echo -e "${GREEN}✅ 依赖已安装${NC}"
fi

# 检查环境变量
echo ""
echo "📌 步骤 3/5: 检查环境配置..."
if [ ! -f ".env" ]; then
    echo -e "${YELLOW}⚠️  未找到 .env 文件${NC}"
    echo "创建示例环境变量文件..."
    cp .env.example .env
    echo ""
    echo -e "${YELLOW}⚠️  请编辑 .env 文件，填入你的 Supabase 配置：${NC}"
    echo "   VITE_SUPABASE_URL=你的Supabase项目URL"
    echo "   VITE_SUPABASE_ANON_KEY=你的Supabase匿名密钥"
    echo ""
    echo "配置完成后，再次运行此脚本"
    exit 0
else
    echo -e "${GREEN}✅ 环境变量文件已存在${NC}"
fi

# 构建项目
echo ""
echo "📌 步骤 4/5: 构建项目..."
echo "正在构建生产版本..."
npm run build

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ 构建成功！${NC}"
else
    echo -e "${RED}❌ 构建失败，请检查错误信息${NC}"
    exit 1
fi

# 启动预览服务器
echo ""
echo "📌 步骤 5/5: 启动应用..."
echo ""
echo "======================================"
echo -e "${GREEN}🎉 部署成功！${NC}"
echo "======================================"
echo ""
echo "选择启动方式："
echo "  1. 开发模式（推荐验收）"
echo "  2. 预览生产版本"
echo "  3. 跳过，手动启动"
echo ""
read -p "请选择 (1-3): " choice

case $choice in
    1)
        echo ""
        echo "🚀 正在启动开发服务器..."
        echo "浏览器将自动打开 http://localhost:3000"
        echo ""
        echo -e "${YELLOW}按 Ctrl+C 停止服务器${NC}"
        echo ""
        npm run dev
        ;;
    2)
        echo ""
        echo "🚀 正在启动预览服务器..."
        echo "请在浏览器访问显示的地址"
        echo ""
        echo -e "${YELLOW}按 Ctrl+C 停止服务器${NC}"
        echo ""
        npm run preview
        ;;
    3)
        echo ""
        echo "✅ 准备完成！"
        echo ""
        echo "手动启动命令："
        echo "  开发模式: npm run dev"
        echo "  预览模式: npm run preview"
        ;;
    *)
        echo ""
        echo "❌ 无效选择"
        ;;
esac

echo ""
echo "======================================"
echo "  感谢使用！"
echo "======================================"
