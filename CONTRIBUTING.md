# 🤝 贡献指南

**Master M3U8 Terminal Pro - 贡献者手册**

| 项目 | 信息 |
|------|------|
| **适用版本** | v2.0.0 及以上 |
| **最后更新** | 2026-06-12 |
| **贡献类型** | 代码、文档、测试、翻译、设计、安全 |
| **沟通渠道** | GitHub Issues / Discussions / Discord |
| **行为准则** | 贡献者公约 2.0 |

---

## 📋 目录

1. [欢迎词](#欢迎词)
2. [行为准则](#行为准则)
3. [贡献方式概览](#贡献方式概览)
4. [快速开始](#快速开始)
5. [开发环境设置](#开发环境设置)
6. [代码规范](#代码规范)
7. [提交规范](#提交规范)
8. [Pull Request 流程](#pull-request-流程)
9. [代码审查指南](#代码审查指南)
10. [测试指南](#测试指南)
11. [文档贡献](#文档贡献)
12. [翻译贡献](#翻译贡献)
13. [问题报告](#问题报告)
14. [功能请求](#功能请求)
15. [安全漏洞报告](#安全漏洞报告)
16. [成为维护者](#成为维护者)
17. [社区与沟通](#社区与沟通)
18. [贡献者致谢](#贡献者致谢)
19. [常见问题](#常见问题)
20. [快速参考卡](#快速参考卡)

---

## 欢迎词

首先，感谢你花时间贡献这个项目！🎉

**Master M3U8 Terminal Pro** 是一个开源项目，依赖社区贡献者的支持。无论你是：

- 🐛 **修复 Bug** - 帮助提升项目稳定性
- ✨ **添加新功能** - 扩展项目能力边界
- 📝 **改进文档** - 帮助他人更好使用
- 🌐 **翻译多语言** - 让项目走向世界
- 🎨 **优化界面** - 提升用户体验
- 🔒 **发现安全漏洞** - 保护用户安全
- 💡 **提供建议** - 帮助项目成长

**我们都热烈欢迎！**

### 贡献者承诺

```markdown
我承诺：
✅ 尊重所有其他贡献者
✅ 遵守项目行为准则
✅ 提交高质量的代码和文档
✅ 及时响应反馈和审查意见
✅ 与其他贡献者友好合作
✅ 帮助新手融入社区
```

### 项目愿景

```yaml
愿景: 成为最易用、最强大的开源 HLS 播放器
使命: 让每个人都能轻松播放 HLS 视频流
价值观:
  - 开源: 代码公开，欢迎贡献
  - 简洁: 简单易用，降低门槛
  - 专业: 功能完善，体验优秀
  - 安全: 保护隐私，安全可靠
```

---

## 行为准则

本项目采用了 [贡献者公约](https://www.contributor-covenant.org/zh-cn/version/2/0/code_of_conduct/) 2.0 版本。

### 我们的承诺

为建设开放友好的环境，我们承诺：

- 无论年龄、体型、身体健全与否、民族、性别认同与表达、经验水平、教育程度、社会地位、国籍、外貌、种族、宗教信仰，所有参与者都应享有免受骚扰的体验。

### 我们的标准

**有助于创造积极环境的行为包括：**

| 行为 | 说明 |
|------|------|
| 使用友好和包容性的语言 | 尊重每一位社区成员 |
| 尊重不同的观点和经验 | 接纳不同的想法 |
| 耐心接受建设性批评 | 把反馈视为成长机会 |
| 关注对社区最有利的事情 | 以社区利益为重 |
| 对其他社区成员表示同理心 | 理解和关心他人 |

**不可接受的行为包括：**

| 行为 | 说明 |
|------|------|
| 使用带有性色彩的语言或图像 | 包括不当的昵称和头像 |
| 挑衅、侮辱/贬损评论 | 以及人身或政治攻击 |
| 公开或私下骚扰 | 任何形式的骚扰都不被容忍 |
| 未经许可发布他人隐私 | 如地址、邮箱、照片等 |
| 在专业场合中被合理认为不适当的行为 | 包括但不限于以上 |

### 执行范围

当参与者代表项目或其社区时，本行为准则适用于项目空间和公共空间。

代表项目的行为示例：
- 使用官方项目邮箱
- 通过官方社交媒体账号发布
- 在线上或线下活动中担任代表

### 执行指南

如有滥用、骚扰或其他不可接受的行为，请联系项目维护者：

| 渠道 | 信息 |
|------|------|
| 电子邮件 | `support@bjhr.space` |
| GitHub | @BlueDriftHK |
| Discord | BlueDriftHK#1234 |

维护者将认真审查并酌情处理。

### 处理流程

```mermaid
graph LR
    A[收到举报] --> B{评估严重程度}
    B -->|轻微| C[口头警告]
    B -->|中等| D[书面警告]
    B -->|严重| E[暂时封禁]
    B -->|极其严重| F[永久封禁]
    C --> G[记录存档]
    D --> G
    E --> G
    F --> G
```

---

## 贡献方式概览

### 贡献类型总览

| 贡献类型 | 难度 | 所需时间 | 需要编码 | 适合新手 | 认可方式 |
|----------|------|----------|----------|----------|----------|
| 报告 Bug | ⭐ | 10-30 分钟 | ❌ | ✅ | 致谢名单 |
| 功能建议 | ⭐ | 10-30 分钟 | ❌ | ✅ | 致谢名单 |
| 文档改进 | ⭐⭐ | 30-60 分钟 | 部分 | ✅ | 贡献者页 |
| 翻译 | ⭐⭐ | 1-2 小时 | 部分 | ✅ | 贡献者页 |
| 测试 | ⭐⭐⭐ | 2-4 小时 | 部分 | ⚠️ | 贡献者页 |
| UI/UX 设计 | ⭐⭐⭐ | 2-4 小时 | 部分 | ⚠️ | 贡献者页 |
| 代码贡献 | ⭐⭐⭐⭐ | 4-8 小时 | ✅ | ⚠️ | 贡献者页 |
| 新功能开发 | ⭐⭐⭐⭐⭐ | 1-3 天 | ✅ | ❌ | 核心贡献者 |
| 安全报告 | ⭐⭐⭐ | 1-2 小时 | 可选 | ✅ | 安全致谢 |

### 贡献价值矩阵

```mermaid
quadrantChart
    title 贡献价值矩阵
    x-axis 低影响 --> 高影响
    y-axis 低努力 --> 高努力
    quadrant-1 高价值任务
    quadrant-2 战略任务
    quadrant-3 快速任务
    quadrant-4 日常任务
    "Bug 修复": [0.7, 0.4]
    "新功能": [0.8, 0.7]
    "文档改进": [0.5, 0.2]
    "翻译": [0.4, 0.3]
    "性能优化": [0.75, 0.6]
    "安全修复": [0.9, 0.5]
    "测试": [0.6, 0.35]
    "代码审查": [0.65, 0.25]
```

### 贡献流程概览

```mermaid
flowchart TD
    A[发现可贡献点] --> B{贡献类型}
    
    B -->|代码| C[Fork 项目]
    B -->|文档| D[编辑文档]
    B -->|翻译| E[编辑语言文件]
    B -->|报告问题| F[创建 Issue]
    
    C --> G[创建功能分支]
    G --> H[编写代码]
    H --> I[本地测试]
    I --> J[提交 PR]
    
    D --> K[本地预览]
    K --> J
    
    E --> L[测试翻译]
    L --> J
    
    F --> M[等待回复]
    
    J --> N[代码审查]
    N --> O{审查通过?}
    O -->|是| P[合并 PR]
    O -->|否| Q[修改代码]
    Q --> J
    
    P --> R[更新文档]
    R --> S[致谢贡献者]
```

---

## 快速开始

### 5 分钟快速贡献指南

```bash
# 1. Fork 项目（在 GitHub 网页上点击 Fork 按钮）

# 2. 克隆到本地
git clone https://github.com/YOUR_USERNAME/CF-Worker-M3U8Player.git
cd CF-Worker-M3U8Player

# 3. 创建分支
git checkout -b fix/quick-fix

# 4. 进行修改（例如：修复拼写错误）
# 编辑文件...

# 5. 提交
git add .
git commit -m "✏️ fix(typo): correct spelling in README"

# 6. 推送
git push origin fix/quick-fix

# 7. 在 GitHub 上创建 Pull Request
```

### 适合新手的任务

| 任务 | 难度 | 文件位置 | 说明 |
|------|------|----------|------|
| 修复文档拼写错误 | ⭐ | `README.md` | 检查英文拼写 |
| 添加代码注释 | ⭐ | `_workers.js` | 为函数添加 JSDoc |
| 测试新功能 | ⭐⭐ | 所有文件 | 手动测试并报告 |
| 改进错误提示 | ⭐⭐ | `_workers.js` | 让错误信息更友好 |
| 添加示例 | ⭐⭐ | `README.md` | 添加使用示例 |
| 优化 CSS | ⭐⭐ | `_workers.js` | 改进样式 |

### 寻找任务

```yaml
标签筛选:
  - "good first issue": 适合新手的任务
  - "help wanted": 需要帮助的任务
  - "bug": Bug 修复任务
  - "enhancement": 功能增强任务
  
搜索 Issues:
  - 搜索 "good first issue" 标签
  - 搜索 "help wanted" 标签
  - 查看未分配的任务
```

---

## 开发环境设置

### 前置要求

| 工具 | 版本 | 说明 | 安装命令 |
|------|------|------|----------|
| Node.js | 18+ | JavaScript 运行时 | [官网下载](https://nodejs.org/) |
| npm | 9+ | 包管理器 | 随 Node.js 安装 |
| Wrangler | 最新版 | Cloudflare Workers CLI | `npm install -g wrangler` |
| Git | 2.40+ | 版本控制 | [官网下载](https://git-scm.com/) |
| VS Code | 最新版 | 推荐编辑器 | [官网下载](https://code.visualstudio.com/) |

### 操作系统特定安装

#### macOS

```bash
# 使用 Homebrew
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
brew install node git
npm install -g wrangler

# 验证安装
node --version  # v18.x 或更高
npm --version   # 9.x 或更高
wrangler --version
git --version
```

#### Ubuntu/Debian

```bash
# 更新包管理器
sudo apt update

# 安装 Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs git

# 安装 Wrangler
npm install -g wrangler

# 验证安装
node --version
npm --version
wrangler --version
```

#### Windows

```bash
# 使用 Chocolatey
choco install nodejs git

# 或使用 Winget
winget install OpenJS.NodeJS
winget install Git.Git

# 安装 Wrangler
npm install -g wrangler

# 验证安装
node --version
npm --version
wrangler --version
```

### 项目克隆与初始化

```bash
# 1. Fork 项目（在 GitHub 网页上操作）

# 2. 克隆你的 Fork
git clone https://github.com/YOUR_USERNAME/CF-Worker-M3U8Player.git
cd CF-Worker-M3U8Player

# 3. 添加上游仓库
git remote add upstream https://github.com/BlueDriftHK/CF-Worker-M3U8Player.git

# 4. 验证远程仓库配置
git remote -v
# 应显示:
# origin  https://github.com/YOUR_USERNAME/CF-Worker-M3U8Player.git (fetch)
# origin  https://github.com/YOUR_USERNAME/CF-Worker-M3U8Player.git (push)
# upstream https://github.com/BlueDriftHK/CF-Worker-M3U8Player.git (fetch)
# upstream https://github.com/BlueDriftHK/CF-Worker-M3U8Player.git (push)

# 5. 安装依赖（如果需要，本项目无外部 npm 依赖）
# 项目直接运行在 Cloudflare Workers 上，无需安装依赖

# 6. 配置本地环境变量（可选）
cp .env.example .env
# 编辑 .env 文件，设置 ADMIN_PASSWORD
```

### 本地开发与测试

```bash
# 启动本地开发服务器
wrangler dev --main _workers.js --port 8787

# 访问本地服务
# 浏览器打开 http://localhost:8787

# 查看实时日志（另一个终端）
wrangler tail

# 测试登录
curl -X POST http://localhost:8787/admin/login \
  -H "Content-Type: application/json" \
  -d '{"password":"8837093Ben@"}'

# 部署到 Cloudflare（需要认证）
wrangler login
wrangler deploy --main _workers.js --name your-dev-name

# 查看部署历史
wrangler deployments list
```

### 推荐 VS Code 配置

#### 扩展列表

| 扩展名称 | 用途 | 扩展 ID |
|----------|------|---------|
| ESLint | JavaScript 代码检查 | dbaeumer.vscode-eslint |
| Prettier | 代码格式化 | esbenp.prettier-vscode |
| GitHub Pull Requests | PR 管理 | github.vscode-pull-request-github |
| Code Spell Checker | 拼写检查 | streetsidesoftware.code-spell-checker |
| TODO Highlight | TODO 高亮 | wayou.vscode-todo-highlight |
| GitLens | Git 增强 | eamodio.gitlens |
| Thunder Client | API 测试 | rangav.vscode-thunder-client |
| Color Highlight | 颜色高亮 | naumovs.color-highlight |
| JavaScript (ES6) snippets | ES6 代码片段 | xabikos.javascriptsnippets |

#### 工作区配置

```json
// .vscode/settings.json
{
    // 编辑器配置
    "editor.formatOnSave": true,
    "editor.formatOnPaste": false,
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.codeActionsOnSave": {
        "source.fixAll.eslint": true,
        "source.organizeImports": true
    },
    "editor.tabSize": 4,
    "editor.insertSpaces": true,
    "editor.detectIndentation": false,
    "editor.wordWrap": "on",
    
    // 文件关联
    "files.associations": {
        "_workers.js": "javascript",
        "wrangler.toml": "toml"
    },
    "files.exclude": {
        "**/.git": true,
        "**/.DS_Store": true,
        "**/node_modules": true
    },
    
    // JavaScript 配置
    "javascript.preferences.quoteStyle": "single",
    "javascript.format.insertSpaceAfterFunctionKeywordForAnonymousFunctions": false,
    "javascript.updateImportsOnFileMove.enabled": "always",
    
    // ESLint 配置
    "eslint.enable": true,
    "eslint.validate": ["javascript"],
    
    // 拼写检查
    "cSpell.words": [
        "M3U8",
        "HLS",
        "Cloudflare",
        "Wrangler",
        "wrangler",
        "jsdelivr",
        "colocated"
    ],
    
    // 终端配置
    "terminal.integrated.defaultProfile.windows": "Git Bash",
    "terminal.integrated.fontSize": 13,
    
    // Git 配置
    "git.autofetch": true,
    "git.confirmSync": false,
    "git.enableSmartCommit": true
}
```

#### 调试配置

```json
// .vscode/launch.json
{
    "version": "0.2.0",
    "configurations": [
        {
            "type": "node",
            "request": "launch",
            "name": "Debug Wrangler",
            "runtimeExecutable": "wrangler",
            "runtimeArgs": ["dev", "--main", "_workers.js"],
            "console": "integratedTerminal",
            "skipFiles": ["<node_internals>/**"]
        },
        {
            "type": "chrome",
            "request": "launch",
            "name": "Debug Chrome",
            "url": "http://localhost:8787",
            "webRoot": "${workspaceFolder}"
        }
    ],
    "compounds": [
        {
            "name": "Full Debug",
            "configurations": ["Debug Wrangler", "Debug Chrome"]
        }
    ]
}
```

### 环境变量配置

```bash
# .env.example
# Cloudflare 配置
CLOUDFLARE_ACCOUNT_ID=your_account_id
CLOUDFLARE_API_TOKEN=your_api_token

# 应用配置
ADMIN_PASSWORD=your_strong_password_here
ENVIRONMENT=development

# 调试配置
DEBUG=true
LOG_LEVEL=debug
```

---

## 代码规范

### JavaScript/ES2020 规范

#### 命名规范

| 类型 | 规范 | 示例 | 说明 |
|------|------|------|------|
| 变量 | camelCase | `let downloadSpeed = 0;` | 名词或形容词 |
| 常量 | UPPER_SNAKE_CASE | `const MAX_BUFFER_LENGTH = 30;` | 全大写，下划线分隔 |
| 函数 | camelCase，动词开头 | `function calculateSpeed() {}` | 动词+名词 |
| 类 | PascalCase | `class HlsPlayer {}` | 名词 |
| 私有属性 | 下划线前缀 | `this._internalState` | 仅内部使用 |
| 事件处理 | handle 前缀 | `function handleError() {}` | handle + 事件名 |
| 布尔值 | is/has/can 前缀 | `let isPlaying = false;` | 问题形式 |
| 数组 | 复数形式 | `let fragments = [];` | 名词复数 |
| 文件 | 小写 + 连字符 | `hls-player.js` | 不使用空格 |

#### 代码格式

```javascript
// ==================== 好的示例 ====================

// 函数定义
function calculateDownloadSpeed(bytesLoaded, timeElapsed) {
    // 边界条件检查
    if (timeElapsed <= 0) {
        return 0;
    }
    
    // 计算速度（KB/s）
    const speedKBps = (bytesLoaded / 1024) / (timeElapsed / 1000);
    
    // 限制最大值
    return Math.min(speedKBps, 100000);
}

// 对象定义
const playerConfig = {
    maxBufferLength: 30,
    enableWorker: true,
    liveSyncDurationCount: 3
};

// 数组遍历
const availableQualities = [1080, 720, 480, 360];
availableQualities.forEach(quality => {
    console.log(`${quality}p`);
});

// 条件判断
if (bufferHealth > 30) {
    quality = 'excellent';
} else if (bufferHealth > 15) {
    quality = 'good';
} else if (bufferHealth > 8) {
    quality = 'normal';
} else {
    quality = 'poor';
}

// ==================== 不好的示例 ====================

// ❌ 缺少空格
function badFunction(a,b){
    if(a>b)return a;
    return b;
}

// ❌ 行太长（超过100字符）
const longLine = 'This is a very long line that exceeds 100 characters and should be broken into multiple lines for better readability';

// ❌ 变量名不清晰
let x = 0;      // 应该用 meaningfulName
let d = [];     // 应该用 downloads

// ❌ 魔法数字
if (bufferTime < 5) {  // 5 应该定义为常量
    doSomething();
}
```

#### 空格与缩进规则

| 规则 | 要求 | 正确示例 | 错误示例 |
|------|------|----------|----------|
| 缩进 | 4 空格 | `····return value;` | `··return value;` 或 `\treturn value;` |
| 引号 | 单引号 | `'string'` | `"string"` |
| 分号 | 必须 | `let x = 1;` | `let x = 1` |
| 大括号 | K&R 风格 | `if (x) {` 换行 `}` | `if (x) { do(); }` |
| 行长度 | ≤ 100 字符 | 超过时换行 | 超长单行 |
| 尾随逗号 | 允许 | `[1, 2, 3,]` | - |
| 运算符空格 | 两侧加空格 | `a + b` | `a+b` |
| 逗号空格 | 后加空格 | `[1, 2, 3]` | `[1,2,3]` |
| 函数空格 | 函数名后不加 | `function test()` | `function test ()` |
| 括号空格 | 括号内不加 | `if (condition)` | `if ( condition )` |

#### 注释规范

```javascript
/**
 * 计算下载速度
 * 
 * @description 根据已下载的字节数和耗时，计算平均下载速度
 * 
 * @param {number} bytes - 已下载的字节数
 * @param {number} duration - 耗时（毫秒）
 * @returns {number} 速度（KB/s），范围 0-100000
 * 
 * @example
 * const speed = calculateSpeed(1024000, 2000);
 * console.log(speed); // 500 KB/s
 */
function calculateSpeed(bytes, duration) {
    // 边界条件：防止除零错误
    if (duration === 0) return 0;
    
    // 计算速度（KB/s）
    const speed = (bytes / 1024) / (duration / 1000);
    
    // TODO: 添加单位格式化功能
    // FIXME: 修复速度超过 100MB/s 时的显示问题
    // NOTE: 此处限制最大值是为了防止异常数据
    // HACK: 使用 Math.min 临时解决溢出问题
    // XXX: 需要重构速度计算逻辑
    
    return Math.min(speed, 100000);
}

// 单行注释示例
let maxRetries = 3;  // 最大重试次数

// 多行注释示例
/*
 * 这是一个多行注释
 * 用于详细说明复杂的逻辑
 */
```

#### JSDoc 标签参考

| 标签 | 用途 | 示例 |
|------|------|------|
| `@param` | 参数说明 | `@param {string} name - 名称` |
| `@returns` | 返回值说明 | `@returns {number} 计算结果` |
| `@throws` | 异常说明 | `@throws {Error} 当参数无效时` |
| `@example` | 使用示例 | `@example calculateSpeed(1024, 1000)` |
| `@deprecated` | 已废弃 | `@deprecated 请使用 newFunction` |
| `@see` | 参考链接 | `@see {@link http://example.com}` |
| `@todo` | 待办事项 | `@todo 添加错误处理` |
| `@type` | 类型定义 | `@type {number[]}` |

#### 项目特定规范

```javascript
// _workers.js 文件结构规范

// ============================================================
// 1. 常量定义区（文件开头）
// ============================================================
const ADMIN_PASSWORD = '...';
const LANGUAGES = { ... };
const NGINX_TEMPLATES = { ... };

// ============================================================
// 2. 辅助函数区
// ============================================================
/**
 * 生成管理员界面 HTML
 * @param {string} lang - 语言代码 ('zh-CN'|'zh-TW'|'en')
 * @returns {string} 完整的 HTML 字符串
 */
function generateAdminHTML(lang) {
    // 实现代码...
}

/**
 * HTML 转义函数，防止 XSS 攻击
 * @param {string} text - 需要转义的文本
 * @returns {string} 转义后的文本
 */
function escapeHtml(text) {
    // 实现代码...
}

// ============================================================
// 3. 核心功能区
// ============================================================
function startHls(url) { ... }
function playDirect() { ... }
function playProxy() { ... }

// ============================================================
// 4. 事件处理区
// ============================================================
hls.on(Hls.Events.MANIFEST_PARSED, function(event, data) { ... });
hls.on(Hls.Events.FRAG_LOADED, function(event, data) { ... });

// ============================================================
// 5. 初始化函数区
// ============================================================
function init() { ... }

// ============================================================
// 6. 导出模块
// ============================================================
export default {
    fetch(request, env, ctx) {
        return handleRequest(request, env, ctx);
    }
};
```

### ESLint 配置

```javascript
// .eslintrc.js
module.exports = {
    env: {
        browser: true,
        es2020: true,
        node: true,
        webextensions: true
    },
    extends: [
        'eslint:recommended',
        'plugin:prettier/recommended'
    ],
    parserOptions: {
        ecmaVersion: 2020,
        sourceType: 'module',
        ecmaFeatures: {
            impliedStrict: true
        }
    },
    rules: {
        // 代码风格
        'indent': ['error', 4, { 'SwitchCase': 1 }],
        'quotes': ['error', 'single', { 'avoidEscape': true }],
        'semi': ['error', 'always'],
        'comma-dangle': ['error', 'never'],
        'no-trailing-spaces': 'error',
        'eol-last': ['error', 'always'],
        
        // 最佳实践
        'eqeqeq': ['error', 'always'],
        'curly': ['error', 'all'],
        'no-console': ['warn', { 'allow': ['warn', 'error'] }],
        'no-unused-vars': ['warn', { 'argsIgnorePattern': '^_' }],
        'no-var': 'error',
        'prefer-const': 'error',
        
        // 代码复杂度
        'complexity': ['warn', 15],
        'max-depth': ['warn', 4],
        'max-lines-per-function': ['warn', { 'max': 100, 'skipBlankLines': true }],
        
        // 空行控制
        'padding-line-between-statements': [
            'error',
            { 'blankLine': 'always', 'prev': ['const', 'let', 'var'], 'next': '*' },
            { 'blankLine': 'any', 'prev': ['const', 'let', 'var'], 'next': ['const', 'let', 'var'] },
            { 'blankLine': 'always', 'prev': 'function', 'next': '*' }
        ]
    },
    globals: {
        Hls: 'readonly',
        Chart: 'readonly',
        video: 'writable',
        hls: 'writable'
    },
    ignorePatterns: ['node_modules/', 'dist/', '*.min.js']
};
```

### Prettier 配置

```json
// .prettierrc
{
    "semi": true,
    "singleQuote": true,
    "tabWidth": 4,
    "useTabs": false,
    "trailingComma": "none",
    "printWidth": 100,
    "bracketSpacing": true,
    "arrowParens": "always",
    "endOfLine": "lf",
    "htmlWhitespaceSensitivity": "css",
    "jsxSingleQuote": false,
    "proseWrap": "preserve",
    "quoteProps": "as-needed"
}
```

### 代码复杂度检查

```javascript
// 使用以下工具检查代码复杂度
// npm install -g eslint

// 检查代码
eslint _workers.js

// 修复可自动修复的问题
eslint _workers.js --fix

// 查看复杂度报告
eslint _workers.js --rule 'complexity: [error, 10]'
```

### Git Hooks 配置

```json
// .husky/pre-commit
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

npm run lint
npm run format
npm run test

// package.json
{
    "scripts": {
        "lint": "eslint _workers.js",
        "format": "prettier --write _workers.js",
        "test": "node test.js",
        "prepare": "husky install"
    }
}
```

---

## 提交规范

### 提交信息格式

标准格式：

```
<type>(<scope>): <subject>

<body>

<footer>
```

### 提交类型与图标

| 类型 | 图标 | 代码 | 说明 | 示例 |
|------|------|------|------|------|
| 新功能 | ✨ | `feat:` | 添加新功能 | `✨ feat(proxy): add base64 proxy support` |
| Bug修复 | 🐛 | `fix:` | 修复 Bug | `🐛 fix(player): resolve autoplay blocked on Safari` |
| 文档 | 📝 | `docs:` | 文档更新 | `📝 docs(readme): update deployment guide` |
| 样式 | 🎨 | `style:` | 代码格式/界面样式 | `🎨 style(css): update glassmorphism effect` |
| 重构 | ♻️ | `refactor:` | 代码重构 | `♻️ refactor(hls): extract fragment stats logic` |
| 性能 | ⚡ | `perf:` | 性能优化 | `⚡ perf(chart): reduce chart update frequency` |
| 测试 | ✅ | `test:` | 测试相关 | `✅ test(api): add login test cases` |
| 工具 | 🔧 | `chore:` | 构建/工具配置 | `🔧 chore(wrangler): update compatibility date` |
| 翻译 | 🌐 | `i18n:` | 多语言 | `🌐 i18n(lang): add Japanese language support` |
| 安全 | 🔒 | `security:` | 安全相关 | `🔒 security(auth): use env variable for password` |
| 回滚 | ⏪ | `revert:` | 回滚代码 | `⏪ revert: revert commit abc123` |
| 拼写 | ✏️ | `typo:` | 修复拼写错误 | `✏️ typo(docs): fix spelling in README` |
| 合并 | 🔀 | `merge:` | 合并分支 | `🔀 merge: merge branch 'feature/xxx'` |
| 发布 | 📦 | `release:` | 发布版本 | `📦 release: v2.0.0` |

### Scope 范围说明

| Scope | 说明 | 示例文件 |
|-------|------|----------|
| `player` | 播放器核心功能 | `_workers.js` |
| `proxy` | 代理路由功能 | `_workers.js` |
| `ui` | 用户界面相关 | `_workers.js` (CSS/HTML) |
| `lang` | 多语言相关 | `LANGUAGES` 对象 |
| `api` | API 端点相关 | `handleRequest` 函数 |
| `log` | 日志系统 | `addLog`, `filterLogs` |
| `chart` | 速度图表 | `speedChart`, `initChart` |
| `auth` | 认证相关 | `login`, `logout` |
| `config` | 配置相关 | `ADMIN_PASSWORD` |
| `docs` | 文档相关 | `*.md` 文件 |
| `security` | 安全相关 | `SECURITY.md` |
| `test` | 测试相关 | `test.js` |

### 提交信息示例

#### 简单提交

```bash
# 修复 Bug
git commit -m "🐛 fix(player): fix buffer health display"

# 添加功能
git commit -m "✨ feat(ui): add new theme color option"

# 更新文档
git commit -m "📝 docs(readme): add FAQ section"

# 修复拼写
git commit -m "✏️ typo: fix spelling in comments"
```

#### 带说明的提交

```bash
# 带详细说明
git commit -m "🐛 fix(proxy): resolve CORS issue on iOS Safari

- Add specific headers for iOS compatibility
- Update CORS handling logic
- Add user agent detection

Closes #123"

# 带多个关联 Issue
git commit -m "✨ feat(player): add quality switching indicator

- Add visual indicator when switching quality
- Show loading state during switch
- Add error handling for failed switches

Closes #456, #789"
```

#### 重大变更提交

```bash
# 重大变更（Breaking Change）
git commit -m "✨ feat(api)!: change proxy endpoint format

BREAKING CHANGE: The proxy endpoint now requires base64 encoding

Old: /proxy/https://example.com/stream.m3u8
New: /proxy/aHR0cHM6Ly9leGFtcGxlLmNvbS9zdHJlYW0ubTN1OA==

Migration guide: Use btoa() to encode URLs before passing to proxy endpoint"
```

#### 多行/多文件提交

```bash
git commit -m "✨ feat(lang): add Japanese language support

- Add ja language configuration
- Translate all UI strings
- Update language selector

Co-authored-by: Contributor Name <email@example.com>
Reviewed-by: BlueDriftHK"
```

### 提交频率建议

| 情况 | 建议 |
|------|------|
| 单个逻辑变更 | 一个 commit |
| 多个不相关的变更 | 多个 commit |
| 修复 PR 反馈 | 可以新增 commit 或 squash |
| 重大变更 | 单独 commit，标注 BREAKING CHANGE |

### 提交信息检查清单

```markdown
## 提交前检查

- [ ] 类型（type）正确且使用图标
- [ ] Scope 有意义（如适用）
- [ ] 主题（subject）清晰简洁（≤ 50 字符）
- [ ] 使用英文或中文（推荐英文）
- [ ] 主题不以句号结尾
- [ ] 如果适用，添加了 body 说明
- [ ] body 每行 ≤ 72 字符
- [ ] 如果关闭 Issue，添加了 Closes #xxx
- [ ] 检查了拼写和语法
- [ ] 重大变更标注了 BREAKING CHANGE
```

### 提交信息模板

```bash
# 配置 Git 提交模板
git config --global commit.template ~/.gitcommit_template

# .gitcommit_template 文件内容
# <type>(<scope>): <subject>
# 
# <body>
# 
# <footer>
# 
# --- 提交类型 ---
# feat:     新功能 ✨
# fix:      Bug 修复 🐛
# docs:     文档更新 📝
# style:    代码格式/样式 🎨
# refactor: 代码重构 ♻️
# perf:     性能优化 ⚡
# test:     测试相关 ✅
# chore:    构建/工具 🔧
# i18n:     多语言 🌐
# security: 安全 🔒
# 
# --- 示例 ---
# feat(proxy): add base64 proxy support
# 
# - Add new /proxy endpoint
# - Support base64 encoded URLs
# - Update documentation
# 
# Closes #123
```

---

## Pull Request 流程

### PR 生命周期

```mermaid
stateDiagram-v2
    [*] --> Draft: 创建草稿 PR
    Draft --> Ready: 标记为就绪
    Ready --> Review: 请求审查
    Review --> Changes: 需要修改
    Changes --> Review: 提交修改
    Review --> Approved: 审查通过
    Approved --> Merged: 合并 PR
    Approved --> Closed: 关闭 PR
    Merged --> [*]
    Closed --> [*]
```

### 创建 PR 步骤

```bash
# 1. 同步上游仓库（保持最新）
git checkout main
git fetch upstream
git merge upstream/main
git push origin main

# 2. 创建功能分支（使用有意义的名字）
# 功能分支命名格式: feat/功能描述
git checkout -b feat/add-playlist-support
# 或
git checkout -b fix/autoplay-issue
# 或
git checkout -b docs/update-readme

# 3. 进行代码修改
# ... 编辑文件 ...

# 4. 查看修改
git status
git diff --stat

# 5. 添加修改的文件（选择性添加）
git add _workers.js
git add README.md

# 6. 提交（使用规范格式）
git commit -m "✨ feat(player): add playlist收藏功能"

# 7. 推送到你的 Fork
git push origin feat/add-playlist-support

# 8. 在 GitHub 上创建 Pull Request
# 访问: https://github.com/YOUR_USERNAME/CF-Worker-M3U8Player
# 点击 "Compare & pull request" 按钮
```

### PR 描述模板

```markdown
## 📌 变更类型

- [ ] ✨ 新功能 (feat)
- [ ] 🐛 Bug 修复 (fix)
- [ ] 📝 文档更新 (docs)
- [ ] 🎨 样式调整 (style)
- [ ] ♻️ 代码重构 (refactor)
- [ ] ⚡ 性能优化 (perf)
- [ ] ✅ 测试 (test)
- [ ] 🔧 配置变更 (chore)
- [ ] 🌐 多语言 (i18n)
- [ ] 🔒 安全 (security)

## 📝 变更内容

### 描述
[简要描述你的变更内容和目的]

### 相关 Issue
- Closes #123
- Related to #456

## ✅ 测试

- [ ] 本地测试通过
- [ ] 添加了测试用例（如适用）
- [ ] 现有测试全部通过
- [ ] 手动测试了主要功能

## 🔍 检查清单

### 代码质量
- [ ] 代码符合项目规范
- [ ] 添加了必要的注释
- [ ] 没有遗留的调试代码
- [ ] 变量命名清晰有意义

### 文档更新
- [ ] 更新了 README.md（如适用）
- [ ] 更新了 API 文档（如适用）
- [ ] 添加了使用示例（如适用）

### 兼容性
- [ ] 测试了桌面端 Chrome
- [ ] 测试了桌面端 Firefox
- [ ] 测试了桌面端 Safari（如可用）
- [ ] 测试了移动端 Chrome
- [ ] 测试了移动端 Safari（如可用）
- [ ] 响应式布局正常

### 多语言（如适用）
- [ ] 添加了新的语言配置
- [ ] 翻译了所有字段
- [ ] 测试了语言切换功能

## 📸 截图/录屏

[添加截图或录屏链接，展示变更前后对比]

## 📊 性能影响

| 指标 | 变更前 | 变更后 |
|------|--------|--------|
| API 响应时间 | - | - |
| 首屏加载 | - | - |
| 内存占用 | - | - |

## 📝 额外说明

[任何其他需要说明的内容，如依赖变更、迁移指南等]

## 🤝 贡献者确认

- [ ] 我同意本项目的许可证（GPL-3.0）
- [ ] 我代表自己提交此 PR
- [ ] 我已阅读并遵守行为准则
```

### PR 分支命名规范

| 分支类型 | 命名格式 | 示例 |
|----------|----------|------|
| 新功能 | `feat/描述` | `feat/add-playlist` |
| Bug 修复 | `fix/描述` | `fix/autoplay-safari` |
| 文档 | `docs/描述` | `docs/update-readme` |
| 重构 | `refactor/描述` | `refactor/hls-config` |
| 性能 | `perf/描述` | `perf/chart-update` |
| 测试 | `test/描述` | `test/login-api` |
| 翻译 | `i18n/描述` | `i18n/ja-japanese` |
| 紧急修复 | `hotfix/描述` | `hotfix/security-patch` |

### PR 状态说明

| 状态 | 含义 | 操作 |
|------|------|------|
| 🟢 Open | PR 已创建，等待处理 | 等待审查 |
| 🟡 Draft | 草稿状态，开发中 | 继续开发 |
| 🔵 Changes requested | 需要修改 | 响应反馈 |
| 🟣 Approved | 审查通过 | 等待合并 |
| 🟢 Merged | 已合并 | 完成 |
| 🔴 Closed | 已关闭 | 未合并 |
| ⏳ Stale | 长时间无活动 | 可能关闭 |

### PR 合并策略

| 策略 | 适用场景 | 说明 |
|------|----------|------|
| **Squash and merge** | 多 commit 的功能分支 | 合并为一个 commit，保持历史整洁 |
| **Rebase and merge** | 需要线性历史 | 线性合并，不创建 merge commit |
| **Create a merge commit** | 保留完整历史 | 保留所有 commit 记录 |

---

## 代码审查指南

### 审查者角色

| 角色 | 职责 | 权限 |
|------|------|------|
| **审查者** | 审查代码质量、提出改进建议 | 评论、请求修改 |
| **批准者** | 最终批准合并 | 批准、合并 |
| **维护者** | 整体质量把控 | 所有权限 |

### 审查者检查清单

```markdown
## 代码审查检查清单

### 功能性 (Functionality)
- [ ] 代码实现了预期功能
- [ ] 没有破坏现有功能
- [ ] 边界条件处理正确
- [ ] 错误处理完善
- [ ] 异步操作正确

### 代码质量 (Code Quality)
- [ ] 代码可读性良好
- [ ] 命名符合规范
- [ ] 注释充分且准确
- [ ] 没有重复代码
- [ ] 复杂度合理（不超过 15）
- [ ] 没有 TODO/FIXME 遗留（除非有意）

### 性能 (Performance)
- [ ] 没有明显的性能问题
- [ ] 内存使用合理
- [ ] 避免了不必要的循环
- [ ] DOM 操作高效

### 安全 (Security)
- [ ] 没有安全漏洞
- [ ] 输入验证完善
- [ ] 敏感信息没有硬编码
- [ ] XSS 防护到位
- [ ] SQL 注入防护（如适用）

### 兼容性 (Compatibility)
- [ ] 浏览器兼容性良好
- [ ] 移动端适配正确
- [ ] 响应式设计正常
- [ ] 多语言支持完整（如适用）

### 文档 (Documentation)
- [ ] 更新了相关文档
- [ ] 添加了必要的注释
- [ ] JSDoc 完整
```

### 审查反馈指南

#### 好的反馈 ✅

```markdown
## 具体且有建设性的反馈

- "这个实现很好！建议把魔法数字 `5` 提取为常量 `MIN_BUFFER_SECONDS`"
- "考虑添加单元测试覆盖这个函数，因为它处理边界条件"
- "这部分代码可以重构为独立的辅助函数，提高可维护性"
- "这里添加一个注释说明为什么需要这个特殊处理"
- "这个变量名 `data` 不够清晰，建议改为 `fragmentData`"
```

#### 不好的反馈 ❌

```markdown
## 模糊或无帮助的反馈

- "这里写错了"（没有具体说明哪里错了）
- "重写这段代码"（没有提供指导）
- "为什么这样写？"（语气不善）
- "不好"（太模糊）
- "❌"（只有符号，没有说明）
```

### 反馈分类与标签

| 严重程度 | 标签 | 含义 | 响应要求 |
|----------|------|------|----------|
| 🔴 阻塞 | `blocking` | 必须修改才能合并 | 必须解决 |
| 🟠 严重 | `required` | 强烈建议修改 | 应该解决 |
| 🟡 建议 | `suggestion` | 可选改进 | 考虑一下 |
| 🔵 问题 | `question` | 需要澄清 | 回复说明 |
| 🟢 赞许 | `praise` | 做得好的地方 | 可以忽略 |
| ⚪ 琐碎 | `nitpick` | 小问题 | 可以后续修复 |

### 审查响应时间

| 角色 | 响应时间 | 说明 |
|------|----------|------|
| 提交者 | 24 小时内 | 响应审查反馈 |
| 审查者 | 48 小时内 | 完成首次审查 |
| 维护者 | 72 小时内 | 处理阻塞问题 |

---

## 测试指南

### 测试类型

| 测试类型 | 说明 | 工具 | 是否必需 |
|----------|------|------|----------|
| 手动测试 | 浏览器中手动测试 | 无 | ✅ 必需 |
| 兼容性测试 | 多浏览器测试 | BrowserStack | ⚠️ 推荐 |
| 性能测试 | 响应速度测试 | Lighthouse | ⚠️ 推荐 |
| 安全测试 | 基础安全检查 | 手动 | ⚠️ 推荐 |
| 单元测试 | 函数级测试 | Jest | 🔮 计划中 |
| E2E 测试 | 端到端测试 | Playwright | 🔮 计划中 |

### 手动测试清单

```markdown
## 播放器功能测试

### 基础播放
- [ ] 直接播放模式 - 正常播放
- [ ] 代理播放模式 - 正常播放
- [ ] 测试流按钮 - 加载测试流
- [ ] 粘贴按钮 - 粘贴剪贴板内容

### 清晰度切换
- [ ] 自动模式 - 正常工作
- [ ] 手动切换 - 切换后画面变化
- [ ] 切换后编码格式更新

### 键盘快捷键
- [ ] Space - 播放/暂停
- [ ] ← - 后退 10 秒
- [ ] → - 前进 10 秒
- [ ] F - 全屏切换

### 实时监控
- [ ] 速度图表 - 有数据更新
- [ ] 缓冲健康度 - 正确显示
- [ ] 流量统计 - 数字增长
- [ ] 帧率显示 - 正确显示
- [ ] 分辨率显示 - 正确显示

### 日志系统
- [ ] 日志记录 - 正确记录操作
- [ ] 日志过滤 - 按类型过滤
- [ ] 日志导出 - 导出为 .txt 文件
- [ ] 日志清空 - 清空所有日志

## 网络功能测试

- [ ] CDN 节点信息 - 正确显示 colo/IP/国家
- [ ] Ping 测试 - 返回延迟值
- [ ] 刷新网络信息 - 更新数据

## 设备信息测试

- [ ] 操作系统 - 正确识别
- [ ] 浏览器类型 - 正确识别
- [ ] HLS 支持 - 正确检测

## 界面测试

### 桌面端（宽度 > 768px）
- [ ] 布局正常
- [ ] 侧边栏正常显示
- [ ] 卡片可折叠
- [ ] 多语言切换正常

### 移动端（宽度 ≤ 768px）
- [ ] 布局响应式
- [ ] 菜单按钮显示
- [ ] 侧边抽屉可打开/关闭
- [ ] 遮罩层点击关闭
- [ ] 触摸操作正常

## 代理功能测试

- [ ] Base64 编码 URL 正确代理
- [ ] CORS 头正确添加
- [ ] Content-Type 正确透传
- [ ] 错误处理正常
```

### 浏览器兼容性测试

| 浏览器 | 版本 | 测试重点 | 状态要求 |
|--------|------|----------|----------|
| Chrome | 最新版 | 全部功能 | ✅ 必须通过 |
| Firefox | 最新版 | 全部功能 | ✅ 必须通过 |
| Safari | 最新版 | 全部功能 | ⚠️ 建议通过 |
| Edge | 最新版 | 全部功能 | ✅ 必须通过 |
| Chrome (移动) | 最新版 | UI 触摸 | ✅ 必须通过 |
| Safari (移动) | 最新版 | UI 触摸 | ⚠️ 建议通过 |
| Firefox (移动) | 最新版 | UI 触摸 | ⚠️ 可选 |
| 微信浏览器 | 最新版 | 基础播放 | ⚠️ 可选 |

### 性能测试

```bash
# 使用 Lighthouse 测试
npm install -g lighthouse

# 测试桌面端
lighthouse https://your-worker.dev/admin/panel \
  --view \
  --preset=desktop \
  --output=html \
  --output-path=./lighthouse-desktop.html

# 测试移动端
lighthouse https://your-worker.dev/admin/panel \
  --view \
  --preset=mobile \
  --output=html \
  --output-path=./lighthouse-mobile.html

# 使用 Wrangler 性能分析
wrangler dev --inspector-port 9229

# 测量 API 响应时间
time curl -s https://your-worker.dev/admin/ping > /dev/null

# 使用 ab (Apache Bench) 进行压力测试
ab -n 1000 -c 10 https://your-worker.dev/admin/ping
```

### 性能基准

| 指标 | 目标值 | 警告值 | 严重值 |
|------|--------|--------|--------|
| API 响应时间 | < 50ms | > 100ms | > 200ms |
| 首屏加载时间 | < 500ms | > 1s | > 2s |
| 首字节时间 (TTFB) | < 200ms | > 500ms | > 1s |
| 最大内容绘制 (LCP) | < 800ms | > 1.5s | > 2.5s |
| 首次输入延迟 (FID) | < 50ms | > 100ms | > 200ms |
| 累积布局偏移 (CLS) | < 0.1 | > 0.25 | > 0.5 |

### 测试报告模板

```markdown
## 测试报告

### 测试信息
- **测试版本**: v2.0.0
- **测试日期**: YYYY-MM-DD
- **测试人员**: [姓名]
- **测试环境**: [浏览器/操作系统]

### 测试结果总览

| 测试类别 | 通过 | 失败 | 跳过 | 通过率 |
|----------|------|------|------|--------|
| 播放器功能 | 10 | 0 | 0 | 100% |
| 网络功能 | 5 | 0 | 0 | 100% |
| 界面测试 | 8 | 0 | 0 | 100% |
| 兼容性测试 | 6 | 0 | 0 | 100% |
| **总计** | **29** | **0** | **0** | **100%** |

### 发现的 Bug

| ID | 严重程度 | 描述 | 状态 |
|----|----------|------|------|
| - | - | 无 | - |

### 性能数据

| 指标 | 测量值 | 目标值 | 状态 |
|------|--------|--------|------|
| API 响应时间 | 45ms | < 50ms | ✅ 通过 |
| 首屏加载 | 480ms | < 500ms | ✅ 通过 |

### 结论

[测试结论]
```

---

## 文档贡献

### 文档类型

| 文档 | 位置 | 说明 | 更新频率 |
|------|------|------|----------|
| README.md | 根目录 | 项目主文档 | 随版本更新 |
| SECURITY.md | 根目录 | 安全政策 | 季度更新 |
| CONTRIBUTING.md | 根目录 | 贡献指南 | 季度更新 |
| CODE_OF_CONDUCT.md | 根目录 | 行为准则 | 年度更新 |
| CHANGELOG.md | 根目录 | 变更日志 | 随版本更新 |
| 中文 Wiki | GitHub Wiki | 详细中文文档 | 月度更新 |
| English Wiki | GitHub Wiki | 详细英文文档 | 月度更新 |

### 文档规范

```markdown
# 标题规范

# 一级标题（页面主标题）- 仅用一次
## 二级标题（章节标题）- 主要分段
### 三级标题（小节标题）- 子章节
#### 四级标题（细分）- 仅在必要时使用

## 格式规范

- **粗体**: 用于强调
- *斜体*: 用于术语或外文
- `代码`: 用于代码、命令、文件名
- [链接](url): 使用描述性文本

## 代码块规范

```javascript
// 指定语言以获得语法高亮
const example = 'code';
```

## 列表规范

### 无序列表
- 项目 1
- 项目 2
  - 子项目 2.1

### 有序列表
1. 第一步
2. 第二步

## 表格规范

| 列1 | 列2 | 列3 |
|-----|-----|-----|
| 内容 | 内容 | 内容 |

## 引用规范

> 引用内容
> 多行引用

## 警告框规范

> **注意**: 重要提示信息

> **警告**: 警告信息

> **提示**: 提示信息
```

### 文档更新检查清单

```markdown
## 文档更新检查

- [ ] 更新了 README.md
- [ ] 更新了 API 文档
- [ ] 添加了代码示例
- [ ] 添加了截图（如需要）
- [ ] 更新了版本号
- [ ] 更新了最后更新日期
- [ ] 检查了所有链接有效性
- [ ] 检查了拼写和语法
- [ ] 格式符合 Markdown 规范
- [ ] 添加了目录（长文档）
```

---

## 翻译贡献

### 支持的语言

| 语言代码 | 语言名称 | 状态 | 字段数 | 维护者 |
|----------|----------|------|--------|--------|
| `zh-CN` | 简体中文 | ✅ 完整 | ~120 | 项目维护者 |
| `zh-TW` | 繁体中文 | ✅ 完整 | ~120 | 项目维护者 |
| `en` | English | ✅ 完整 | ~120 | 项目维护者 |
| `ja` | 日本語 | ⚠️ 待贡献 | ~120 | 待招募 |
| `ko` | 한국어 | ⚠️ 待贡献 | ~120 | 待招募 |
| `ru` | Русский | ⚠️ 待贡献 | ~120 | 待招募 |
| `fr` | Français | ⚠️ 待贡献 | ~120 | 待招募 |
| `de` | Deutsch | ⚠️ 待贡献 | ~120 | 待招募 |
| `es` | Español | ⚠️ 待贡献 | ~120 | 待招募 |
| `it` | Italiano | ⚠️ 待贡献 | ~120 | 待招募 |
| `pt` | Português | ⚠️ 待贡献 | ~120 | 待招募 |
| `nl` | Nederlands | ⚠️ 待贡献 | ~120 | 待招募 |
| `pl` | Polski | ⚠️ 待贡献 | ~120 | 待招募 |
| `tr` | Türkçe | ⚠️ 待贡献 | ~120 | 待招募 |
| `vi` | Tiếng Việt | ⚠️ 待贡献 | ~120 | 待招募 |
| `th` | ภาษาไทย | ⚠️ 待贡献 | ~120 | 待招募 |
| `ar` | العربية | ⚠️ 待贡献 | ~120 | 待招募 |
| `hi` | हिन्दी | ⚠️ 待贡献 | ~120 | 待招募 |

### 翻译步骤

```javascript
// 1. 在 LANGUAGES 对象中添加新语言
const LANGUAGES = {
    // ... 现有语言
    
    // 添加日语
    'ja': {
        // 基本信息
        name: '日本語',
        app_name: 'M3U8 PRO',
        badge: 'HLSプレーヤー',
        
        // 登录页面
        login_title: '⚡ サーバーアクセス',
        login_placeholder: 'パスワードを入力',
        login_btn: '🔓 認証',
        login_checking: '検証中...',
        login_success: '検証成功、リダイレクト中...',
        login_error: 'パスワードが違います',
        
        // 导航栏
        nav_player: '🎬 プレーヤー',
        nav_network: '🌐 ネットワーク',
        nav_logs: '📋 ログ',
        nav_logout: '✕ ログアウト',
        
        // 播放器界面
        placeholder_waiting: '🎬 準備完了',
        placeholder_loading: '⏳ 読み込み中...',
        input_label: '🎬 M3U8 アドレス',
        btn_play: '▶ 再生',
        btn_proxy: '🔄 プロキシ',
        btn_test: '🧪 テスト',
        btn_paste: '📋 貼り付け',
        
        // ... 其他约 100 个字段
    }
};

// 2. 测试翻译
// 访问 https://your-worker.dev/admin/panel?lang=ja

// 3. 提交 PR
git add _workers.js
git commit -m "🌐 i18n(lang): add Japanese language support"
git push origin i18n/add-japanese
```

### 翻译规范

| 要求 | 说明 | 正确示例 | 错误示例 |
|------|------|----------|----------|
| 准确性 | 准确传达原文意思 | "播放" → "Play" | "播放" → "Pla
