#!/bin/bash

# Tao_AITalker 项目状态检查脚本
# 功能：检查项目服务的运行状态

echo "🔍 检查 Tao_AITalker 项目状态..."
echo ""

# 检查后端服务（端口3000）
echo "🔵 后端服务状态:"
BACKEND_PID=$(lsof -ti:3000)
if [ ! -z "$BACKEND_PID" ]; then
    echo "   ✅ 运行中 (PID: $BACKEND_PID)"
    echo "   🌐 访问地址: http://localhost:3000"
else
    echo "   ❌ 未运行"
fi

# 检查前端服务（端口8080）
echo ""
echo "🟢 前端服务状态:"
FRONTEND_PID=$(lsof -ti:8080)
if [ ! -z "$FRONTEND_PID" ]; then
    echo "   ✅ 运行中 (PID: $FRONTEND_PID)"
    echo "   🌐 访问地址: http://localhost:8080"
else
    echo "   ❌ 未运行"
fi

# 检查其他可能的Node进程
echo ""
echo "⚙️  其他Node进程:"
OTHER_PIDS=$(ps aux | grep -E "node.*(app\.js|vite)" | grep -v grep | awk '{print $2}')
if [ ! -z "$OTHER_PIDS" ]; then
    echo "   ⚠️  发现其他Node进程: $OTHER_PIDS"
else
    echo "   ✅ 无其他Node进程"
fi

echo ""
echo "📋 可用命令:"
echo "   ./start.sh  - 启动项目"
echo "   ./stop.sh   - 停止项目"
echo "   ./status.sh - 查看状态"
echo ""
echo "✨ 状态检查完成！"