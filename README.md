# Agnes 图像与视频（DSH 插件）

在 DeepSeek Harness 里直接调用 Agnes 的两个生成模型，共用一个 API Key：

| 工具 | 模型 | 能做什么 |
| - | - | - |
| `agnes_image_generate` | `agnes-image-2.5-flash` | 文生图、图生图、多图合成；1K–4K 档位 × 八种画幅 |
| `agnes_video_generate` | `agnes-video-2.5-flash` | 文生视频、首尾帧控制、图片/音频参考；固定 720P |

结果落到会话工作目录的 `agnes-images/` 和 `agnes-videos/` 下，并在回复里直接显示。

## 设置页（图形界面）

设置 → **Agnes 生成**（侧栏最后一段，Trae / WorkBuddy 旁边）：

- **API Key**：状态徽标（已配置 / 未配置）+ 掩码后的指纹；输入框直接换一把（保存 / 清除 / 测试连通性）。保存写进 DSH 凭据库的 `AGENS_API_KEY`，不落配置文件，页面不回传明文。结果提示（`✓ key 可用` / 报错原因）就显示在输入框正下方，不用往下翻；点「测试连通性」时按钮会先停在「测试中…」至少 0.6 秒，避免请求太快、看起来像没反应。
- **图像默认参数**：输出档位 + 宽高比，选完下面立刻显示这一档实际会出多少像素（例如 `2K` + `16:9` → `2624x1472`）。
- **视频默认参数**：模式（自动 / 文生视频 / 首尾帧 / 参考素材）、时长 4–12 秒、画幅。
- **恢复出厂默认值**：一键回到 `1K` / `1:1` / 自动 / 5 秒 / `16:9`。

这些默认值就是两个工具「不传参数时」用的值——改完下一次调用立即生效，不用重装或重启插件。存在 `%DSH_HOME%\agnes-media\settings.json`，字段非法时只回退那一个字段，不影响其余。

## API Key

三处任选其一，两个工具共用（优先级从高到低）：

- 环境变量 `AGNES_API_KEY`
- DSH 凭据库里的 `AGENS_API_KEY`（注意上游自己的拼写就是 `AGENS`，少一个 `I`）——设置页写的就是这里
- 都没有时工具报 `NOT_LOGGED_IN`，不会去猜

每次调用都会重新解析，所以填完 key 立刻就能用，中途换 key 也不用重装插件。环境变量非空时优先用它，设置页会明确提示这一点。

## 图片

```
prompt   要生成什么 / 要改成什么
size     1K | 2K | 3K | 4K               不传就用设置页里的默认值（出厂 1K）
ratio    1:1 3:4 4:3 16:9 9:16 2:3 3:2 21:9   不传就用设置页里的默认值（出厂 1:1）
image    参考图数组：公网 https / data:...;base64 / 会话目录下的本地路径
```

`size` 管大小、`ratio` 管形状，两者一起决定输出像素。例如 `2K` + `16:9` = `2624x1472`，`1K` + `1:1` = `1024x1024`。不要传 `1920x1080` 这类精确尺寸——上游会自己归到最近的档位。

传 `image` 就是图生图（一张）或多图合成（多张）；本地文件会被读成 Data URI 再发出去，所以不需要先把图传到公网。

## 视频

```
prompt         画面里发生什么；reference 模式可用 <Picture 1>、<Audio 1> 指代素材
mode           text | keyframe | reference     不传就用设置页里的默认值，空着则按素材自动推断
seconds        4–12 的整数                     不传就用设置页里的默认值（出厂 5）
aspect_ratio   21:9 16:9 4:3 1:1 3:4 9:16     不传就用设置页里的默认值（出厂 16:9）
first_frame    首帧（仅 keyframe）
last_frame     尾帧（仅 keyframe）
images         参考图，最多 5 张（仅 reference）
audios         参考音频，最多 3 段（仅 reference）
seed           随机种子
```

设置页里把模式钉成某一个时，只有在这次给的素材对得上时才用它（钉了 `keyframe` 但没给首尾帧，还是会回到自动推断），所以不会因为一个默认值把请求变成非法组合。

模式与素材必须对得上：`text` 不能带素材，`keyframe` 不能带 `images`/`audios`，`reference` 不能带首尾帧。这些在本地就先判一遍，出错时给的是人话，不是上游那句「xxx 模式不能包含素材字段」。

出片是异步任务，工具自己轮询到完成再返回，一条 4 秒视频大约两分钟。上游不支持视频参考，所以没有 `videos` 参数。

## 费用

| 项 | 刊例价 | 天使用户体验价 |
| - | -: | -: |
| 图片 1K / 2K / 3K / 4K | ¥0.07 / ¥0.12 / ¥0.14 / ¥0.16 每张 | ¥0 |
| 图片参考图（第 4 张起） | ¥0.02 每张 | ¥0 |
| 视频 720P | ¥0.15 / 秒 | ¥0 |

同一个 prompt 重跑一次就是再计一次费，所以不要为了「换一张」反复调。

## 失败码

