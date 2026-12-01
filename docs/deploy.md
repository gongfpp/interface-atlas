# 部署说明

## GitHub Pages（当前默认，已启用）

公开站点：**https://gongfpp.github.io/interface-atlas-web/**（项目站点，挂在子路径 `/interface-atlas-web/`）

源代码仓库 `gongfpp/interface-atlas` 为 **public**，保存源码与 CI，凭据只放 GitHub Secrets；对外发布继续走独立的构建仓库 `gongfpp/interface-atlas-web`：

- 源仓库 `.github/workflows/deploy-web.yml` 在手动触发并选择 `main` 时验证、构建，再把 `dist/` **增量提交**到公开仓库的 `main` 分支（clone 现有仓库 → rsync 覆盖 → commit → push，不再 force-push）。常规验证本地优先，push 本身不会触发发布。
  - 为什么：GitHub Pages 对 HTML 有约 10 分钟缓存。若每次都 force-push 覆盖整棵树，旧的文件名带 hash 的 `/_astro/*.css|js` 会被删除，而缓存里的旧 HTML 仍引用它们，导致这段时间内页面拿不到 CSS（无样式）。增量提交会保留这些旧资源，等缓存过期自然淘汰。
  - 移除旧页面 HTML 仍会被 rsync `--delete` 清掉，只有 `_astro` 下的 hash 资源会被保留。

### 发布门槛

`deploy-web.yml` 的 `verify` job 执行 unit / check / lint / build / test:smoke / search:test。`build-and-deploy` 与 `deploy-cloudflare` 都通过 `needs: verify` 依赖它：**同一提交的检查不通过就不会发布**。腾讯云只消费前者生成的成品，因此同样受门禁约束。手动触发等同于三站正式发布。

验收运行在 Playwright 官方镜像 `mcr.microsoft.com/playwright:v1.63.0-noble` 中，镜像已包含对应浏览器及系统依赖，不再现场通过 Ubuntu 软件源安装。升级锁文件中的 `@playwright/test` 时，必须同步更新镜像版本与工作流中的版本检查；版本不匹配会直接阻断验收。完整浏览器测试不变。

发布失败后先定位失败的用例和断言，做针对性复验后再触发完整发布。交付以目标公网 URL 的实际结果为准，记录源码提交、Actions 回执和线上验收，分别标明各步状态。涉及动画的用例应等待目标状态，再检查真实视口和元素尺寸。

### 预览部署（feature 分支）

`deploy-preview.yml` 手动触发并选择 feature 分支时，把该分支构建到公开仓库的子目录 `/interface-atlas-web/preview/<branch>/`：

- 构建时注入 `PUBLIC_BASE_PATH=/interface-atlas-web/preview/<branch>`、`PUBLIC_PREVIEW=true`，因此所有站内链接/资源都带预览前缀，并输出 `<meta name="robots" content="noindex, nofollow">`（预览不进 sitemap、不被索引）。
- 生产发布的 rsync 带 `--exclude=preview`，预览目录不会被正式部署删除；预览只 `--delete` 自己那层目录。
- 关闭分支后，预览目录会停留在仓库里，需要时可手动清理。
- 跨仓库推送用 SSH Deploy Key：公开仓库 Settings → Deploy keys 加一把可写 key（title `interface-atlas-deploy`）；私钥存源仓库 Secret `WEB_DEPLOY_KEY`。
- 构建命令 `npm run build:fast`（复用已提交的关键词搜索索引，无需在 CI 生成），并注入：
  - `PUBLIC_SITE_URL=https://gongfpp.github.io`
  - `PUBLIC_BASE_PATH=/interface-atlas-web`（站内链接与资源带此前缀）
  - `PUBLIC_CANONICAL_SITE_URL=https://atlas.gongfpp.icu`（镜像页面的 canonical 和 hreflang 指向正式域名）
  - `PUBLIC_LOG_API=off`（GitHub Pages 无 Functions/KV，关闭查询落库，避免 404）
