# arch-insight website

Astro 多语言营销站（中文 / English / 日本語）。

## 本地开发

```bash
npm install
npm run dev
```

## 质量校验

```bash
npm run check
npm run build
npm run preview
```

## 路由结构

- `/zh/`（默认语言）
- `/en/`
- `/ja/`

根路径 `/` 提供静态入口并跳转到 `/zh/`。

## 部署说明

项目构建输出到 `dist/`，可部署到：

- GitHub Pages
- Vercel
- Netlify
- Cloudflare Pages

构建命令：`npm run build`  
输出目录：`dist`

v1 不需要环境变量。
