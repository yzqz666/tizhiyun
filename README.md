# 体脂云管理系统

基于 STM32G431 的云端体脂检测系统，为健身馆会员管理场景设计的智能化解决方案。

## 功能特点

- 基于 STM32G431 的高精度体脂检测
- 人脸识别快速身份绑定
- 实时数据同步至云端
- AI 智能健身建议
- 会员体脂档案管理
- 私教计划跟踪
- 可视化报告推送

## 技术栈

- 前端：Next.js + TypeScript + Tailwind CSS
- 图表：Recharts
- UI 组件：Heroicons
- 设备通信：WebSocket
- 数据存储：云数据库

## 安装步骤

1. 安装 Node.js (LTS 版本)
2. 克隆项目代码
3. 安装依赖：
   ```bash
   npm install
   ```
4. 启动开发服务器：
   ```bash
   npm run dev
   ```
5. 在浏览器中访问：http://localhost:3000

## 设备要求

- STM32G431 主控板
- 生物电阻抗检测模块
- 摄像头模组
- Wi-Fi/蓝牙模块

## 注意事项

- 首次使用需要配置设备连接信息
- 确保设备固件已更新至最新版本
- 建议使用 Chrome 或 Firefox 浏览器访问 