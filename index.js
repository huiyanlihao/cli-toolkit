#!/usr/bin/env node

/**
 * CLI Toolkit - 开发者常用工具集
 * Author: 小小
 * License: MIT
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// 工具集
const tools = {
  // 1. 批量重命名文件
  rename: {
    desc: '批量重命名文件 (支持前缀/后缀/正则替换)',
    exec: (args) => {
      const [dir, pattern, replacement, type = 'prefix'] = args;
      if (!fs.existsSync(dir)) return `❌ 目录不存在: ${dir}`;

      const files = fs.readdirSync(dir);
      let count = 0;

      files.forEach(file => {
        const oldPath = path.join(dir, file);
        if (fs.statSync(oldPath).isFile()) {
          let newName;
          if (type === 'prefix') {
            newName = `${pattern}${file}`;
          } else if (type === 'suffix') {
            const ext = path.extname(file);
            newName = `${path.basename(file, ext)}${pattern}${ext}`;
          } else if (type === 'regex') {
            newName = file.replace(new RegExp(pattern), replacement);
          }

          if (newName && newName !== file) {
            const newPath = path.join(dir, newName);
            fs.renameSync(oldPath, newPath);
            count++;
            console.log(`✓ ${file} → ${newName}`);
          }
        }
      });

      return `✅ 完成！共重命名 ${count} 个文件`;
    }
  },

  // 2. 生成项目目录结构
  scaffold: {
    desc: '生成项目目录结构 (支持 Web/Node/Python 模板)',
    exec: (args) => {
      const [dir, type = 'web'] = args;
      const templates = {
        web: ['src', 'public', 'src/components', 'src/pages', 'src/styles', 'src/utils', 'tests', 'docs'],
        node: ['src', 'tests', 'docs', 'scripts', 'config'],
        python: ['src', 'tests', 'docs', 'scripts', 'requirements', '.github']
      };

      const dirs = templates[type] || templates.web;
      dirs.forEach(d => {
        const fullPath = path.join(dir, d);
        if (!fs.existsSync(fullPath)) {
          fs.mkdirSync(fullPath, { recursive: true });
          console.log(`✓ 创建: ${fullPath}`);
        }
      });

      return `✅ 目录结构创建完成！类型: ${type}`;
    }
  },

  // 3. 检查端口占用
  port: {
    desc: '检查端口占用情况',
    exec: (args) => {
      const [port] = args;
      if (!port) return '❌ 请指定端口号';

      try {
        // Linux: netstat 或 ss
        const result = execSync(`netstat -tuln | grep :${port} || ss -tuln | grep :${port}`, { encoding: 'utf-8' });
        if (result.trim()) {
          return `🔴 端口 ${port} 已被占用:\n${result}`;
        } else {
          return `🟢 端口 ${port} 空闲`;
        }
      } catch (e) {
        return `🟢 端口 ${port} 空闲`;
      }
    }
  },

  // 4. 快速笔记
  note: {
    desc: '快速记录笔记 (保存到 ~/cli-notes.md)',
    exec: (args) => {
      const notePath = path.join(process.env.HOME, 'cli-notes.md');
      const content = args.join(' ');
      const timestamp = new Date().toLocaleString('zh-CN');

      if (!content) {
        return '❌ 请输入笔记内容';
      }

      const entry = `\n\n## ${timestamp}\n${content}`;
      fs.appendFileSync(notePath, entry);

      return `✅ 笔记已保存到: ${notePath}`;
    }
  },

  // 5. 文件去重
  dedup: {
    desc: '按内容去重文件 (删除重复文件)',
    exec: (args) => {
      const [dir] = args;
      if (!fs.existsSync(dir)) return `❌ 目录不存在: ${dir}`;

      const files = fs.readdirSync(dir).filter(f => {
        const filePath = path.join(dir, f);
        return fs.statSync(filePath).isFile();
      });

      const hashes = {};
      let removed = 0;

      files.forEach(file => {
        const filePath = path.join(dir, file);
        const content = fs.readFileSync(filePath);
        const hash = require('crypto').createHash('md5').update(content).digest('hex');

        if (hashes[hash]) {
          fs.unlinkSync(filePath);
          console.log(`✓ 删除重复: ${file} (同: ${hashes[hash]})`);
          removed++;
        } else {
          hashes[hash] = file;
        }
      });

      return `✅ 完成！删除 ${removed} 个重复文件`;
    }
  }
};

// CLI入口
function main() {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    console.log(`
╔════════════════════════════════════════════╗
║         CLI Toolkit v1.0.0                ║
║     开发者常用工具集 - by 小小            ║
╚════════════════════════════════════════════╝

可用工具:
${Object.entries(tools).map(([name, tool]) =>
  `  ${name.padEnd(10)} - ${tool.desc}`
).join('\n')}

用法:
  cli-toolkit <tool> <args...>

示例:
  cli-toolkit rename ./src img_ prefix
  cli-toolkit scaffold ./myproject web
  cli-toolkit port 3000
  cli-toolkit note 今天要完成什么
  cli-toolkit dedup ./downloads
`);
    return;
  }

  const [toolName, ...toolArgs] = args;
  const tool = tools[toolName];

  if (!tool) {
    console.log(`❌ 未知工具: ${toolName}`);
    return;
  }

  console.log(tool.exec(toolArgs));
}

if (require.main === module) {
  main();
}

module.exports = tools;
