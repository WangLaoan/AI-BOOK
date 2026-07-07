---
domain: socratopia.app
aliases: [Socratopia, Socratopia Library]
updated: 2026-07-03
---

# Socratopia Library 爬取经验

## 平台概况

- **架构**: Next.js SPA，CSR + SSR 混合
- **内容渲染**: 章节内容 SSR 直接嵌入 HTML（`<div class="chapter-content">`），**不需要浏览器/CDP**
- **API 后端**: `api.socratopia.app`（需要登录认证，爬章节内容不需要）
- **数学公式**: KaTeX（SSR 渲染，HTML 中有 `<annotation>` 标签）
- **登录**: 读教材不需要登录
- **章节 URL**: `https://www.socratopia.app/library/{book-slug}/chapter-{N}`
- **内容量**: 360 本书，7808 章，约 386MB

## 爬取方式（推荐）

### 方式一：批量爬取（360 本书）

使用 `crawl_http.mjs` 脚本：

```bash
cd /d/aistudy/book/others/socra

# 首次全量爬取
node crawl_http.mjs

# 断点续爬
node crawl_http.mjs --resume
```

**工作原理：**
- 读取 `all.json` 的 `available` 列表作为书单
- 每本书并发探测章节（8章一批，最多35章）
- 6 本书同时处理（CONCURRENCY=6）
- 探测到连续 2 个空批次后停止
- 每章内容直接通过 HTTP GET 获取原始 HTML
- 提取 `<div class="chapter-content">` 并转为 Markdown
- 进度保存在 `_status.json`，支持 `--resume`

**关键参数（在脚本顶部修改）：**
- `MAX_CHAPTERS = 35` — 最多探测章数
- `CONCURRENCY = 6` — 并行处理书本数
- `BATCH = 8` — 每批并发探测章节数

**输出结构：**
```
socra/{book-slug}/
├── ch{N}.md         ← 单章 Markdown
├── _full.md         ← 全书合并
├── _index.md        ← 章节索引
```

### 方式二：单章提取

使用 `extract_raw.cjs`：

```bash
node extract_raw.cjs <book-slug> [chapter-number]
# 例：node extract_raw.cjs critical-thinking-en 1
# 输出到 stdout
```

### 方式三：增量添加新书

1. 把新书的 slug 加到 `all.json` 的 `available` 数组
2. 删除 `_status.json`（或删掉已存在的书条目）
3. 运行 `node crawl_http.mjs --resume`
4. 脚本会自动跳过已爬的书，只处理新增的

```bash
# 只爬某几本新书：直接修改 _status.json，删掉那几本的条目
# 然后 node crawl_http.mjs --resume
```

## 提取技术细节

### SSR 内容提取（核心）

章节内容是 SSR 的，直接 HTTP GET 即可。核心提取步骤：

1. 查找 `class="chapter-content"` 的位置
2. 向前找到 `<div` 起始位置
3. 用 tag 深度计数找到匹配的 `</div>`
4. 提取内部 HTML 转为 Markdown

```javascript
// 核心：标记深度计数提取 div 内容
// 需要正确处理：
//   - 自闭合标签（<br/>, <img .../>）
//   - void 元素（br, hr, img, input 等）
//   - 嵌套标签
//   - 注释 <!-- -->
//   - 属性中的引号字符串
// 详见 crawl_http.mjs 的 extractChapterContent() 函数
```

### HTML → Markdown 转换

关键处理链：

1. **KaTeX**：最复杂。SSR 渲染的 KaTeX 结构：
   ```html
   <span class="katex">
     <span class="katex-mathml">
       <math><semantics><mrow><mi>f</mi></mrow>
         <annotation encoding="application/x-tex">f</annotation>
       </semantics></math>
     </span>
     <span class="katex-html" aria-hidden="true">...</span>
   </span>
   ```
   **处理方式**：用 `findMatchingClose()` 找到外层 `</span>`，然后提取 `<annotation>` 内容，用 `$tex$` 替换。不能用非贪婪正则（会匹配到内层 `</span>`）。

2. **代码块**：`<pre><code>` → 三重反引号
3. **列表**：`<ul>/<ol>` → `- ` / `1. `
4. **表格**：`<table>` → Markdown 表格
5. **实体**：HTML 实体 → Unicode（&amp; &lt; 等）

### 进度/状态管理

- `_status.json`：`{ "book-slug": { status: "done"|"empty"|"error", chapters: N } }`
- 每本书完成后立即写盘
- `--resume` 跳过 status==="done" 的书

## 爬取统计（2026-07-03）

- 总书数：360
- 总章数：7,808
- 总大小：386 MB
- 成功率：100%（360/360）
- 耗时：约 25 分钟
- 全空/404：0

## 踩过的坑

### 1. SSR 发现（最大突破）
**最初踩坑**：以为是纯 CSR，走了 CDP Proxy 路线（每章 6s）。
**真相**：章节内容是 SSR 的，直接 HTTP 请求即可（每章 ~200ms）。
**速度提升**：~30x。

### 2. KaTeX 嵌套 span
**现象**：正则替换 `<span class="katex">...</span>` 只替换到第一个 `</span>`。
**原因**：KaTeX 有两层 span 嵌套（外层 katex + 内层 katex-mathml/katex-html），非贪婪 `[\s\S]*?` 停在第一个 `</span>`。
**解决**：写 `findMatchingClose()` 用 tag 深度计数找匹配的外层 `</span>`。

### 3. HTML 深度解析
**最初尝试**：用 `lastIndexOf('<div')` + 简易深度计数。
**失败原因**：简易算法没处理 void 元素（`<br>`、`<hr>`）和自闭合标签，导致深度失衡。
**解决**：完整的 tag 深度计数算法，识别 void 元素集合和 `/>`。

### 4. 并发平衡
**现象**：全部 36 章并发请求（~300 总并发）反而比顺序慢。
**原因**：Node.js 默认 http.Agent 限制 + 服务端限流。
**解决**：批次探测（8章/批），6本书并发，总并发 ~48。

### 5. 章节边界检测
**现象**：偶现 chapter-content 提取到无关页面元素。
**原因**：有些 div 嵌套很深，深度计数边界判断不够严格。
**解决**：过滤逻辑：允许 1 个章节空缺，碰到连续 2 个空缺就停止。

### 6. 内容完整性
**现象**：极小章节（<2KB）看起来像是被截断。
**真相**：那些章节本身就很短（过渡/小节内容），内容实际完整。
**验证**：检查原始 HTML 确认。