| code | 意思 | 有没有花钱 | 能不能立刻重试 |
| - | - | - | - |
| `NOT_LOGGED_IN` | 没找到 key | 没有 | 填完 key 就能 |
| `INVALID_ARGS` | 参数不对（本地或上游挡下） | 没有 | 改完就能 |
| `COOLDOWN` | 上一次刚失败，30 秒内 | 没有 | 等冷却 |
| `AUTH` | 上游拒绝凭据 | 可能 | 30 秒后 |
| `RATE_LIMIT` | 上游限流 | 可能 | 30 秒后 |
| `QUEUE_FULL` | 视频队列已满，上游没建任务 | 没有 | 等一会儿立刻重试 |
| `UPSTREAM` / `NO_ROUTE` | 上游报错 / 连不上 | 可能 | 30 秒后 |
| `EMPTY_RESULT` | 响应里没有结果地址 | 是 | 30 秒后 |
| `MEDIA_UNAVAILABLE` | 结果取不回来或不是媒体 | 是 | 30 秒后 |
| `TASK_FAILED` | 视频任务失败（内容审核等） | 是 | 30 秒后 |
| `TASK_TIMEOUT` | 超时或被取消 | 是 | 30 秒后 |

冷却只有 30 秒，目的是拦住「失败了马上重发」这种把同一笔钱再花一遍的循环；参数类错误不冷却，改完立刻能试。

## 开发

```bash
node scripts/smoke.mjs      # 37 项离线检查，用假 fetch，不花钱
node scripts/live-aspect-audit.mjs 1 4:3,1:1    # 实测各画幅真实像素（会花钱，免费额度有速率限制，建议并发 1）
node scripts/live-video-poll.mjs <VIDEO_ID>     # 队列满时单验轮询/下载/落盘，走真实网络
node scripts/live-video-modes.mjs <VIDEO_ID>    # 三种模式的请求体 + 轮询/下载/落盘，走真实网络
```

冒烟测试覆盖：请求体形状（`response_format` 只在 `extra_body` 里、图生图不带 `tags`、视频 `size` 恒为 `720P`、`seconds` 发字符串）、两种错误体形状的解析、魔数校验、落盘、`render` 输出、模式推断、冷却行为、key 的两个来源。

## 实测记录

- 视频 720P 六档画幅全部实测过（`node scripts/live-aspect-audit.mjs`，读 mp4 里 `tkhd` 的真实宽高）：`21:9`→`1470x630`、`16:9`→`1280x720`、`4:3`→`1112x834`、`1:1`→`960x960`、`3:4`→`834x1112`、`9:16`→`720x1280`（16:9 那次 ffprobe 另确认 h264 / 107 帧 / aac / 4.48 秒）。
- 官方文档有两张互相矛盾的 720P 尺寸表：**Agnes Video 2.5 主文档那张是对的**；`Agnes Video 2.5 Flash` 那一页的表六行里五行是错的（写成 21:9 `1680x720`、16:9 `1280x704`、4:3 `960x720`、1:1 `720x720`、3:4 `720x960`）。插件按实测值走。
- keyframe 模式下画幅跟着首帧走：首帧是 1024x1024 方图时，即使传 `aspect_ratio: 16:9`，实际也出 `720x720`。所以 `pixels` 直接读 mp4 的 `moov/trak/tkhd` 真实宽高，读不出才退回按 `aspect_ratio` 查表，避免谎报尺寸。
- 视频队列经常满，上游用 **HTTP 503 + `video_queue_full`** 报，不是文档说的 400。这种情况上游没建任务也没计费，所以单独给了 `QUEUE_FULL` 并且不冷却。
- 轮询 `/agnesapi` 间隔要 ≥5 秒，3 秒会撞 429「查询过于频繁」；插件里撞到 429 会自动退避到 10–20 秒，不当作失败。
- 4 秒视频实测出片约 4–5 分钟（含排队），所以工具超时给到 10 分钟。
- 设置页的默认值实测生效：把设置页改成 `2K` + `16:9`、`6` 秒 + `9:16` 之后，不传 `size`/`ratio` 直接调 `agnes_image_generate`，实际输出 `2624x1472`，与页面上显示的像素读数一致。
- 结果下载地址（`cos-platform-outputs.agnes-ai.cn`）和 API（`api.agnes-ai.cn`）不是同一个域名：API 通而下载域名连不上时，报的是 `MEDIA_UNAVAILABLE` / `NO_ROUTE`，钱已经花了——这是本机到 CDN 的网络问题，不是 key 或参数问题。


## 结构

```
index.js              插件入口：注册两个工具 + 设置页的数据面路由，卸载时全注销
lib/client.js         key 解析、POST/GET/下载、错误归一
lib/image-tool.js     agnes_image_generate
lib/video-tool.js     agnes_video_generate（含轮询）
lib/media.js          魔数识别、落盘、本地文件转 Data URI
lib/errors.js         错误类型与冷却判据
lib/errors-body.js    两种上游错误体 → 人话
lib/settings.js       设置页的默认值：读/写/逐字段兜底，纯 node
lib/routes.js         /plugins/dsh-agnes-image-video/*：key 的读改测、默认值读写
lib/ui.js             设置页（浏览器侧 React，注册到 settings.section）
```

设置页的数据面是宿主上的四条 HTTP 路由（`GET state`、`POST key`、`POST settings`、`POST verify`），挂在 `/plugins/dsh-agnes-image-video/` 下。每条都先查方法（405）再查来源（只认本机 Origin，403 `origin-not-trusted`）；`key` 只走凭据库，响应里永远是掩码，明文不出宿主进程。宿主没提供 `webServer` 时路由整体跳过，两个工具照常工作，只是设置页没有数据面。
