#!/bin/bash

# 记账本应用快速启动脚本
# 自动检测并安装 Node.js，然后启动应用

set -e

echo "=========================================="
echo "  记账本应用 - 快速启动"
echo "=========================================="
echo ""

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 检测系统架构
ARCH=$(uname -m)
if [ "$ARCH" = "arm64" ]; then
    NODE_PKG="node-v20.11.0-darwin-arm64"
    NODE_URL="https://nodejs.org/dist/v20.11.0/node-v20.11.0-darwin-arm64.tar.gz"
else
    NODE_PKG="node-v20.11.0-darwin-x64"
    NODE_URL="https://nodejs.org/dist/v20.11.0/node-v20.11.0-darwin-x64.tar.gz"
fi

# 检查 Node.js 是否已安装
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓${NC} 检测到 Node.js: $NODE_VERSION"
else
    echo -e "${YELLOW}○${NC} 未检测到 Node.js，开始安装..."
    
    # 创建本地 node 目录
    LOCAL_NODE_DIR="$HOME/.local/nodejs"
    mkdir -p "$LOCAL_NODE_DIR"
    
    echo "  → 下载 Node.js v20.11.0 ($ARCH)..."
    cd "$LOCAL_NODE_DIR"
    
    # 下载 Node.js
    if [ -f "$NODE_PKG.tar.gz" ]; then
        echo "  → 发现已下载的安装包，跳过下载"
    else
        curl -# -L "$NODE_URL" -o "$NODE_PKG.tar.gz"
    fi
    
    echo "  → 解压安装包..."
    tar -xzf "$NODE_PKG.tar.gz"
    
    # 设置环境变量
    export PATH="$LOCAL_NODE_DIR/$NODE_PKG/bin:$PATH"
    
    # 添加到 shell 配置文件
    SHELL_CONFIG="$HOME/.zshrc"
    if [ -f "$HOME/.bash_profile" ]; then
        SHELL_CONFIG="$HOME/.bash_profile"
    fi
    
    if ! grep -q "LOCAL_NODE_DIR" "$SHELL_CONFIG" 2>/dev/null; then
        echo "" >> "$SHELL_CONFIG"
        echo "# Node.js 本地安装路径" >> "$SHELL_CONFIG"
        echo "export PATH=\"$LOCAL_NODE_DIR/$NODE_PKG/bin:\$PATH\"" >> "$SHELL_CONFIG"
        echo -e "${GREEN}✓${NC} 已添加 Node.js 到 PATH"
    fi
    
    # 验证安装
    if command -v node &> /dev/null; then
        NODE_VERSION=$(node --version)
        echo -e "${GREEN}✓${NC} Node.js 安装成功: $NODE_VERSION"
    else
        echo -e "${RED}✗${NC} Node.js 安装失败，请手动安装"
        echo "  → 访问: https://nodejs.org/zh-cn/download/"
        exit 1
    fi
fi

# 返回项目目录
cd "$(dirname "$0")"

echo ""
echo "=========================================="
echo "  安装项目依赖"
echo "=========================================="
echo ""

# 检查 node_modules
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}○${NC} 安装依赖包 (首次运行需要几分钟)..."
    npm install
    echo -e "${GREEN}✓${NC} 依赖安装完成"
else
    echo -e "${GREEN}✓${NC} 依赖已安装"
fi

echo ""
echo "=========================================="
echo "  检查环境配置"
echo "=========================================="
echo ""

if [ ! -f ".env" ]; then
    echo -e "${YELLOW}○${NC} 创建 .env 配置文件..."
    cp .env.example .env
    echo -e "${GREEN}✓${NC} 配置文件已创建"
    echo -e "${YELLOW}⚠${NC}  注意: 需要配置 Supabase 才能使用完整功能"
fi

echo ""
echo "=========================================="
echo "  启动开发服务器"
echo "=========================================="
echo ""

echo -e "${GREEN}✓${NC} 准备就绪！正在启动..."
echo ""
echo -e "${YELLOW}提示:${NC}"
echo "  • 应用将在浏览器自动打开"
echo "  • 访问地址: ${GREEN}http://localhost:3000${NC}"
echo "  • 按 Ctrl+C 停止服务器"
echo ""
echo "=========================================="
echo ""

# 启动开发服务器
npm run dev
