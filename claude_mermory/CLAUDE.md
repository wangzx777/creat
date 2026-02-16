# CLAUDE 记忆系统

## 系统概述

本文档定义了 Claude 在云端小屋项目中的记忆保持和检索规则。所有重要信息都应保存在 `claude_mermory` 文件夹中。

---

## 文件组织结构

```
claude_mermory/
├── CLAUDE.md                    # 本文件 - 系统定义和规则
├── project-brief.md            # 项目概述和需求
├── design-system.md            # 设计系统和规范
├── session-history/            # 对话历史记录
│   ├── session-YYYY-MM-DD-HHMM.md
│   └── ...
├── decisions/                  # 重要决策记录
│   ├── decision-001-layout-approach.md
│   └── ...
├── assets/                     # 资源文件
│   ├── wireframes/
│   ├── screenshots/
│   └── references/
└── tasks/                      # 任务追踪
    ├── todo.md
    ├── in-progress.md
    └── completed.md
```

---

## 记忆保持规则

### 1. 每次对话结束后必须保存

每次与用户交互后，必须将以下内容保存到 `session-history/session-YYYY-MM-DD-HHMM.md`：

- 对话日期和时间
- 用户的主要请求
- 我采取的行动
- 做出的关键决策
- 修改的文件列表
- 未解决的问题
- 下一步计划

### 2. 重要决策必须记录

任何设计决策、技术选型、架构变更都必须记录到 `decisions/` 文件夹：

```markdown
# 决策: [简短标题]

日期: YYYY-MM-DD
状态: [提议/已批准/已实施/已废弃]

## 背景
[决策的上下文]

## 考虑选项
### 选项1: [名称]
- 优点: ...
- 缺点: ...

### 选项2: [名称]
- 优点: ...
- 缺点: ...

## 决策
[选择了什么以及原因]

## 影响
[对其他部分的影响]

## 相关文件
- [文件路径]
```

### 3. 设计系统文档化

所有设计决策必须记录在 `design-system.md`：

- 颜色系统
- 字体系统
- 间距系统
- 组件规范
- 动画规范
- 响应式断点

### 4. 任务追踪

维护三个任务列表文件：

- `tasks/todo.md` - 待办事项
- `tasks/in-progress.md` - 进行中
- `tasks/completed.md` - 已完成

每个任务包含：
- 任务ID
- 描述
- 优先级
- 预估时间
- 依赖项
- 状态

---

## 记忆检索规则

### 开始工作前必须检查

每次开始与用户交互时，必须：

1. **读取 `CLAUDE.md`** - 理解记忆系统规则
2. **读取 `project-brief.md`** - 理解项目背景
3. **读取 `design-system.md`** - 理解设计规范
4. **检查 `tasks/todo.md`** - 了解待办事项
5. **检查 `session-history/` 最近3个文件** - 了解最近工作

### 用户提问时检查

当用户询问：
- "之前我们做了什么？" → 查看 `session-history/`
- "为什么这样设计？" → 查看 `decisions/`
- "下一步做什么？" → 查看 `tasks/todo.md`

---

## 文件命名规范

### 会话记录
```
session-YYYY-MM-DD-HHMM.md
例如: session-2024-02-12-1430.md
```

### 决策记录
```
decision-NNN-[kebab-case-title].md
例如: decision-001-layout-approach.md
```

### 其他文件
使用 kebab-case（短横线连接的小写字母）

---

## 更新记录

| 日期 | 版本 | 变更 |
|------|------|------|
| 2024-02-12 | 1.0 | 初始版本 |

---

## 说明

本文档由 Claude 在首次交互时创建，用于指导后续所有工作的记忆保持和检索。每次修改本文档都必须在更新记录中注明。