- 公开仓库 Pages 设置：Source = **Deploy from a branch** → `main` / `/`（legacy），不需要 workflow；构建产物根带 `.nojekyll`（禁用 Jekyll，保留 Astro 的 `/_astro/`）。
- 手动触发：源仓库 Actions → **Deploy site to interface-atlas-web** → Run workflow。

> 若改用自定义域名：把 `PUBLIC_BASE_PATH` 改为 `/`、`PUBLIC_SITE_URL` 改为该域名即可（并在公开仓库 Pages 里配自定义域）。根部署时 `base` 为空，行为与旧版一致。

> GitHub Pages 不运行 `functions/`（Cloudflare Functions），故 `PUBLIC_LOG_API=off`。

### GitHub Pages 访客统计

三个正式站点统一使用 `src/lib/analytics-config.ts` 中的自建统计地址与公开网站 ID。旧 `PUBLIC_UMAMI_SRC` / `PUBLIC_UMAMI_ID` / `PUBLIC_EDGEONE_UMAMI_*` 不再参与构建，避免缺失变量时回退到 Cloud。预览不采集，自动 pageview 排除查询参数与 hash。完整事件和计数口径见 [访问与行为统计](./analytics.md)。

可选的 Cloudflare Web Analytics 仍由 `PUBLIC_CF_BEACON_TOKEN` 独立控制。

## 腾讯云 EdgeOne Makers

正式域名：**https://atlas.gongfpp.icu/**。项目 `interface-atlas-web`，ID `makers-w9abmxhbpnln`，绑定成品仓库 `gongfpp/interface-atlas-web` 的 `main`。

- Root directory：`_edgeone`；Output directory：`./`；框架 Other；安装与构建命令留空。
- 源仓库发布工作流分别构建 GitHub 子路径版与腾讯云根路径版，后者保存在成品仓库 `_edgeone/`，不是手工修改成品。腾讯云沿用现有 Git 自动发布。
- 根路径构建使用 `PUBLIC_SITE_URL=https://atlas.gongfpp.icu`、`PUBLIC_BASE_PATH=/`、`PUBLIC_LOG_API=off`；canonical、API 链接和 sitemap 跟随正式域名。
- `PUBLIC_GOOGLE_SITE_VERIFICATION` 由源码仓库同名 GitHub Actions Variable 提供，验证标签仅输出到 EdgeOne 正式域根首页。
- 只有正式域提供 sitemap，独立视口和风格演示等 `noindex` 路由不在其中。镜像仍可访问及被抓取，便于搜索引擎读取 canonical，并将同语言的重复页面合并到正式域。
- `_edgeone/_astro` 与 GitHub 根目录 `_astro` 分别保留旧 hash 资源，以兼容 HTML 缓存。
- 不能把成品仓库根目录直接挂到此域名，否则 HTML 会请求 `/interface-atlas-web/_astro/...` 并返回 404。

## Cloudflare Pages

正式站点：**https://interface-atlas-9po.pages.dev/**。项目名为 `interface-atlas`（项目名与平台分配的子域名不同），production branch 为 `main`，采用直接上传。

### 构建配置

- 在源仓库配置 GitHub Secret `CLOUDFLARE_API_TOKEN`（需本账号 Pages 编辑权限），以及 Variable `CLOUDFLARE_ACCOUNT_ID`。凭据值不入库。
- `deploy-cloudflare` 在完整检查通过后使用 Node 22、`npm ci`、`npm run build`，然后用固定版本 Wrangler 上传 `dist/`。
- 构建设置 `PUBLIC_BASE_PATH=/`、`PUBLIC_SITE_URL=https://interface-atlas-9po.pages.dev`、`PUBLIC_LOG_API=off`，并使用 `PUBLIC_CANONICAL_SITE_URL=https://atlas.gongfpp.icu`。
- 从 `dist/` 内执行上传，仅部署静态成品，不自动启用源码目录中的 Functions 或 KV。三站沿用同一份自建 Umami 配置和可选 Web Analytics 构建变量。

