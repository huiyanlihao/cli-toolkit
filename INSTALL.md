# CLI Toolkit 安装指南

## 快速开始

### 方式1: 全局安装 (推荐)

```bash
# 下载项目
git clone https://github.com/xiaoxai/cli-toolkit.git
cd cli-toolkit

# 全局安装
npm install -g .

# 验证安装
cli-toolkit
```

### 方式2: 本地使用

```bash
# 下载项目
git clone https://github.com/xiaoxai/cli-toolkit.git
cd cli-toolkit

# 直接运行
node index.js <工具名> <参数>
```

### 方式3: 单文件使用

复制 `index.js` 到任何位置，直接运行：
```bash
node index.js
```

## 系统要求

- Node.js >= 14.0.0
- npm 或 yarn
- Linux/macOS/Windows (推荐Linux/macOS)

## 验证安装

```bash
# 显示帮助信息
cli-toolkit

# 测试笔记功能
cli-toolkit note 安装成功！

# 测试脚手架功能
cli-toolkit scaffold ./test web

# 测试端口检查
cli-toolkit port 3000
```

## 常见问题

### Q: 命令找不到？
A: 确保 `npm install -g .` 成功，并检查 `npm root -g` 是否在PATH中

### Q: Windows下使用？
A: 大部分功能在Windows下也能使用，但部分功能可能需要调整

### Q: 如何卸载？
A: `npm uninstall -g cli-toolkit`

## 更新

```bash
cd cli-toolkit
git pull
npm install -g .
```

---

需要帮助？请提交 Issue: https://github.com/xiaoxai/cli-toolkit/issues
