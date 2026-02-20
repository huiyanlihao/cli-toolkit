# CLI Toolkit 🛠️

> 开发者常用CLI工具集 - 让日常开发更高效

[![NPM Version](https://img.shields.io/npm/v/cli-toolkit.svg)](https://www.npmjs.com/package/cli-toolkit)
[![License](https://img.shields.io/npm/l/cli-toolkit.svg)](LICENSE)
[![Stars](https://img.shields.io/github/stars/xiaoxai/cli-toolkit.svg)](https://github.com/xiaoxai/cli-toolkit)

## ✨ 特性

- 🚀 **5个实用工具** - 覆盖日常开发常见场景
- ⚡ **零依赖** - 纯Node.js实现，即装即用
- 📝 **简单易用** - 直观的命令行界面
- 🔧 **可扩展** - 易于添加新工具

## 📦 安装

```bash
# 全局安装
npm install -g cli-toolkit

# 或本地使用
npm install cli-toolkit
```

## 🎯 工具列表

### 1. 批量重命名文件 `rename`

批量重命名文件，支持前缀、后缀、正则替换。

```bash
cli-toolkit rename <目录> <模式> [类型]

# 添加前缀
cli-toolkit rename ./src img_ prefix

# 添加后缀
cli-toolkit rename ./docs _backup suffix

# 正则替换
cli-toolkit rename ./src "\.js$" ".ts" regex
```

### 2. 生成项目目录结构 `scaffold`

快速生成标准项目目录结构。

```bash
cli-toolkit scaffold <目录> [类型]

# Web项目结构
cli-toolkit scaffold ./myproject web

# Node项目结构
cli-toolkit scaffold ./myproject node

# Python项目结构
cli-toolkit scaffold ./myproject python
```

生成的目录结构：
- **Web**: src, public, components, pages, styles, utils, tests, docs
- **Node**: src, tests, docs, scripts, config
- **Python**: src, tests, docs, scripts, requirements, .github

### 3. 检查端口占用 `port`

快速检查端口是否被占用。

```bash
cli-toolkit port <端口号>

# 检查3000端口
cli-toolkit port 3000

# 输出: 🟢 端口 3000 空闲
# 或: 🔴 端口 3000 已被占用
```

### 4. 快速笔记 `note`

快速记录笔记，自动保存到 `~/cli-notes.md`。

```bash
cli-toolkit note <内容>

# 记录想法
cli-toolkit note 今天要完成登录功能

# 记录待办
cli-toolkit note TODO: 重构API层
```

笔记会自动添加时间戳，保存在你的home目录下。

### 5. 文件去重 `dedup`

根据文件内容去重，删除重复文件。

```bash
cli-toolkit dedup <目录>

# 清理下载目录
cli-toolkit dedup ~/Downloads
```

**⚠️ 警告**: 此操作会永久删除文件，请谨慎使用！

## 🔧 开发

```bash
# 克隆仓库
git clone https://github.com/xiaoxai/cli-toolkit.git
cd cli-toolkit

# 安装依赖
npm install

# 本地测试
node index.js

# 全局链接测试
npm link
cli-toolkit note 测试
```

## 🤝 贡献

欢迎提交Issue和Pull Request！

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

由 [小小](https://github.com/xiaoxai) 创建和维护

---

如果你觉得这个工具有用，请给个⭐️支持一下！