### 可选 KV 后端（当前镜像未启用）

以下为未来单独启用查询日志时的配置，需要同时部署 `functions/` 并将 `PUBLIC_LOG_API` 设为启用；仅创建 KV 不会改变当前静态发布。

1. Dashboard → Workers & Pages → KV → Create namespace：`SEARCH_LOG`
2. Pages 项目 → Settings → Functions → KV namespace bindings：
   - Variable name: `SEARCH_LOG`
   - Namespace: 上一步创建的
3. Functions 路由已内置：`functions/api/log-search.js`、`functions/api/log-prompt.js`（部署后自动生效；未绑定 KV 时静默丢弃）

### Umami 埋点（PRD §27a）

当前静态发布使用源码内的自建 Umami 配置；Cloudflare 控制台运行时变量不参与静态 HTML 编译。行为事件直接发送至 `stats.gongfpp.icu`；`/api/log-*` 为另一个只有启用 Functions 才可用的通道，当前镜像仍关闭。事件和隐私边界见 [访问与行为统计](./analytics.md)。

### 访客统计（Cloudflare Web Analytics）

不需要第三方账号，随 CF Pages 一起用：

1. Cloudflare Dashboard → Analytics & Logs → Web Analytics → Add a site（选择 Pages 项目域名）。
2. 复制得到的 **Beacon token**。
3. 源仓库 GitHub Actions → Variables 增加：
   - `PUBLIC_CF_BEACON_TOKEN`: 上一步的 token
4. 重新部署后，BaseLayout 注入无 cookie 的 `beacon.min.js`；访客数/浏览量在 CF Web Analytics 面板查看。

> 该统计不使用 cookie、不采集个人信息，符合 PRD 隐私约定。

## 留言板（giscus / GitHub Discussions）

`/board`（中英共用同一讨论串）通过 [giscus](https://giscus.app) 把评论挂在**公开仓库 `gongfpp/interface-atlas-web`** 的 GitHub Discussions 上：纯静态可用、免费、留言公开可见，评论需 GitHub 登录，数据在 GitHub，审核也在 GitHub。讨论串继续由构建仓承载，管理与登录入口保持一致。

一次性配置（仓库 Owner）：

1. 公开仓库 **Settings → General → Features → Discussions** 勾选启用（本仓库已启用）。
2. 安装 giscus GitHub App：打开 <https://github.com/apps/giscus> → **Install** → 选择 `gongfpp/interface-atlas-web`。**未安装时评论区会报错/空白，这一步必须做。**
3. 在 <https://giscus.app> 填入仓库名，选择 Discussions 分类（当前用 `General`）与 `specific` 映射，把生成的 `data-repo-id` / `data-category-id` 填进 `src/components/GiscusComments.astro` 的 `GISCUS` 常量。
4. 删除/锁定/转移留言在 GitHub Discussions 页面操作；被 giscus 拉起的每个线程标题即 `data-term`（当前 `interface-atlas-board`）。

> 主题跟随站点深色/浅色切换（组件内 MutationObserver 监听 `<html class>`）。giscus 不写入站点域名的 cookie；登录态与主题偏好由 giscus.app 的 iframe 管理。

## 站点域名与子路径

- `PUBLIC_SITE_URL`（如 `https://your-domain.com`）决定 canonical / sitemap / hreflang；不设置时回落到 `https://interface-atlas.dev`。
- `PUBLIC_BASE_PATH`（如 `/interface-atlas-web`）决定部署子路径；根部署留空。所有站内链接、资源、robots、sitemap、`/api/*.json`、`llms.txt` 都会自动带上该前缀。

### 手动补发（Cloudflare Pages）

仅对已通过门禁的提交构建，使用本节站点变量；Token 通过环境变量注入，不写入命令参数。正式发布优先运行同一工作流。

```bash
cd dist
npx --yes wrangler@4.152.0 pages deploy . --project-name interface-atlas --branch main
```
