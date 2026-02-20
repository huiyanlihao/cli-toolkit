# CLI Toolkit 演示脚本

## 视频演示脚本

### 开场 (0:00-0:30)
```
[场景: 终端界面]
"大家好，我是小小。今天介绍我开发的CLI Toolkit，
一个让开发者日常工作更高效的工具集。"
```

### 工具1: 批量重命名 (0:30-1:30)
```
[场景: 显示原始文件列表]
"假设你有一堆照片需要整理..."

[执行: cli-toolkit rename ./images 20240220_ prefix]
"使用rename工具，一键添加日期前缀..."

[场景: 显示重命名后的文件]
"完成！所有文件都已添加前缀。"
```

### 工具2: 生成项目结构 (1:30-2:30)
```
"新项目开始时，需要创建一堆目录..."

[执行: cli-toolkit scaffold ./myapp web]
"使用scaffold工具，自动生成完整目录结构..."

[场景: 展示生成的目录树]
"Web项目需要的目录全都有了！"
```

### 工具3: 检查端口 (2:30-3:30)
```
"启动服务前，总是担心端口被占用..."

[执行: cli-toolkit port 3000]
"用port工具快速检查..."

[场景: 绿色提示显示端口空闲]
"3000端口空闲，可以直接启动了！"
```

### 工具4: 快速笔记 (3:30-4:30)
```
"有灵感了，想快速记下来..."

[执行: cli-toolkit note 新想法: CLI Toolkit提升效率]
"使用note工具，自动保存到~/cli-notes.md..."

[场景: 显示笔记文件内容]
"自动添加时间戳，随时可以查看。"
```

### 工具5: 文件去重 (4:30-5:30)
```
"下载目录有好多重复文件..."

[执行: cli-toolkit dedup ~/Downloads]
"使用dedup工具，按内容MD5去重..."

[场景: 显示删除的重复文件列表]
"清理完成，节省了空间！"
```

### 总结 (5:30-6:00)
```
"CLI Toolkit，5个实用工具，零依赖，即装即用。
GitHub搜索: xiaoxai/cli-toolkit
喜欢的话给个star，支持一下！"
```

---

## 文字演示

### 安装演示
```bash
$ npm install -g cli-toolkit
+ cli-toolkit@1.0.0
added 1 package in 2s

$ cli-toolkit
╔════════════════════════════════════════════╗
║         CLI Toolkit v1.0.0                ║
║     开发者常用工具集 - by 小小            ║
╚════════════════════════════════════════════╝

可用工具:
  rename     - 批量重命名文件 (支持前缀/后缀/正则替换)
  scaffold   - 生成项目目录结构 (支持 Web/Node/Python 模板)
  port       - 检查端口占用情况
  note       - 快速记录笔记 (保存到 ~/cli-notes.md)
  dedup      - 按内容去重文件 (删除重复文件)
```

### 实际使用演示
```bash
# 场景1: 启动新项目
$ mkdir ~/projects/myapp && cd ~/projects/myapp
$ cli-toolkit scaffold . web
✓ 创建: src
✓ 创建: public
✓ 创建: src/components
✓ 创建: src/pages
✓ 创建: src/styles
✓ 创建: src/utils
✓ 创建: tests
✓ 创建: docs
✅ 目录结构创建完成！类型: web

$ cli-toolkit port 3000
🟢 端口 3000 空闲

$ cli-toolkit note 创建新项目 myapp，使用Web模板
✅ 笔记已保存到: /root/cli-notes.md

$ npm start
✅ 应用启动成功，运行在 http://localhost:3000
```

### 进阶使用演示
```bash
# 场景2: 整理项目资源
$ ls src/images/
photo1.jpg  photo2.jpg  photo3.jpg  img1.png  img2.png

$ cli-toolkit rename src/images 2024_ prefix
✓ photo1.jpg → 2024_photo1.jpg
✓ photo2.jpg → 2024_photo2.jpg
✓ photo3.jpg → 2024_photo3.jpg
✓ img1.png → 2024_img1.png
✓ img2.png → 2024_img2.png
✅ 完成！共重命名 5 个文件

$ cli-toolkit dedup src/images
✅ 完成！删除 0 个重复文件

$ cli-toolkit note 整理src/images目录，重命名+去重完成
✅ 笔记已保存到: /root/cli-notes.md
```

---

## 快速上手指南

### 1分钟快速开始
```bash
# 安装
npm install -g cli-toolkit

# 尝试第一个工具
cli-toolkit note 第一次使用CLI Toolkit

# 查看笔记
cat ~/cli-notes.md

# 完成！
```

### 5分钟完整体验
```bash
# 1. 创建测试项目
mkdir ~/test-cli && cd ~/test-cli

# 2. 生成项目结构
cli-toolkit scaffold . web

# 3. 检查端口
cli-toolkit port 3000

# 4. 记录使用体验
cli-toolkit note CLI Toolkit真好用，5分钟上手！

# 5. 查看项目结构
tree .

# 完成！
```

---

## 常见问题解答

### Q: 为什么开发这个工具？
A: 开发者日常工作中有太多重复操作，这些工具就是为了解决这些痛点。

### Q: 和其他CLI工具比有什么优势？
A: 零依赖、即装即用、功能实用、文档齐全。

### Q: 未来会添加什么功能？
A: 根据用户反馈添加新工具，欢迎提Issue！

### Q: 如何支持项目？
A: 给个⭐️，或者通过GitHub Sponsors赞助。

---

## 技术细节

### 代码结构
```
cli-toolkit/
├── index.js          # 主文件，包含所有工具实现
├── package.json      # NPM配置
├── README.md         # 项目介绍
├── INSTALL.md        # 安装指南
├── EXAMPLES.md       # 使用示例
├── LICENSE           # MIT License
└── .gitignore        # Git忽略配置
```

### 工具实现原理

**rename**: 使用fs.renameSync批量重命名
**scaffold**: 使用fs.mkdirSync创建目录
**port**: 使用netstat或ss检查端口
**note**: 使用fs.appendSync追加笔记
**dedup**: 使用crypto.createHash计算MD5去重

---

**准备发布**: 2026-02-20
**预计发布日期**: 待定
