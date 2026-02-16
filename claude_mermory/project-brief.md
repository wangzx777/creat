# 云端小屋 (Cloud Cabin) - 项目概述

## 项目愿景

创建一个为异地恋人设计的陪伴应用，打破传统的翻页式设计，创造一个沉浸式、流动性强的现代化单页应用。

## 核心理念

> "不是翻页，而是流动。不是展示，而是陪伴。"

## 目标用户

- 异地恋情侣
- 希望保持日常连接的伴侣
- 追求情感数字化的年轻人

## 设计关键词

- **Ethereal** (空灵)
- **Warmth** (温暖)
- **Glassmorphism** (高级毛玻璃)
- **Fluidity** (流动感)

## 技术栈

- **框架**: React 18 + Vite
- **样式**: 原生 CSS3 (Glassmorphism, Grid, Flexbox)
- **图标**: SVG 内联
- **头像**: DiceBear API

## 核心模块

### 1. 身份卡 (Identity Card)
- 当前时间
- 像素风头像
- 状态指示
- 伴侣连接
- 倒计时
- 目标进度

### 2. 回忆星河 (Memory Galaxy)
- 照片墙流式布局
- 黄金分割位置计算
- 悬停放大效果
- 心情色彩指示

### 3. 情感脉搏 (Emotional Pulse)
- 周心情曲线 (SVG)
- 心跳同步动画
- 陪伴时长统计
- 快捷兑换入口

### 4. 兑换小店 (Interactive Vending)
- 兑换券网格
- 使用动画
- 确认弹窗

### 5. 陪伴助手 (Companion Chat)
- 悬浮按钮
- 可展开聊天窗口
- 建议问题
- 打字指示器

## 布局演变

### 第一版: Bento Grid (已废弃)
- 4x4 对称网格
- 元素各自独立
- 刚性约束

### 第二版: Organic Harmony (当前)
- 40:60 非对称布局
- 容器优先思维
- 关系表达
- 呼吸留白

## 文件结构

```
cloud-cabin/
├── src/
│   ├── components/
│   │   ├── CentralHub.jsx          # 身份卡
│   │   ├── MemoryGalaxy.jsx        # 回忆星河
│   │   ├── EmotionalStats.jsx      # 情感脉搏
│   │   ├── InteractiveVending.jsx  # 兑换小店
│   │   └── CompanionChat.jsx       # 陪伴助手
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 设计资产

### 颜色系统
- Primary: #E8B4B8 (玫瑰粉)
- Secondary: #A8C5E2 (天空蓝)
- Accent: #C8B8E8 (薰衣草)
- Background: #FAF8F6 (温暖白)

### 字体
- 主字体: Inter
- 中文字体: PingFang SC / Microsoft YaHei

### 效果
- 玻璃态: backdrop-filter: blur(20px)
- 阴影: 0 8px 32px rgba(31, 38, 135, 0.1)
- 圆角: 24px (大) / 16px (中) / 8px (小)

## 下一步计划

1. [ ] 完成 Organic Harmony 布局重构
2. [ ] 添加微交互动画
3. [ ] 实现响应式适配
4. [ ] 添加暗色模式
5. [ ] 接入后端数据

## 更新记录

| 日期 | 版本 | 变更 |
|------|------|------|
| 2024-02-12 | 0.1 | 项目初始化，Bento Grid 布局 |
| 2024-02-12 | 0.2 | Organic Harmony 重构 |

---

**状态**: 🚧 开发中
**负责人**: Claude
**最后更新**: 2024-02-12
