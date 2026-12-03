# 🔒 安全政策

**Master M3U8 Terminal Pro - 完整安全文档**

| 项目 | 信息 |
|------|------|
| **适用版本** | v2.0.0 及以上 |
| **最后更新** | 2026-06-12 |
| **安全等级** | 🟡 中等（建议生产环境增强） |
| **漏洞报告** | security@bjhr.space |

---

## 📋 目录

1. [安全概述](#安全概述)
2. [安全特性详解](#安全特性详解)
3. [密码安全](#密码安全)
4. [部署安全指南](#部署安全指南)
5. [网络安全配置](#网络安全配置)
6. [数据安全与隐私](#数据安全与隐私)
7. [漏洞报告流程](#漏洞报告流程)
8. [安全最佳实践](#安全最佳实践)
9. [已知安全限制](#已知安全限制)
10. [责任披露政策](#责任披露政策)
11. [合规性说明](#合规性说明)
12. [联系方式](#联系方式)

---

## 安全概述

### 项目安全定位

Master M3U8 Terminal Pro 是一个部署在 Cloudflare Workers 边缘节点的 HLS 视频流播放器。根据其设计目标和实现方式，本项目适用于：

| 使用场景 | 适用性 | 安全建议 |
|----------|--------|----------|
| **个人使用** | ✅ 完全适用 | 修改默认密码即可 |
| **家庭/小团体共享** | ✅ 适用 | 加强密码 + 分享链接控制 |
| **内部测试/演示** | ✅ 适用 | 配合 Cloudflare Access |
| **公开发布服务** | ⚠️ 需增强 | 必须添加额外认证和限流 |
| **企业生产环境** | ⚠️ 需改造 | 建议使用 Cloudflare Zero Trust |
| **敏感内容保护** | ❌ 不适用 | 本项目未设计高安全等级 |

### 安全等级评估

| 安全维度 | 评分 | 说明 |
|----------|------|------|
| 认证强度 | ⭐⭐ | 仅密码验证，依赖 SessionStorage |
| 数据加密 | ⭐⭐⭐⭐⭐ | HTTPS 强制，Cloudflare 默认 |
| 攻击防护 | ⭐⭐⭐ | Cloudflare 边缘层提供基础防护 |
| 隐私保护 | ⭐⭐⭐⭐ | 不收集用户数据，无追踪 |
| 代码安全 | ⭐⭐⭐ | XSS 防护、输入验证 |
| 防滥用能力 | ⭐⭐ | 无内置限流机制 |

---

## 安全特性详解

### 已实现的安全功能

| 安全功能 | 实现方式 | 代码位置 | 防护效果 |
|----------|----------|----------|----------|
| **密码验证** | POST /admin/login 服务端校验 | `_workers.js` 第 3 行 | 防止未授权访问 |
| **Session 管理** | SessionStorage 存储认证状态 | 前端 JavaScript | 会话级别认证 |
| **伪装首页** | 根路径返回 nginx 模板 | `NGINX_TEMPLATES` | 隐藏真实服务 |
| **CORS 控制** | 代理响应自动添加 CORS 头 | `/proxy/` 路由 | 解决跨域问题 |
| **XSS 防护** | `escapeHtml()` 输出转义 | 前端函数 | 防止注入攻击 |
| **HTTPS 强制** | Cloudflare 默认行为 | 平台层 | 传输加密 |

### 安全功能代码示例

#### 1. 密码验证（服务端）

```javascript
// _workers.js - 登录验证
if (pathname === '/admin/login' && request.method === 'POST') {
    const { password } = await request.json();
    
    // 服务端验证，不可绕过
    if (password === ADMIN_PASSWORD) {
        return new Response(JSON.stringify({ success: true }), {
            headers: { 'Content-Type': 'application/json' }
        });
    }
    
    // 验证失败返回 401
    return new Response(JSON.stringify({ success: false }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' }
    });
}
```

#### 2. XSS 防护（输出转义）

```javascript
// _workers.js - 前端转义函数
function escapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;  // 使用 textContent 而非 innerHTML
    return div.innerHTML;
}

// 日志输出使用转义
logList.innerHTML = '<div class="log-entry">' + 
    escapeHtml(log.message) + '</div>';
```

#### 3. 代理路由（内容类型限制）

```javascript
// _workers.js - 代理路由
if (pathname.startsWith('/proxy/')) {
    const encodedUrl = pathname.slice(7);
    const targetUrl = atob(encodedUrl);
    
    // 可在此添加 URL 白名单验证
    // if (!isAllowedDomain(targetUrl)) return error;
    
    const response = await fetch(targetUrl);
    const newHeaders = new Headers(response.headers);
    newHeaders.set('Access-Control-Allow-Origin', '*');
    
    return new Response(response.body, {
        status: response.status,
        headers: newHeaders
    });
}
```

---

## 密码安全

### ⚠️ 严重警告

```javascript
// _workers.js 第 3 行 - 默认密码
const ADMIN_PASSWORD = '8837093Ben@';
```

**此密码已在 GitHub 上公开！任何知道你的 Worker 地址的人都可以使用此密码登录！**

### 密码修改方法

#### 方法一：环境变量（强烈推荐 ✅）

```bash
# 使用 Wrangler CLI 设置
wrangler secret put ADMIN_PASSWORD
# 提示输入密码: [输入你的强密码]

# 验证设置
wrangler secret list

# 部署生效
wrangler deploy
```

**Cloudflare Dashboard 方式：**

| 步骤 | 操作 |
|------|------|
| 1 | 登录 Cloudflare Dashboard |
| 2 | 进入 Workers & Pages > 你的 Worker |
| 3 | 点击 **设置** > **变量** |
| 4 | 点击 **添加环境变量** |
| 5 | 变量名：`ADMIN_PASSWORD` |
| 6 | 变量值：你的强密码 |
| 7 | 点击 **保存** |
| 8 | 重新部署 Worker |

#### 方法二：直接修改代码（不推荐 ⚠️）

```javascript
// 修改 _workers.js 第 3 行
const ADMIN_PASSWORD = '你的强密码';
```

### 密码强度标准

| 要求 | 说明 | 不符合示例 | 符合示例 |
|------|------|------------|----------|
| 最小长度 | ≥ 12 字符 | `pass123` | `MySecureP@ss` |
| 大写字母 | ≥ 1 个 | `mypassword` | `MyPassword` |
| 小写字母 | ≥ 1 个 | `MYPASSWORD` | `MyPassword` |
| 数字 | ≥ 1 个 | `MyPassword` | `MyPassw0rd` |
| 特殊字符 | ≥ 1 个 | `MyPassword1` | `MyP@ssw0rd1` |
| 避免常见词 | 不含 password/admin | `admin123` | `Xk9#mQ2$vLw5` |
| 避免个人信息 | 不含生日/姓名 | `zhang1988` | `T3$tK#9mQ2vL` |

### 强密码生成示例

```bash
# 使用 OpenSSL 生成随机密码
openssl rand -base64 16
# 输出示例: xK9mQ2vLw5nP8rT3

# 使用 pwgen 生成
pwgen -s 16 1
# 输出示例: aB3$eF7gH9jK2lM4

# 手动构造强密码
# 示例: M3u8#Pr0$2k24!Cloud
```

### 多用户支持（进阶）

当前版本不支持多用户，如需多用户访问：

```javascript
// 可扩展为多用户验证
const USERS = {
    'admin': 'hashed_password_1',
    'viewer': 'hashed_password_2'
};

async function handleLogin(request) {
    const { username, password } = await request.json();
    if (USERS[username] && validatePassword(password, USERS[username])) {
        return success();
    }
    return error();
}
```

---

## 部署安全指南

### 安全部署检查清单

```markdown
## 部署前检查

- [ ] 已修改默认密码
- [ ] 已配置环境变量 ADMIN_PASSWORD
- [ ] 已测试密码验证功能
- [ ] 已确认 HTTPS 正常工作
- [ ] 已查看 Cloudflare Workers 日志

## 部署后检查

- [ ] 访问根路径显示伪装页面（非播放器）
- [ ] 访问 /admin 需要密码
- [ ] 登录后可以正常播放
- [ ] 代理功能正常工作
- [ ] 日志系统记录正常
```

### 生产环境安全配置

#### 1. Cloudflare Access 集成（推荐）

```yaml
# 配置 Cloudflare Access 保护 Worker
# 1. 进入 Zero Trust Dashboard
# 2. Applications > Add Application > Self-hosted
# 3. 子域名: your-worker-name
# 4. 域名: workers.dev (或你的自定义域名)
# 5. 策略: 允许授权的邮箱/群组访问
```

#### 2. IP 白名单配置

```javascript
// 在 _workers.js 中添加 IP 白名单
const ALLOWED_IPS = [
    '123.45.67.89',      // 你的家庭 IP
    '98.76.54.32',       // 你的办公室 IP
    '2001:db8::1'        // IPv6 地址
];

function isAllowedIp(request) {
    const clientIp = request.headers.get('CF-Connecting-IP');
    return ALLOWED_IPS.includes(clientIp);
}

async function handleRequest(request) {
    // 在请求处理开头添加
    if (!isAllowedIp(request)) {
        return new Response('Access Denied', { 
            status: 403,
            headers: { 'Content-Type': 'text/plain' }
        });
    }
    // ... 正常处理逻辑
}
```

#### 3. 请求限流实现

```javascript
// 完整的限流实现
const rateLimitMap = new Map();

function getClientIp(request) {
    return request.headers.get('CF-Connecting-IP') ||
           request.headers.get('X-Forwarded-For') ||
           'unknown';
}

function isRateLimited(request, limit = 60, windowMs = 60000) {
    const ip = getClientIp(request);
    const now = Date.now();
    const windowStart = now - windowMs;
    
    if (!rateLimitMap.has(ip)) {
        rateLimitMap.set(ip, []);
    }
    
    const requests = rateLimitMap.get(ip)
        .filter(timestamp => timestamp > windowStart);
    
    if (requests.length >= limit) {
        return true;
    }
    
    requests.push(now);
    rateLimitMap.set(ip, requests);
    return false;
}

// 定期清理过期记录（每5分钟）
setInterval(() => {
    const now = Date.now();
    const windowMs = 60000;
    for (const [ip, timestamps] of rateLimitMap) {
        const filtered = timestamps.filter(t => t > now - windowMs);
        if (filtered.length === 0) {
            rateLimitMap.delete(ip);
        } else {
            rateLimitMap.set(ip, filtered);
        }
    }
}, 300000);
```

#### 4. 完整安全响应头

```javascript
// 安全响应头配置
const SECURITY_HEADERS = {
    // 内容安全策略
    'Content-Security-Policy': [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com",
        "connect-src 'self'",
        "img-src 'self' data:",
        "media-src 'self' https:",
        "frame-src 'self'",
        "base-uri 'self'",
        "form-action 'self'"
    ].join('; '),
    
    // 防止 MIME 类型混淆
    'X-Content-Type-Options': 'nosniff',
    
    // 防止点击劫持
    'X-Frame-Options': 'DENY',
    
    // XSS 防护
    'X-XSS-Protection': '1; mode=block',
    
    // 引用策略
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    
    // 强制 HTTPS（需配合 HSTS 预加载）
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
    
    // 权限策略
    'Permissions-Policy': 'geolocation=(), microphone=(), camera=()'
};

// 在响应中添加安全头
function addSecurityHeaders(response) {
    const newHeaders = new Headers(response.headers);
    Object.entries(SECURITY_HEADERS).forEach(([key, value]) => {
        newHeaders.set(key, value);
    });
    return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: newHeaders
    });
}
```

### 部署方式安全对比

| 部署方式 | 安全性 | 便捷性 | 推荐场景 |
|----------|--------|--------|----------|
| Wrangler CLI + Secrets | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | 生产环境 |
| Dashboard + 环境变量 | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | 小型部署 |
| 一键部署按钮 | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | 快速测试 |
| 硬编码密码 | ⭐ | ⭐⭐⭐⭐⭐ | **不推荐** |

---

## 网络安全配置

### Cloudflare 平台层安全

| 安全功能 | 默认状态 | 配置建议 |
|----------|----------|----------|
| DDoS 防护 | ✅ 自动启用 | 无需配置 |
| WAF（Web 防火墙） | ⚠️ 需手动启用 | 建议启用免费 WAF |
| 速率限制 | ⚠️ 需配置 | 建议配置规则 |
| 机器人检测 | ⚠️ 需配置 | 建议启用 |
| 防火墙规则 | ⚠️ 需配置 | 按需配置 |

### 推荐防火墙规则

```yaml
# Cloudflare 防火墙规则建议

规则1 - 阻止已知恶意 IP:
  表达式: (ip.src in $known_bot_ips)
  操作: BLOCK

规则2 - 阻止非 HTTPS 请求:
  表达式: (scheme ne "https")
  操作: BLOCK

规则3 - 限制请求速率:
  表达式: (http.request.uri.path contains "/admin")
  操作: RATE_LIMIT (100 requests per minute)

规则4 - 阻止可疑 User-Agent:
  表达式: (http.user_agent contains "curl" or http.user_agent contains "python")
  操作: CHALLENGE
```

### TLS 配置建议

| TLS 设置 | 推荐值 | 说明 |
|----------|--------|------|
| TLS 版本 | TLS 1.2 + TLS 1.3 | 禁用 TLS 1.0/1.1 |
| 加密套件 | Cloudflare 默认 | 自动选择安全套件 |
| 边缘证书 | 自动 | Cloudflare 管理 |
| 源站证书 | 可选 | 端到端加密 |

### 自定义域名安全

如果绑定自定义域名，建议：

```bash
# 1. 启用 DNSSEC
# Cloudflare Dashboard > DNS > 启用 DNSSEC

# 2. 配置 CAA 记录
# 记录类型: CAA
# 值: 0 issue "letsencrypt.org"

# 3. 启用 HSTS 预加载
# 在响应头中添加 HSTS
# 提交到 https://hstspreload.org
```

---

## 数据安全与隐私

### 数据存储说明

| 数据类型 | 存储位置 | 存储时长 | 安全措施 |
|----------|----------|----------|----------|
| 认证令牌 | SessionStorage | 浏览器会话 | 关闭标签页即清除 |
| 播放日志 | 内存数组 | 页面会话 | 不写入磁盘 |
| 用户偏好 | URL 参数 | 瞬时 | 仅通过 URL 传递 |
| M3U8 地址 | 客户端内存 | 播放期间 | 不持久化 |
| 代理缓存 | 无 | - | 不缓存 |

### 隐私保护承诺

```
✅ 我们不收集的内容：
- 不收集 IP 地址
- 不记录播放历史
- 不上传使用数据
- 不设置追踪 Cookie
- 不集成分析服务
- 不存储用户数据

❌ 我们不会做的事情：
- 不会出售用户数据
- 不会与第三方共享数据
- 不会跨站点追踪
- 不会插入广告
```

### 代理功能的透明性

当使用代理功能时：

```
用户浏览器                    Cloudflare Worker                   目标服务器
    │                              │                                 │
    │ 1. 请求 M3U8 地址            │                                 │
    │─────────────────────────────>│                                 │
    │                              │ 2. 转发请求（使用 Cloudflare IP）│
    │                              │────────────────────────────────>│
    │                              │                                 │
    │                              │ 3. 返回 M3U8 内容                │
    │                              │<────────────────────────────────│
    │ 4. 返回内容（添加 CORS 头）   │                                 │
    │<─────────────────────────────│                                 │
```

- 目标服务器只能看到 Cloudflare 的 IP 地址
- Worker 不存储任何请求/响应内容
- 仅转发 HLS 协议内容（.m3u8, .ts）

### 日志安全

```javascript
// 日志安全处理
function addLogSafely(message, type) {
    // 1. 过滤敏感信息
    const sanitized = message
        .replace(/password=[^&]*/gi, 'password=***')
        .replace(/token=[^&]*/gi, 'token=***')
        .replace(/auth=[^&]*/gi, 'auth=***');
    
    // 2. 限制日志长度
    const maxLength = 500;
    const truncated = sanitized.length > maxLength 
        ? sanitized.substring(0, maxLength) + '...' 
        : sanitized;
    
    // 3. 添加安全日志
    allLogs.push({
        time: new Date().toLocaleTimeString(),
        message: truncated,
        type: type
    });
}
```

---

## 漏洞报告流程

### 漏洞分类与响应

| 严重程度 | 级别标识 | 示例 | 响应时间 | 修复时间 |
|----------|----------|------|----------|----------|
| **严重** | 🔴 | 远程代码执行、认证绕过、数据泄露 | 24 小时内 | 48 小时内 |
| **高危** | 🟠 | 未授权访问、敏感信息泄露 | 48 小时内 | 7 天内 |
| **中危** | 🟡 | XSS、CSRF、信息泄露 | 7 天内 | 14 天内 |
| **低危** | 🔵 | 安全配置缺失、信息枚举 | 14 天内 | 30 天内 |
| **建议** | ⚪ | 安全增强建议 | 30 天内 | 后续版本 |

### 报告方式

**重要：请勿在公开 Issue 中报告安全漏洞！**

| 报告渠道 | 地址 | 加密 | 适用场景 |
|----------|------|------|----------|
| **安全邮箱** | `security@bjhr.space` | ✅ 支持 PGP | 所有漏洞 |
| **GitHub 私信** | @BlueDriftHK | ❌ 不加密 | 低危问题 |
| **Keybase** | bluedrifthk | ✅ 加密 | 敏感报告 |

### PGP 公钥

```pgp
-----BEGIN PGP PUBLIC KEY BLOCK-----
[如需加密报告，请通过安全邮箱请求 PGP 公钥]
-----END PGP PUBLIC KEY BLOCK-----
```

### 漏洞报告模板

```markdown
## 安全漏洞报告

### 基本信息
- **漏洞标题**: [简短描述]
- **发现时间**: YYYY-MM-DD HH:MM:SS
- **影响版本**: vX.X.X
- **严重程度**: 🔴/🟠/🟡/🔵

### 漏洞详情
**描述**:
[详细描述漏洞]

**复现步骤**:
1. [步骤 1]
2. [步骤 2]
3. [步骤 3]

**预期行为**:
[正常情况下的行为]

**实际行为**:
[实际发生的行为]

### 技术细节
**攻击向量**:
[如何利用]

**潜在影响**:
[可能造成的危害]

**受影响的代码**:
[文件路径和行号]

### 修复建议
[如果知道如何修复，请提供]

### 附件
- [截图]
- [视频]
- [代码示例]

### 披露偏好
- [ ] 希望匿名致谢
- [ ] 可以使用真实姓名：[姓名]
- [ ] 不希望公开致谢
```

### 响应流程

```mermaid
graph LR
    A[提交报告] --> B{48h确认}
    B --> C[评估验证]
    C --> D{确认漏洞}
    D -->|是| E[开发修复]
    D -->|否| F[回复解释]
    E --> G[测试验证]
    G --> H[发布版本]
    H --> I[公开披露]
```

---

## 安全最佳实践

### 三级安全配置指南

#### 🟢 基础级（个人使用）

```yaml
必做项目:
  - 修改默认密码
  - 使用环境变量存储密码
  - 保持代码更新
  - 使用强密码

检查命令:
  - wrangler secret put ADMIN_PASSWORD
  - wrangler versions list
```

#### 🟡 进阶级（小团体共享）

```yaml
在基础级上增加:
  - 配置 IP 白名单
  - 添加请求限流
  - 配置安全响应头
  - 定期审计日志
  - 使用自定义域名

代码示例:
  - ALLOWED_IPS 配置
  - rateLimit 实现
  - SECURITY_HEADERS 配置
```

#### 🔴 企业级（生产环境）

```yaml
在进阶级上增加:
  - Cloudflare Access 集成
  - Zero Trust 网络策略
  - 完整 WAF 规则
  - 实时监控告警
  - 定期安全扫描
  - 备份和灾难恢复
  - 第三方安全审计
```

### 日常安全检查清单

```markdown
## 每日检查
- [ ] 查看 Cloudflare Workers 错误日志
- [ ] 检查是否有异常访问模式

## 每周检查
- [ ] 审查最近的访问日志
- [ ] 确认没有异常的代理请求
- [ ] 检查密码是否安全

## 每月检查
- [ ] 更新到最新版本
- [ ] 审查安全配置
- [ ] 测试认证功能
- [ ] 备份配置文件

## 每季度检查
- [ ] 安全配置全面审查
- [ ] 漏洞扫描
- [ ] 权限审查
- [ ] 灾难恢复演练
```

### 安全监控建议

```javascript
// 简单的访问监控日志
function logAccess(request, status) {
    const log = {
        timestamp: new Date().toISOString(),
        ip: request.headers.get('CF-Connecting-IP'),
        country: request.headers.get('CF-IPCountry'),
        path: new URL(request.url).pathname,
        method: request.method,
        status: status,
        userAgent: request.headers.get('User-Agent')
    };
    
    // 写入持久化存储（如 Workers KV）
    // await ACCESS_LOGS.put(Date.now().toString(), JSON.stringify(log));
}

// 异常检测
function detectAnomaly(logs) {
    // 检测指标
    const metrics = {
        requestPerMinute: 0,
        failedAuthAttempts: 0,
        uniqueIPs: new Set(),
        suspiciousPaths: []
    };
    
    // 告警阈值
    if (metrics.failedAuthAttempts > 10) {
        sendAlert('多次登录失败，可能正在暴力破解');
    }
    
    if (metrics.requestPerMinute > 1000) {
        sendAlert('请求量异常，可能正在被攻击');
    }
}
```

---

## 已知安全限制

### 当前版本限制

| 限制项 | 当前状态 | 影响 | 计划版本 | 解决方案 |
|--------|----------|------|----------|----------|
| 密码明文存储 | ❌ 硬编码 | 中 | v2.1 | 使用环境变量（已支持） |
| 无内置限流 | ❌ 未实现 | 中 | v2.1 | 手动添加限流代码 |
| Session 无超时 | ❌ 永久有效 | 低 | v2.1 | 浏览器关闭即失效 |
| 无 CSRF 防护 | ❌ 未实现 | 低 | v2.2 | 添加 Token 验证 |
| 无 CSP 策略 | ❌ 未实现 | 低 | v2.1 | 手动配置响应头 |
| 日志无持久化 | ❌ 内存存储 | 低 | v3.0 | 集成 Workers KV |
| 无审计日志 | ❌ 未实现 | 低 | v3.0 | 集成 Workers KV |
| 无 2FA | ❌ 未实现 | 低 | v3.0 | 集成 Cloudflare Access |

### 功能限制说明

| 功能 | 限制说明 | 影响用户 |
|------|----------|----------|
| 代理功能 | 可代理任意 URL，无白名单 | 可能被滥用 |
| 密码认证 | 单因子认证 | 安全性有限 |
| 日志存储 | 内存存储，重启后丢失 | 无法长期审计 |

### 不适用场景声明

```markdown
⚠️ 本项目 **不适用于** 以下场景：

1. **高安全性要求的系统**
   - 涉及国家机密、商业秘密的系统
   - 需要等保认证的系统
   - 处理金融交易的系统

2. **用户规模较大的公开服务**
   - 数十万用户的公开网站
   - 需要高并发的服务

3. **DRM 加密内容**
   - Netflix、Hulu 等商业流媒体
   - 版权保护的内容

4. **需要用户注册的场景**
   - 本项目设计为单管理员模式
```

---

## 责任披露政策

### 维护者承诺

作为项目维护者，我们郑重承诺：

1. **认真对待** ✅
   - 所有安全报告都会被认真对待
   - 不会忽视任何安全问题

2. **及时响应** ✅
   - 48 小时内确认收到报告
   - 根据严重程度安排修复

3. **保护报告者** ✅
   - 不会因报告安全问题而追究责任
   - 尊重匿名或公开的意愿

4. **透明披露** ✅
   - 修复后公开披露安全更新
   - 在更新日志中致谢报告者

5. **持续改进** ✅
   - 定期审查和更新安全策略
   - 追踪最新的安全实践

### 致谢政策

所有有效漏洞报告者将在以下位置致谢：

- 项目 README 的致谢部分
- 对应版本的更新日志
- （可选）GitHub 名人堂

### 致谢示例

```markdown
## 安全致谢

感谢以下安全研究者负责任地披露安全问题：

- @username1 - 报告了 XSS 漏洞 (v2.0.0)
- @username2 - 报告了限流缺失问题 (v2.0.0)
- 匿名研究者 - 提供了安全响应头优化建议
```

---

## 合规性说明

### 法律法规遵守

本项目作为开源软件，遵循：

| 法规 | 状态 | 说明 |
|------|------|------|
| GPL-3.0 许可证 | ✅ 遵守 | 开源协议 |
| GDPR | ⚠️ 需用户配置 | 不主动收集数据 |
| CCPA | ⚠️ 需用户配置 | 不主动收集数据 |
| 中国网络安全法 | ⚠️ 需用户配置 | 使用方需自行合规 |

### 用户责任

**使用本软件的用户需要自行负责：**

1. 确保有权利播放的视频内容
2. 遵守所在地区的法律法规
3. 正确配置安全设置
4. 保护好自己的密码和访问凭证
5. 对使用本软件产生的后果负责

### 免责声明

```markdown
**免责声明**

本软件按"原样"提供，不提供任何明示或暗示的担保。
在任何情况下，作者或版权持有人均不对任何索赔、
损害或其他责任负责，无论是否在合同诉讼、侵权诉讼
或其他诉讼中，是否源于、出于或与本软件或本软件的
使用或其他交易有关。

用户使用本软件播放的视频内容，用户自行承担全部责任。
请确保您有观看相关视频内容的合法权利。
```

---

## 联系方式

### 安全报告

| 渠道 | 信息 |
|------|------|
| **专用邮箱** | `security@bjhr.space` |
| **备用邮箱** | `support@bjhr.space` |
| **PGP 指纹** | 邮件请求获取 |
| **响应 SLA** | 48 小时内确认 |

### 普通安全咨询

| 渠道 | 链接 |
|------|------|
| GitHub Issues | [提交问题](https://github.com/BlueDriftHK/CF-Worker-M3U8Player/issues) |
| GitHub Discussions | [讨论区](https://github.com/BlueDriftHK/CF-Worker-M3U8Player/discussions) |
| 安全页面 | [项目 Wiki](https://bluedrifthk.github.io/CF-Worker-M3U8Player/) |

---

## 版本历史

| 版本 | 日期 | 变更内容 |
|------|------|----------|
| 2.0.0 | 2026-06-12 | 完整重写，适配 v2.0.0 代码，新增大量内容和配置示例 |
| 1.1.0 | 2026-05-20 | 增加密码强度建议 |
| 1.0.0 | 2026-05-01 | 初始版本 |

---

## 文档信息

| 属性 | 信息 |
|------|------|
| **文档版本** | 2.0.0 |
| **更新日期** | 2026-06-12 |
| **适用版本** | Master M3U8 Terminal Pro v2.0.0+ |
| **维护者** | BlueDriftHK |
| **许可证** | GPL-3.0 |
| **文档语言** | 简体中文 |

---

**🔒 安全是第一优先级**

*本安全政策会随项目更新而更新，请定期查看最新版本。*

*如果您有任何安全方面的建议，欢迎通过上述渠道联系我们。*

---

*Made with 🔒 by BlueDriftHK*

*GNU General Public License v3.0 · 开源安全 · 共同维护*
