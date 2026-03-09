#!/bin/bash

# Tao_AITalker 项目启动脚本
# 功能：停止现有服务并重新启动前后端项目

echo "🚀 开始启动 Tao_AITalker 项目..."

# 项目根目录
PROJECT_ROOT="/Users/bigo/Desktop/jianli/Tao_AITalker"

# 检查是否在正确的目录
if [ ! -d "$PROJECT_ROOT" ]; then
    echo "❌ 错误：项目目录不存在: $PROJECT_ROOT"
    exit 1
fi

cd "$PROJECT_ROOT"

echo "📁 当前目录: $(pwd)"

# 停止后端服务（端口3000）
echo "🛑 停止后端服务..."
BACKEND_PID=$(lsof -ti:3000)
if [ ! -z "$BACKEND_PID" ]; then
    echo "🔴 停止后端进程: $BACKEND_PID"
    kill -9 $BACKEND_PID
    sleep 2
else
    echo "✅ 后端服务未运行"
fi

# 停止前端服务（端口8080）
echo "🛑 停止前端服务..."
FRONTEND_PID=$(lsof -ti:8080)
if [ ! -z "$FRONTEND_PID" ]; then
    echo "🔴 停止前端进程: $FRONTEND_PID"
    kill -9 $FRONTEND_PID
    sleep 2
else
    echo "✅ 前端服务未运行"
fi

# 检查并停止其他可能的Node进程（可选）
echo "🛑 清理其他Node进程..."
OTHER_PIDS=$(ps aux | grep -E "node.*(app\.js|vite)" | grep -v grep | awk '{print $2}')
if [ ! -z "$OTHER_PIDS" ]; then
    echo "🔴 停止其他Node进程: $OTHER_PIDS"
    echo $OTHER_PIDS | xargs kill -9
    sleep 2
fi

# 启动后端服务
echo "🚀 启动后端服务..."
cd backend
npm start &
BACKEND_PID=$!
echo "✅ 后端服务启动中 (PID: $BACKEND_PID)"

# 等待后端服务启动
sleep 5

# 启动前端服务
echo "🚀 启动前端服务..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!
echo "✅ 前端服务启动中 (PID: $FRONTEND_PID)"

# 等待前端服务启动
sleep 5

# 显示服务状态
echo ""
echo "🎉 服务启动完成！"
echo ""
echo "📊 服务状态："
echo "   🔵 后端服务: http://localhost:3000"
echo "   🟢 前端服务: http://localhost:8080"
echo ""
echo "📝 使用说明："
echo "   1. 访问前端界面: http://localhost:8080"
echo "   2. 测试后端API: http://localhost:3000/api/auth"
echo "   3. 停止服务: 运行 ./stop.sh"
echo ""
echo "🔍 检查服务状态："

# 检查后端服务
if lsof -ti:3000 > /dev/null; then
    echo "   ✅ 后端服务运行正常"
else
    echo "   ❌ 后端服务启动失败"
fi

# 检查前端服务
if lsof -ti:8080 > /dev/null; then
    echo "   ✅ 前端服务运行正常"
else
    echo "   ❌ 前端服务启动失败"
fi

echo ""
echo "✨ 启动脚本执行完成！"