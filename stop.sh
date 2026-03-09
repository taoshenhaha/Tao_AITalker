#!/bin/bash

# Tao_AITalker 项目停止脚本
# 功能：停止所有运行的服务

echo "🛑 停止 Tao_AITalker 项目服务..."

# 停止后端服务（端口3000）
echo "🔴 停止后端服务（端口3000）..."
BACKEND_PID=$(lsof -ti:3000)
if [ ! -z "$BACKEND_PID" ]; then
    echo "   停止后端进程: $BACKEND_PID"
    kill -9 $BACKEND_PID
    echo "   ✅ 后端服务已停止"
else
    echo "   ✅ 后端服务未运行"
fi

# 停止前端服务（端口8080）
echo "🔴 停止前端服务（端口8080）..."
FRONTEND_PID=$(lsof -ti:8080)
if [ ! -z "$FRONTEND_PID" ]; then
    echo "   停止前端进程: $FRONTEND_PID"
    kill -9 $FRONTEND_PID
    echo "   ✅ 前端服务已停止"
else
    echo "   ✅ 前端服务未运行"
fi

# 检查并停止其他可能的Node进程
echo "🔴 清理其他Node进程..."
OTHER_PIDS=$(ps aux | grep -E "node.*(app\.js|vite)" | grep -v grep | awk '{print $2}')
if [ ! -z "$OTHER_PIDS" ]; then
    echo "   停止其他Node进程: $OTHER_PIDS"
    echo $OTHER_PIDS | xargs kill -9
    echo "   ✅ 其他进程已清理"
else
    echo "   ✅ 无其他Node进程"
fi

echo ""
echo "✅ 所有服务已停止！"
echo "🎉 项目停止完成"