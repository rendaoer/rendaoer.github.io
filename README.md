# 手绘启蒙 · 8 周从一条线开始

给零基础、有 iPad mini 和 Apple Pencil 的你：一套可以照着走完的手绘入门课。

- **24 节课，8 周**，每周 3 次，每次 30–45 分钟
- 从直线、曲线、排线，到形状、光影、透视，最后完成一张「窗边一角」
- 全部示范插图为课程原创，风格统一
- 用 **SolidJS 2 + SolidBase** 构建，静态预渲染，可部署到 GitHub Pages

## 技术栈

| 层 | 方案 |
| --- | --- |
| UI | SolidJS `2.0.4` |
| 文档框架 | SolidBase `3.0.0`（默认主题 + 自定义 Layout / CSS） |
| 构建 | Vite `8.4.1` + `@solidjs/vite-plugin` `3.0.1` |
| 路由 | `@solidjs/router` `2.0.1`（pnpm override 统一版本） |
| 部署 | GitHub Actions → GitHub Pages |

## 目录

```
src/
  routes/                 页面（MDX）
    index.mdx             首页
    course/               开始之前、8 周课程、练习纸、毕业作品、问答
  components/             Figure / Lesson / SheetCard / Timer / ProgressPill / Home
  custom-theme/           自定义 Layout + 纸张主题 CSS
  App.tsx                 根组件：Router + SolidBaseRoot
  router.ts               createRouter + 文件路由
  Document.tsx            HTML 外壳
public/
  figs/                   示范插图（SVG）
  sheets/                 练习纸（PDF / PNG）
.github/workflows/pages.yml  GitHub Pages 部署
AGENTS.md                 Solid 2.0 开发约定（来自官方模板）
oxlint.config.ts         oxlint 配置
vitest-setup.ts          Vitest 配置
flake.nix / flake.lock   Nix 开发环境
```

## 本地开发

需要 **Node 22+** 和 **pnpm 11**。

```bash
pnpm install
pnpm dev
```

打开终端输出的地址（默认 `http://localhost:5173/`）。

开发模式会自动挂载 **Solid Devtools**：底部中间的小把手，按 `Alt+Shift+D` 打开/关闭，可以看 Health、Activity 和响应式结构。它不会进入生产构建。

### 用 Nix

仓库自带 `flake.nix`，提供 Node 22 + pnpm 11 的开发环境（x86_64/aarch64 Linux 与 macOS）：

```bash
nix develop
pnpm install
pnpm dev
```

格式化与检查：

```bash
nix fmt
pnpm lint
pnpm exec tsc --noEmit
```

> flake 负责可复现的开发环境；站点构建仍用 `pnpm build`，部署由 GitHub Actions 完成。

生产构建：

```bash
BASE_PATH=/ pnpm build
# 产物在 dist/client
```

## 部署到 GitHub Pages

### 仓库名：必须是 `<用户名>.github.io`

例如用户名是 `rendaoer`，仓库就叫 **`rendaoer.github.io`**，站点地址是：

```
https://rendaoer.github.io/
```

**为什么不用项目仓库 `/xxx/`：** 当前 SolidBase 在子路径下不会给侧栏链接加 base，会 404。要支持 `/xxx/` 就得维护一个依赖补丁；为了不把项目搞复杂，这里选择根域名部署，不打补丁。

- 仓库必须是 **Public**（免费版 Pages）
- 一个账号只能有一个 `<用户名>.github.io` 仓库；如果你已有，直接用它

### 第一次部署

1. **建仓库**：GitHub → New repository → 名字填 `<用户名>.github.io` → Public → 不要勾 README → Create。
2. **推送项目**：

   ```bash
   cd ~/Projects/drawing-tutorial
   git remote add origin https://github.com/<你的用户名>/<你的用户名>.github.io.git
   git push -u origin main
   ```

   项目已经初始化并提交好（`main` 分支）。如果仓库里已有内容，先处理冲突再 push。

3. **开启 Pages**：仓库 **Settings → Pages** → **Build and deployment** → **Source** 选 **GitHub Actions**。
4. 回到 **Actions**，应该能看到 `Deploy course to GitHub Pages` 在工作。第一次会自动安装依赖、构建、发布，约 2–4 分钟。
5. 部署完成后访问 `https://<你的用户名>.github.io/`。

以后每次 push 到 `main`，都会自动重新构建和发布。

### 工作流做了什么

`.github/workflows/pages.yml`：

1. checkout 仓库；
2. 检查仓库名是否为 `<用户名>.github.io`，不是就报错提示，避免部署出坏链接；
3. 用 pnpm 11 + Node 22 安装依赖（`--frozen-lockfile`）；
4. `BASE_PATH=/ pnpm build`，产物在 `dist/client`；
5. 上传为 Pages artifact，调用 `actions/deploy-pages` 发布。

### 更新内容

提交并 push 到 `main`，Actions 会自动重新部署。

### 常见问题

**Actions 报 “站点需要部署在域名根目录”**
仓库名不符合要求。Settings → General → Rename 改成 `<用户名>.github.io`，再重新运行工作流。

**Actions 报 pnpm lockfile 不一致**
本地执行 `pnpm install`，提交更新后的 `pnpm-lock.yaml`。

**Pages 404**
- Settings → Pages 的 Source 是否选了 **GitHub Actions**；
- Actions 里的 `deploy` job 是否成功；
- 仓库是否 Public；
- 刚部署完等 1–2 分钟。

**页面能开但练习纸 404**
确认 `public/figs/` 和 `public/sheets/` 已提交。

**必须用 `rendaoer.github.io/xxx/` 怎么办**
需要修改 SolidBase 的 `useResolvedHref` 让它识别部署 base（或等上游修复）。本项目为了保持依赖干净，不内置这个补丁；目前只支持根域名。

**想用自定义域名**
Settings → Pages → Custom domain 填域名并配置 DNS；仍然使用 `BASE_PATH=/`。

## 改内容

- **课程文案**：直接改 `src/routes/course/week-1.mdx` … `week-8.mdx`
- **首页**：`src/routes/index.mdx` + `src/components/Home.tsx`
- **开始之前 / 练习纸 / 毕业作品 / 问答**：`src/routes/course/*.mdx`
- **插图**：替换 `public/figs/*.svg`，文件名与 MDX 里的 `name` 对应
- **练习纸**：替换 `public/sheets/*.pdf` 和 `*.png`
- **样式**：`src/custom-theme/custom.css`

字体使用系统字体（Noto Serif/Sans CJK、Songti SC、PingFang SC），不依赖网络。

## 一点说明

练习题进度存在浏览器的 localStorage 里，换浏览器、清缓存都会丢。把画存在相册里，比进度条可靠。
