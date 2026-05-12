@echo off
chcp 65001 >nul
echo ========================================
echo     标书自动生成系统 - 启动脚本
echo ========================================
echo.

echo 正在启动后端服务...
start "标书系统-后端" cmd /k "cd backend && npm run dev"

timeout /t 3 >nul

echo 正在启动前端服务...
start "标书系统-前端" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo 服务正在启动中，请稍候...
echo.
echo 后端服务: http://localhost:3000
echo 前端服务: http://localhost:8080
echo.
echo 若需停止服务，请在各窗口中按 Ctrl+C
echo ========================================
echo.
pause
