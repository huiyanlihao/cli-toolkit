# CLI Toolkit 使用示例

## 1. 批量重命名文件

### 场景1: 为图片添加前缀
```bash
# 原始文件
# ├── photo1.jpg
# ├── photo2.jpg
# └── photo3.jpg

cli-toolkit rename ./images 20240220_ prefix

# 结果
# ├── 20240220_photo1.jpg
# ├── 20240220_photo2.jpg
# └── 20240220_photo3.jpg
```

### 场景2: 为备份文件添加后缀
```bash
cli-toolkit rename ./config .bak suffix
```

### 场景3: 正则替换
```bash
# 将 .js 改为 .ts
cli-toolkit rename ./src "\.js$" ".ts" regex
```

---

## 2. 生成项目目录结构

### Web项目
```bash
cli-toolkit scaffold ./my-web-app web

# 生成的目录
my-web-app/
├── docs/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── styles/
│   └── utils/
└── tests/
```

### Node.js项目
```bash
cli-toolkit scaffold ./my-api node

# 生成的目录
my-api/
├── config/
├── docs/
├── scripts/
├── src/
└── tests/
```

### Python项目
```bash
cli-toolkit scaffold ./my-python-app python

# 生成的目录
my-python-app/
├── .github/
├── docs/
├── requirements/
├── scripts/
├── src/
└── tests/
```

---

## 3. 检查端口占用

### 检查常用端口
```bash
# 检查3000端口 (通常用于Node.js应用)
cli-toolkit port 3000

# 输出: 🟢 端口 3000 空闲
# 或: 🔴 端口 3000 已被占用
#     tcp        0      0 0.0.0.0:3000            0.0.0.0:*               LISTEN
#     12345/node
```

### 批量检查端口
```bash
for port in 3000 8080 5000 8000; do
  cli-toolkit port $port
done
```

---

## 4. 快速笔记

### 记录想法
```bash
cli-toolkit note 新的想法: 使用CLI Toolkit提高效率
```

### 记录待办
```bash
cli-toolkit note TODO: 完成CLI工具开发
```

### 记录重要信息
```bash
cli-toolkit note 服务器IP: 192.168.1.100 用户: admin
```

### 查看笔记
笔记保存在 `~/cli-notes.md`，可以用任何编辑器打开：
```bash
cat ~/cli-notes.md
```

笔记格式：
```markdown
## 2026/2/20 14:30:05
cli-toolkit项目启动，开始执行赚钱计划

## 2026/2/20 14:35:12
新的想法: 使用CLI Toolkit提高效率
```

---

## 5. 文件去重

### 清理下载目录
```bash
# 下载目录可能有重复的文件
cli-toolkit dedup ~/Downloads

# 输出:
# ✓ 删除重复: photo_copy.jpg (同: photo.jpg)
# ✓ 删除重复: document_v2.pdf (同: document.pdf)
# ✅ 完成！删除 2 个重复文件
```

### 清理备份目录
```bash
cli-toolkit dedup ./backups
```

### 批量清理
```bash
# 清理多个目录
for dir in ~/Downloads ~/Documents/Pictures ~/Videos; do
  cli-toolkit dedup $dir
done
```

---

## 实际工作流示例

### 1. 创建新项目
```bash
# 1. 生成项目结构
cli-toolkit scaffold ./my-new-project web

# 2. 检查3000端口是否可用
cli-toolkit port 3000

# 3. 记录项目信息
cli-toolkit note 创建新项目: my-new-project

# 4. 进入目录开始开发
cd my-new-project
```

### 2. 整理项目文件
```bash
# 1. 为所有图片添加时间戳前缀
cli-toolkit rename ./src/assets 20240220_ prefix

# 2. 检查文件是否重复
cli-toolkit dedup ./src/assets

# 3. 记录整理信息
cli-toolkit note 整理src/assets目录，完成去重
```

### 3. 快速部署前检查
```bash
# 1. 检查端口
cli-toolkit port 3000

# 2. 记录部署信息
cli-toolkit note 部署到生产环境，端口3000

# 3. 开始部署
npm run deploy
```

---

## 高级用法

### 组合使用
```bash
# 完整的项目初始化流程
cli-toolkit scaffold ./myapp web && \
cli-toolkit note 项目初始化: myapp && \
cli-toolkit port 3000 && \
echo "✅ 项目初始化完成"
```

### 脚本化
创建一个脚本 `init-project.sh`:
```bash
#!/bin/bash
cli-toolkit scaffold $1 web
cli-toolkit note 创建项目: $1
echo "项目 $1 创建完成！"
```

使用:
```bash
chmod +x init-project.sh
./init-project.sh my-awesome-app
```

---

## 故障排除

### 笔记文件不存在？
- 笔记会在第一次使用时自动创建

### 权限问题？
- 确保有读写目录的权限
- 可以使用 `sudo` (不推荐)

### 文件去重误删？
- 去重操作不可逆，请谨慎使用
- 建议先备份数据

---

更多问题？查看 README.md 或提交 Issue。
