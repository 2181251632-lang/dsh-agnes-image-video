# 收录到插件市场 — 交付清单

包已改造成**可发布状态**，本机安装已统一为新名并验证可用。真正「进市场」只差三步需要账号的动作：**GitHub 建仓 + npm publish + 提 PR**。

## 目录
`D:\项目文件\dsh-agnes-image-video\publish\`

| 文件 | 用途 |
| --- | --- |
| `index.json` | format 1 市场索引（单条目），**已用宿主校验器 `@deepseek-ai/dsh-plugin-market-index` 实测通过**：`VALID: plugins = 1, name = dsh-agnes-image-video, version = 1.0.0`，`install target: {"spec":"dsh-agnes-image-video@1.0.0"}` |
| `validate.cjs` | 校验器调用脚本（复用宿主已装的包，直接 `node publish/validate.cjs publish/index.json`） |
| `PR-文案.md` | 两份 PR 的标题 + 正文（直接复制提交） |

## 待你替换的占位
1. `index.json` 里 `publishTimestamp` 目前是 `0`（占位）；npm publish 后换成 `npm view dsh-agnes-image-video time.1.0.0` 的 Unix 秒，再跑一次 `node publish/validate.cjs publish/index.json` 确认。
2. `homepage` / `repository.url` 已是真实仓库 `https://github.com/2181251632-lang/dsh-agnes-image-video`（无需替换）。

## 三步动作（有账号才能做）
1. ~~**建仓**~~ ✅ 已完成：`https://github.com/2181251632-lang/dsh-agnes-image-video`（公开，24 文件，main HEAD `cb2beff`）。
2. **发 npm**：`npm login` 后在 `D:\项目文件\dsh-agnes-image-video` 里 `npm publish`（包名 `dsh-agnes-image-video` 已实测空闲；`private` 已去掉，`engines.dsh >=0.2.2-rc.5` 已声明）。
3. **提 PR**：
   - **索引 PR（主路径）** → `dsh-plugin-catalog` 仓库：把 `index.json` 的条目合并进它的 `plugins` 数组（格式 1 校验器与 dshmarket 内置的是同一套规则），`category` 用 `vision`。dshmarket README 写明：上架方式就是往精选列表提条目，站点和市场通常一天内收录。
   - **站点 PR（可选，卡片更完整）** → `awesome-dsh-plugin` 仓库：加项目页（README 截图等），让安装弹窗里的卡片直接显示策展内容。

两份 PR 的标题和正文在 `PR-文案.md`（仓库地址已填真实值）。

## 不等上架，本机现在就能「市场安装」
把 `publish/index.json` 放到任何可访问的 HTTPS 地址（或临时 `python -m http.server` + 本机），然后：
- 改 `C:\Users\21812\.dsh\profiles\desktop\cordis.patch.yml` 里 `plugin-market` 的 `config.indexes`，加一行该 URL；或
- 启动 dsh 时设 `DSHM_REGISTRY_URL=<该URL> dsh web`。

`plugin_market list_plugins` 就能搜到 `dsh-agnes-image-video`，一键安装 spec = `dsh-agnes-image-video@1.0.0`（npm 源；git 源形态 `git+https://github.com/YOUR_GITHUB/dsh-agnes-image-video.git#<commit>` 校验器也支持）。

## 本机现状（已收尾，功能验证）
- 目录/包名统一为 `dsh-agnes-image-video`（npm 名空闲实测；旧名 `dsh-agnes-media` 被他人占用 v1.1.1）。
- profile：`packages.json` bundles + dependencies、`pnpm-lock.yaml`、软链 `node_modules\dsh-agnes-image-video → D:\项目文件\dsh-agnes-image-video` 全部同步；`@local\dsh-agnes-media` 已删。
- 插件入口仍是 `include:agnes-media`（Loader 自动把新包名解析进旧 row，已 `enabled: true` applied）。
- 路由前缀 `/plugins/dsh-agnes-image-video/`：`GET /state` 200（key 已配置、settings image 4K/21:9、video 12s/21:9）、`POST /verify` → `key 可用`；旧前缀 404。
- `node scripts/smoke.mjs` 37/37 通过；`npm pack --dry-run` 20 文件、unpacked 117.2 kB。
- 备份：`C:\Users\21812\.dsh\profiles\desktop\package.json.bak-rename2`、`pnpm-lock.yaml.bak-rename2`。
