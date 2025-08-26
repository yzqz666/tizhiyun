@echo off
echo 体脂云管理系统启动器
echo ===================

echo 检查Node.js环境...
node --version > nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ 未找到Node.js，请先安装Node.js
    pause
    exit /b 1
)

echo 检查依赖...
if not exist "node_modules" (
    echo 正在安装依赖...
    npm install
)

echo 初始化数据...
npm run init-data

echo 启动应用...
echo.
echo 🚀 应用正在启动，请稍候...
echo 📱 访问地址: http://localhost:3000
echo 🔑 测试账号: test / 123456
echo.
echo 按 Ctrl+C 停止应用
echo.

npm run dev 