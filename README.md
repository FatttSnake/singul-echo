# Singul Echo

个人博客 **Singul Echo** —— 基于 [Astro](https://astro.build) 与
[astro-pure](https://github.com/cworld1/astro-theme-pure) 主题构建。

- 站点地址：<https://blog.fatweb.top>
- 作者：[FatttSnake](https://github.com/FatttSnake)

## 特性

- **内容体系**：文章（Blog）、分层笔记（Notes）、项目、友链、归档、标签
- **搜索**：Pagefind 全文搜索
- **评论**：Waline（含 Turnstile 人机验证）
- **Markdown 增强**：GFM、KaTeX 数学公式、目录锚点自动链接
- **代码块**：Shiki 双主题（github-light / github-dark），支持标题、语言标识、复制按钮、折叠、diff 与高亮标记
- **媒体**：图片 `medium-zoom` 放大、响应式图片
- **订阅**：RSS / Atom 订阅源
- **多部署目标**：通过 `SITE_TARGET=cn` 为国内站点附加 ICP 备案信息
- **工程化**：TypeScript、ESLint + Prettier（4 空格、双引号、UnoCSS 类名排序）、`unplugin-auto-import`、`unplugin-icons`

## 环境要求

- Node.js >= 22.23.4

## 快速开始

```bash
npm install
npm run dev
```

开发服务器默认运行在 <http://localhost:4321>。

## 常用命令

| 命令                    | 说明                                                          |
| :---------------------- | :------------------------------------------------------------ |
| `npm run dev`           | 启动本地开发服务器                                            |
| `npm run dev-host`      | 启动开发服务器并监听所有网卡                                  |
| `npm run dev:cn`        | 以国内站点配置启动开发服务器（页脚显示 ICP 备案信息）        |
| `npm run build`         | 构建生产站点到 `./dist/`                                      |
| `npm run build:cn`      | 以国内站点配置构建（附加 ICP 备案信息）                       |
| `npm run build-test`    | 以开发模式构建，便于调试                                      |
| `npm run preview`       | 本地预览构建结果                                              |
| `npm run astro check`   | 使用 `@astrojs/check` 进行类型检查                            |
| `npm run lint`          | 使用 ESLint 检查 `src/`                                       |
| `npm run format`        | 使用 Prettier 格式化 `src/`                                   |
| `npm run clean`         | 清理构建产物及自动生成的类型/配置文件                         |

## 目录结构

```text
.
├── public/                     # 静态资源（favicon、社交卡片、友链数据等）
├── src/
│   ├── assets/                 # 图片、SVG 图标、样式（styles/app.css、global.css）
│   ├── components/             # 页面组件（about、home、links、notes、projects、waline 等）
│   ├── content/
│   │   ├── blog/               # 博客文章（Markdown / MDX）
│   │   └── notes/              # 笔记，按目录分类
│   ├── layouts/                # 页面布局
│   ├── pages/                  # 路由页面
│   ├── plugins/                # 自定义 rehype / Shiki 转换插件
│   ├── types/                  # 类型声明
│   ├── utils/                  # 工具函数（如笔记目录树）
│   ├── content.config.ts       # 内容集合与 Frontmatter Schema
│   └── site.config.ts          # 站点配置（标题、菜单、页脚、集成项等）
├── astro.config.ts             # Astro 配置（集成、Markdown、字体、实验特性等）
├── uno.config.ts               # UnoCSS 配置
├── eslint.config.mjs           # ESLint 配置
└── .prettierrc.json            # Prettier 配置
```

## 内容管理

### 新增文章

在 `src/content/blog/` 下新建 `.md` 或 `.mdx` 文件，Frontmatter 必填项：

```yaml
---
title: 文章标题 # 最长 60 字符
description: 文章摘要 # 最长 160 字符
publishDate: 2026-01-01
tags: [astro, blog]
---
```

可选字段：`updatedDate`、`heroImage`（对象：`src` / `alt` / `inferSize` / `width` / `height` / `color`）、`language`、`draft`、`pin`、`comment`。

### 新增笔记

在 `src/content/notes/` 下按分类目录组织 `.md` / `.mdx` 文件。Frontmatter 需包含 `title`，可选：`description`、`publishDate`、`updatedDate`、`tags`、`draft`、`order`（排序，默认 `999`）、`comment`。

## 站点配置

- **`src/site.config.ts`**：站点标题、作者、描述、语言、页眉菜单、页脚备案与社交链接、文章分页与分享按钮；集成项包括友链（`integ.links`）、Pagefind 搜索、随机一言、排版、图片放大，以及 Waline 评论（服务端地址、表情、Turnstile Key）。
- **`astro.config.ts`**：站点 URL、集成（astro-pure、React、AutoImport、Icons）、字体（Satoshi）、Markdown 插件与 Shiki 转换器、实验特性。
- **`uno.config.ts`**：UnoCSS 预设、主题色与排版。
- **`src/assets/styles/app.css`**：主题颜色与 CSS 变量。

评论系统已启用，指向自建 Waline 服务 `https://waline.fatweb.top/`；如需更换，修改 `integ.waline.server` 即可。

## 工具链说明

- 主题为 `astro-pure@1.4.9`，对应 **Astro 6.4.8**；React / MDX / sitemap 集成固定为 Astro 6 兼容版本（`@astrojs/react@5`、`@astrojs/mdx@5.0.4`、`@astrojs/sitemap@3.7.2`），`vite` 固定为 `7.3.8`，以确保主题、React 插件与 UnoCSS 共用同一份 Vite。
- 在 `@/*` 之外为 astro-pure 主题添加了别名：`@/site-config` → `src/site.config.ts`、`@/public/*` → `public/*`。
- Prettier 使用 `prettier-plugin-unocss`，在格式化时按 `uno.config.ts` 的规则对 UnoCSS 类名排序。
- 部分文件为自动生成（`auto-imports.d.ts`、`.eslintrc-auto-import.json`、`.astro/`），可通过 `npm run clean` 清理后由 Astro 重新生成。

## 鸣谢

主题：[cworld1/astro-theme-pure](https://github.com/cworld1/astro-theme-pure)
