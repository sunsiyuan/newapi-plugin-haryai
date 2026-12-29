---
locale: zh-CN
---
# HaryAI

在你的 New API 里接入 [HaryAI](https://haryai.com) 的视频和音频模型，价格低于官方价：Seedance 2.6、Seedance 2.6 Unlock、Seedance 2.6 Flash、Seedance 2.6 Flash Unlock、Seedance 2.5、Seedance 2.5 Unlock、Seedance 2.5 Flash、Seedance 2.5 Flash Unlock、Seedance 2.0、Seedance 2.0 Unlock、Seedance 2.0 Fast、Seedance 2.0 Fast Unlock、Seedance 2.0 mini、Seedance 2.0 mini Unlock、Kling 4.5 Preview、Kling 4.5 Preview Unlock、HappyWan、HappyWan Unlock、Wan 3.0、Seed Audio 1.5、Seed Audio 1.5 Unlock。Unlock 型号的内容限制更少。Seedance 和 Seed Audio 用火山方舟接口，HappyWan 和 Wan 3.0 用阿里云百炼接口，Kling 用兼容方舟的视频接口。

## 渠道设置

1. 在 [HaryAI 账户页](https://haryai.com/zh/dashboard)拿到 API key。
2. 新建渠道，类型选择 **New API**，API 地址填写 `https://api.haryai.com`，密钥填写你的 HaryAI key。
3. 点击 **从上游获取**，勾选你要卖的模型。对话和图片模型走这个渠道就能用，不需要插件。
4. 在 **上游任务插件** 里选择 **HaryAI**。不要选 doubao：它只声明了火山方舟自己的型号表，New API 会拒绝 Flash 和所有 Unlock 型号。

也可以新建 **任务插件** 类型的渠道并绑定 HaryAI，只用于视频和音频。API 地址留空，默认就是 `https://api.haryai.com`。

## 模型与接口

| 接口 | 模型 |
| --- | --- |
| `POST /api/v3/contents/generations/tasks` | `doubao-seedance-2-6-261215`、`dreamina-seedance-2-6-261215`、`doubao-seedance-2-6-flash-261215`、`dreamina-seedance-2-6-flash-261215`、`doubao-seedance-2-5-260628`、`dreamina-seedance-2-5-260628`、`doubao-seedance-2-5-flash-261115`、`dreamina-seedance-2-5-flash-261115`、`doubao-seedance-2-0-260128`、`dreamina-seedance-2-0-260128`、`doubao-seedance-2-0-fast-260128`、`dreamina-seedance-2-0-fast-260128`、`doubao-seedance-2-0-mini-260615`、`dreamina-seedance-2-0-mini-260615`、`kling-4.5-preview-cn`、`kling-4.5-preview` |
| `POST /api/v1/services/aigc/video-generation/video-synthesis` | `happywan`、`happywan-unlock`、`wan3.0-video` |
| `POST /api/v3/contents/generations` | `doubao-seed-audio-1-5-261128`、`dola-seed-audio-1-5-261128` |

客户端轮询 `GET /api/v3/contents/generations/tasks/{task_id}`（Seedance）或 `GET /api/v1/tasks/{task_id}`（HappyWan、Wan 3.0），从你的网关下载视频。Seed Audio 在同一个请求里直接返回结果：回包里是音频的链接（以及请求里要的视频或字幕），有效 24 小时。

## 计费

Seedance 的价格表有三个字段：`tokens` 是 Seedance 的计费 token，提交时按请求的时长和分辨率预估，完成后按实际数量结算；`resolution` 是输出分辨率；`video_input` 表示请求里有没有参考视频，有参考视频时 Seedance 的单价更低。

HappyWan 和 Wan 3.0 的价格表有两个字段：`seconds` 是生成视频的秒数加上参考视频的秒数，提交时按请求的时长预估（HappyWan 的 -1 按 45 秒算，带参考视频时再加 45 秒；Wan 3.0 的 -1 按 30 秒算，带参考视频时再加 15 秒，合计最多 30 秒），完成后按 HaryAI 报回的秒数结算；`resolution` 是输出分辨率（480P、720P、1080P）。

Seed Audio 的价格表有两个字段：`seconds` 是生成音频的秒数，音轨分离按所有音轨的总时长算；`task` 是任务类型：`t2a`（用提示词生成）、`reference`（带参考音频或图片）、`reference_video`（给视频配声音）、`dubbing`（把视频翻译配音成另一种语言）、`separate`（把一段音频拆成音轨）。提交时插件按这个任务最多能生成的时长预扣，6 分钟（音轨分离按 6 条音轨、每条 6 分钟），所以买家余额要够这个数；完成后按 HaryAI 报回的秒数结算。

下面是每个型号的官方价，写成了计费表达式：在 New API 里打开这个模型的 **定价**，编辑器模式选择 **表达式编辑器**，粘贴后保存。这样你就按官方价卖，HaryAI 给你的折扣就是你的利润；想卖得更便宜，就把里面的单价改小。图片模型的价格和带截图的步骤见 [haryai.com/zh/docs/new-api](https://haryai.com/zh/docs/new-api)。

| 模型 | 官方价 |
| --- | --- |
| `doubao-seedance-2-6-261215` | `u("resolution") == "1080p" && u("video_input") == "video" ? tier("1080p_ref", u("tokens") * 7.7 / 1000000) : u("resolution") == "1080p" ? tier("1080p", u("tokens") * 12.8 / 1000000) : u("video_input") == "video" ? tier("base_ref", u("tokens") * 7 / 1000000) : tier("base", u("tokens") * 11.7 / 1000000)` |
| `dreamina-seedance-2-6-261215` | `u("resolution") == "1080p" && u("video_input") == "video" ? tier("1080p_ref", u("tokens") * 7.7 / 1000000) : u("resolution") == "1080p" ? tier("1080p", u("tokens") * 12.8 / 1000000) : u("video_input") == "video" ? tier("base_ref", u("tokens") * 7 / 1000000) : tier("base", u("tokens") * 11.7 / 1000000)` |
| `doubao-seedance-2-6-flash-261215` | `u("resolution") == "1080p" && u("video_input") == "video" ? tier("1080p_ref", u("tokens") * 2.5 / 1000000) : u("resolution") == "1080p" ? tier("1080p", u("tokens") * 4.2 / 1000000) : u("resolution") == "480p" && u("video_input") == "video" ? tier("480p_ref", u("tokens") * 3.2 / 1000000) : u("resolution") == "480p" ? tier("480p", u("tokens") * 5.2 / 1000000) : u("video_input") == "video" ? tier("base_ref", u("tokens") * 2.8 / 1000000) : tier("base", u("tokens") * 4.7 / 1000000)` |
| `dreamina-seedance-2-6-flash-261215` | `u("resolution") == "1080p" && u("video_input") == "video" ? tier("1080p_ref", u("tokens") * 2.5 / 1000000) : u("resolution") == "1080p" ? tier("1080p", u("tokens") * 4.2 / 1000000) : u("resolution") == "480p" && u("video_input") == "video" ? tier("480p_ref", u("tokens") * 3.2 / 1000000) : u("resolution") == "480p" ? tier("480p", u("tokens") * 5.2 / 1000000) : u("video_input") == "video" ? tier("base_ref", u("tokens") * 2.8 / 1000000) : tier("base", u("tokens") * 4.7 / 1000000)` |
| `doubao-seedance-2-5-260628` | `u("resolution") == "1080p" && u("video_input") == "video" ? tier("1080p_ref", u("tokens") * 7 / 1000000) : u("resolution") == "1080p" ? tier("1080p", u("tokens") * 11.7 / 1000000) : u("video_input") == "video" ? tier("base_ref", u("tokens") * 6.4 / 1000000) : tier("base", u("tokens") * 10.7 / 1000000)` |
| `dreamina-seedance-2-5-260628` | `u("resolution") == "1080p" && u("video_input") == "video" ? tier("1080p_ref", u("tokens") * 7 / 1000000) : u("resolution") == "1080p" ? tier("1080p", u("tokens") * 11.7 / 1000000) : u("video_input") == "video" ? tier("base_ref", u("tokens") * 6.4 / 1000000) : tier("base", u("tokens") * 10.7 / 1000000)` |
| `doubao-seedance-2-5-flash-261115` | `u("video_input") == "video" ? tier("base_ref", u("tokens") * 4.3 / 1000000) : tier("base", u("tokens") * 7 / 1000000)` |
| `dreamina-seedance-2-5-flash-261115` | `u("video_input") == "video" ? tier("base_ref", u("tokens") * 4.3 / 1000000) : tier("base", u("tokens") * 7 / 1000000)` |
| `doubao-seedance-2-0-260128` | `u("resolution") == "1080p" && u("video_input") == "video" ? tier("1080p_ref", u("tokens") * 4.7 / 1000000) : u("resolution") == "1080p" ? tier("1080p", u("tokens") * 7.7 / 1000000) : u("video_input") == "video" ? tier("base_ref", u("tokens") * 4.3 / 1000000) : tier("base", u("tokens") * 7 / 1000000)` |
| `dreamina-seedance-2-0-260128` | `u("resolution") == "1080p" && u("video_input") == "video" ? tier("1080p_ref", u("tokens") * 4.7 / 1000000) : u("resolution") == "1080p" ? tier("1080p", u("tokens") * 7.7 / 1000000) : u("video_input") == "video" ? tier("base_ref", u("tokens") * 4.3 / 1000000) : tier("base", u("tokens") * 7 / 1000000)` |
| `doubao-seedance-2-0-fast-260128` | `u("video_input") == "video" ? tier("base_ref", u("tokens") * 3.3 / 1000000) : tier("base", u("tokens") * 5.6 / 1000000)` |
| `dreamina-seedance-2-0-fast-260128` | `u("video_input") == "video" ? tier("base_ref", u("tokens") * 3.3 / 1000000) : tier("base", u("tokens") * 5.6 / 1000000)` |
| `doubao-seedance-2-0-mini-260615` | `u("video_input") == "video" ? tier("base_ref", u("tokens") * 2.1 / 1000000) : tier("base", u("tokens") * 3.5 / 1000000)` |
| `dreamina-seedance-2-0-mini-260615` | `u("video_input") == "video" ? tier("base_ref", u("tokens") * 2.1 / 1000000) : tier("base", u("tokens") * 3.5 / 1000000)` |
| `kling-4.5-preview-cn` | `u("resolution") == "1080P" ? tier("1080p", u("seconds") * 0.246) : tier("480p", u("seconds") * 0.066)` |
| `kling-4.5-preview` | `u("resolution") == "1080P" ? tier("1080p", u("seconds") * 0.246) : tier("480p", u("seconds") * 0.066)` |
| `happywan` | `u("resolution") == "1080P" ? tier("1080p", u("seconds") * 0.2) : u("resolution") == "720P" ? tier("720p", u("seconds") * 0.1) : tier("480p", u("seconds") * 0.05)` |
| `happywan-unlock` | `u("resolution") == "1080P" ? tier("1080p", u("seconds") * 0.2) : u("resolution") == "720P" ? tier("720p", u("seconds") * 0.1) : tier("480p", u("seconds") * 0.05)` |
| `wan3.0-video` | `u("resolution") == "1080P" ? tier("1080p", u("seconds") * 0.2) : u("resolution") == "720P" ? tier("720p", u("seconds") * 0.1) : tier("480p", u("seconds") * 0.05)` |
| `doubao-seed-audio-1-5-261128` | `u("task") == "t2a" ? tier("t2a", u("seconds") * 0.00251) : u("task") == "reference" ? tier("reference", u("seconds") * 0.00251) : u("task") == "reference_video" ? tier("reference_video", u("seconds") * 0.01506) : u("task") == "dubbing" ? tier("dubbing", u("seconds") * 0.01004) : tier("separate", u("seconds") * 0.000878)` |
| `dola-seed-audio-1-5-261128` | `u("task") == "t2a" ? tier("t2a", u("seconds") * 0.0025) : u("task") == "reference" ? tier("reference", u("seconds") * 0.0025) : u("task") == "reference_video" ? tier("reference_video", u("seconds") * 0.015) : u("task") == "dubbing" ? tier("dubbing", u("seconds") * 0.01) : tier("separate", u("seconds") * 0.000833)` |

## 示例

```bash
curl https://your-gateway.example.com/api/v3/contents/generations/tasks \
  -H "Authorization: Bearer sk-..." \
  -H "Content-Type: application/json" \
  -d '{"model": "doubao-seedance-2-6-flash-261215", "content": [{"type": "text", "text": "A cat on a windowsill"}], "duration": 5, "resolution": "480p"}'
```

```bash
curl https://your-gateway.example.com/api/v1/services/aigc/video-generation/video-synthesis \
  -H "Authorization: Bearer sk-..." \
  -H "Content-Type: application/json" \
  -d '{"model": "happywan", "input": {"prompt": "A cat on a windowsill"}, "parameters": {"resolution": "720P", "duration": 5}}'
```

```bash
curl https://your-gateway.example.com/api/v3/contents/generations \
  -H "Authorization: Bearer sk-..." \
  -H "Content-Type: application/json" \
  --max-time 900 \
  -d '{"model": "doubao-seed-audio-1-5-261128", "content": [{"type": "text", "text": "A woman, warm: [0.5s:2.5s] \"Good morning.\""}], "output_format": "mp3"}'
```

## 限制

- 不支持 `callback_url`，请轮询任务。
- 只有 Seedance 2.5 支持 Draft 模式（`"draft": true`）。
- HappyWan 和 Wan 3.0 必须写提示词，带参考素材时也一样；参考素材以 URL 形式放在 `input.media` 里。
- HaryAI 只保留生成好的视频 24 小时，请在这之前从你的网关下载。
- Seed Audio 一个请求要十几秒到几分钟，翻译配音的耗时和视频本身差不多。`RELAY_TIMEOUT` 请保持 0 或设为 900 以上；网关前面如果有代理，读超时也要设到 900 秒以上，Cloudflare 的 100 秒会把长请求截断。
- Seed Audio 的视频只能用公开的 https 链接，音频可以用链接、Base64 或预置音色（`speaker://`），不支持自定义音色（`file://`）。
- 需要 New API v1.0.0-rc.48 或更高版本。
