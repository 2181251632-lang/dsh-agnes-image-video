# PR 文案（复制即用）

先把 `index.json` 里的 `YOUR_GITHUB` 换成真实仓库地址、`publishTimestamp` 换成 npm 实际发布时间，再用下面文案。

---

## PR 1（主路径）：dsh-plugin-catalog

**分支名**：`add-dsh-agnes-image-video`

**标题**：
```
Add dsh-agnes-image-video 1.0.0 (Agnes Image & Video 2.5 Flash + settings UI)
```

**正文**：
```markdown
## 插件
- 包名：`dsh-agnes-image-video`（npm）
- 仓库：<https://github.com/2181251632-lang/dsh-agnes-image-video>
- 版本：1.0.0
- 类别：`vision`（视觉与多模态）

## 它做什么
Agnes Image 2.5 Flash 与 Agnes Video 2.5 Flash 两个工具 + 一个图形设置页，
共用同一把 Agnes API Key（环境变量 `AGNES_API_KEY` 或凭据库 `AGENS_API_KEY`）。

- 图像：文生图 / 图生图 / 多图合成，1K–4K 档位 × 8 种画幅，结果落盘 `agnes-images/`。
- 视频：文生视频 / 首尾帧 / 图片音频参考，固定 720P，4–12 秒，结果落盘 `agnes-videos/`。
- 设置页（宿主 `settings.section`）：在线填 key、测试连通性、调整生成参数默认值，
  无需重启插件；本机 HTTP 数据面 `/plugins/dsh-agnes-image-video/`，明文 key 不出宿主进程。

## 条目 JSON（format 1）
已用宿主校验器 `@deepseek-ai/dsh-plugin-market-index`（parseMarketIndex）验证通过：

```json
{
  "description": {
    "zh": "Agnes Image 2.5 Flash 与 Agnes Video 2.5 Flash：两个工具 + 图形设置页，共用同一个 API Key。图像支持文生图 / 图生图 / 多图合成，1K–4K 档位 × 8 种画幅；视频支持文生视频 / 首尾帧控制 / 图片音频参考，固定 720P、4–12 秒。设置页可在线填 key、测试连通性、调整生成参数默认值。",
    "en": "Agnes Image 2.5 Flash + Agnes Video 2.5 Flash: two tools + a settings page, sharing one API key. Images support text-to-image / image-to-image / multi-image compose with 1K–4K tiers and 8 aspect ratios; videos support text-to-video / keyframe / reference modes, always 720P, 4–12 seconds. The settings page edits the key, tests connectivity, and tunes generation defaults live."
  },
  "homepage": "https://github.com/2181251632-lang/dsh-agnes-image-video",
  "title": {
    "zh": "Agnes 图像与视频生成工具",
    "en": "Agnes Image & Video"
  },
  "name": "dsh-agnes-image-video",
  "metadata": {
    "category": "vision",
    "keywords": [
      "image-generation",
      "video-generation",
      "agnes",
      "settings-ui"
    ]
  },
  "icon": "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzNiIgaGVpZ2h0PSIzNiIgdmlld0JveD0iMCAwIDM2IDM2IiBmaWxsPSJub25lIj4KICA8ZGVmcz4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0iYWduZXMtZnJhbWUiIHgxPSI4IiB5MT0iNyIgeDI9IjI4IiB5Mj0iMjkiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KICAgICAgPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjNEM4REZGIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0IyNENGRiIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICA8L2RlZnM+CiAgPHJlY3QgeD0iNy41IiB5PSI4LjUiIHdpZHRoPSIyMSIgaGVpZ2h0PSIxNiIgcng9IjMuMiIgc3Ryb2tlPSJ1cmwoI2FnbmVzLWZyYW1lKSIgc3Ryb2tlLXdpZHRoPSIyLjIiLz4KICA8cGF0aCBkPSJNMTEgMjEuNSBMMTUuMiAxNi42IEwxOC4zIDIwIEwyMC45IDE3LjIgTDI1IDIxLjUiIHN0cm9rZT0idXJsKCNhZ25lcy1mcmFtZSkiIHN0cm9rZS13aWR0aD0iMi4yIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KICA8Y2lyY2xlIGN4PSIyMi42IiBjeT0iMTIuOSIgcj0iMS42IiBmaWxsPSJ1cmwoI2FnbmVzLWZyYW1lKSIvPgogIDxwYXRoIGQ9Ik0xOCAyNy42IFYyOS40IE0xNC40IDI3LjYgTDE0LjQgMjguNiBNMjEuNiAyNy42IEwyMS42IDI4LjYiIHN0cm9rZT0idXJsKCNhZ25lcy1mcmFtZSkiIHN0cm9rZS13aWR0aD0iMi4yIiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPC9zdmc+Cg==",
  "repository": {
    "url": "https://github.com/2181251632-lang/dsh-agnes-image-video"
  },
  "versions": [
    {
      "publishTimestamp": 1795586947,
      "version": "1.0.0",
      "source": {
        "type": "npm"
      },
      "engines": {
        "dsh": ">=0.2.2-rc.5"
      }
    }
  ]
}
```

- `engines.dsh`: `>=0.2.2-rc.5`
- `source`: npm，默认 registry

## 兼容性
- DSH ≥ 0.2.2-rc.5（本机宿主即 0.2.2-rc.5，工具注册、webServer 路由、settings.section 均实测）。
- Node `^22.19.0 || >=24.0.0`。
```

---

## PR 2（可选）：awesome-dsh-plugin 站点

**标题**：
```
Add project: dsh-agnes-image-video
```

**正文**：
```markdown
- 名称：dsh-agnes-image-video
- 一句话：Agnes 图像/视频 2.5 Flash 双工具 + 图形设置页，共用一把 API Key。
- npm：`dsh-agnes-image-video`
- 仓库：<https://github.com/2181251632-lang/dsh-agnes-image-video>
- 截图：docs/preview.svg（设置页三卡片：API Key / 图像默认参数 / 视频默认参数）
- 安装：市场一键 `dsh-agnes-image-video@1.0.0`（npm）
```

---

## 备注
- 收录 ≠ 背书（dshmarket README 原话）；上架后 dshmarket 与站点通常一天内自动收录。
- 若两个仓库都不接受外部 PR，退路：自建 format 1 索引（`publish/index.json` 本身就是完整可独立部署的索引），
  把 URL 加进 profile 的 `plugin-market` 配置 `indexes`，或用 `DSHM_REGISTRY_URL` 指过去 —— 本机即可在
  `plugin_market` 工具与 Discover 页搜到并安装。

