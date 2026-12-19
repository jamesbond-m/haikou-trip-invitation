# 海口·椰风与星光｜四天三晚行程邀请函

这是为手机竖屏阅读设计的海口行程 H5，使用 Vite 构建并通过 GitHub Actions 部署到 GitHub Pages。

- 在线页面：<https://jamesbond-m.github.io/haikou-trip-invitation/>
- 源码：`index.html`、`src.css`、`src.js`
- 网页加载图片：`public/optimized-images/`（择用更小的 WebP；转码后反而更大的轻量 JPEG 保持原格式）
- 原始图片备份：`source-originals/`（原始文件字节未改动；目录不进入 Pages 构建）
- 资料与素材来源及授权状态：[`sources.md`](./sources.md)

## 本地构建

```bash
npm ci
npm run build
```

向 `main` 分支推送后，`.github/workflows/pages.yml` 会自动构建并发布。仓库使用项目 Pages 子路径 `/haikou-trip-invitation/`。

## 素材说明

来源可追溯不等于获准转载。`sources.md` 标记了尚未逐项确认授权的网络图片；仓库与网站均为公开状态，使用和转载前请核对相应权利或取得许可。
