---
changelogVersion: 1
plugin: "sunsiyuan_haryai"
version: "1.4.7"
locale: "zh-CN"
---
# Changelog

## [1.4.7]

### 新增

- Seedance 2.6 Flash Unlock（`dreamina-seedance-2-6-flash-261215`）支持 480p，原有的 720p 和 1080p 不变。480p 单独定价，如果你手动填过这个模型的价格，请从 README 复制新的表达式。

## [1.4.6]

### 新增

- Seedance 2.6 Flash（`doubao-seedance-2-6-flash-261215`），用火山方舟格式：480p、720p 或 1080p，4 到 30 秒，最多 10 张参考图、5 段参考视频、5 段参考音频。没有样片模式。它的 Unlock 版仍然只有 720p 和 1080p。

## [1.4.5]

### 新增

- Seedance 2.6 Flash Unlock（`dreamina-seedance-2-6-flash-261215`），比 Seedance 2.6 便宜，内容限制更少，用火山方舟格式：720p 或 1080p，4 到 30 秒，最多 10 张参考图、5 段参考视频、5 段参考音频。没有样片模式。

## [1.4.4]

### 新增

- Wan 3.0（`wan3.0-video`），用阿里 DashScope 格式：480P、720P 或 1080P，2 到 30 秒，支持首尾帧、参考图、参考视频和参考音频，以及 `seed` 和 `prompt_extend`。

## [1.4.3]

### 新增

- Seedance 2.6（`doubao-seedance-2-6-261215`）和内容限制更少的 Seedance 2.6 Unlock（`dreamina-seedance-2-6-261215`），用火山方舟格式：720p 或 1080p，4 到 30 秒，支持参考图、参考视频和参考音频，不支持 Draft 模式。

## [1.4.2]

### 新增

- HappyWan Unlock（`happywan-unlock`）：内容限制更少的 HappyWan，和 HappyWan 一样用阿里 DashScope 格式。

## [1.4.1]

### 变更

- 插件简介改为写模型类别（视频和音频），不再列出漏掉 Kling 的型号清单。
- Kling 的时长范围从型号表读取，不再在校验里写死。

## [1.4.0]

### 新增

- 新增 Kling 4.5 Preview（`kling-4.5-preview-cn`）和 Kling 4.5 Preview Unlock（`kling-4.5-preview`）。两版都可通过兼容方舟的视频接口生成 480p 或 1080p 视频，支持 3 到 45 秒，可使用提示词、首帧或首尾帧。
- Kling 按输出分辨率和 HaryAI 返回的成片秒数结算。

## [1.3.0]

### 新增

- Seed Audio 1.5（`doubao-seed-audio-1-5-261128`）和 Seed Audio 1.5 Unlock（`dola-seed-audio-1-5-261128`），走火山方舟的同步接口（`POST /api/v3/contents/generations`）：一个请求做一件事，由 `content` 里各项的 role 决定（用提示词生成、带参考音频或图片、给视频配声音、把视频翻译配音成 30 种语言之一、把一段音频拆成音轨），在同一个请求里返回生成好的音频。字段和方舟完全一致，多出来的字段在预扣之前就会被拒绝。
- Seed Audio 按 `seconds`（生成音频的秒数，音轨分离按所有音轨的总时长算）和 `task` 计价。提交时按任务最多能生成的时长预扣（6 分钟；音轨分离按 6 条音轨、每条 6 分钟），完成后按 HaryAI 报回的秒数结算。

## [1.2.2]

### Changed

- HappyWan 只接受阿里云 API 文档写明的字段：`input.prompt`、`input.media`，以及 `parameters` 里的 `reference_task_type`、`resolution`、`ratio`、`duration`、`audio`、`return_last_frame`、`output_format` 和 `watermark`。其他字段（比如 `negative_prompt`、`seed`、`prompt_extend`、`shot_type`、`template`）会在预扣额度之前被拒绝，错误信息里写明是哪个字段。阿里云旧版万相的字段名（`img_url`、`image_url`、`first_frame_url`、`last_frame_url`、`reference_images`、`video_url`、`audio_url`、`size`）仍然可以用，会转成 `media`、`resolution` 和 `ratio` 发出。

## [1.2.1]

### Removed

- 去掉 OpenAI 的视频接口（`POST /v1/videos`、`GET /v1/videos/{video_id}` 和下载视频的地址）：OpenAI 已经停用了这个接口。客户端改用各家原生的视频接口，Seedance 用火山方舟的，HappyWan 用阿里云百炼的。从其他路由（比如 New API 的 `/v1/video/generations`）进来的请求也会被拒绝，不会预扣额度。

## [1.2.0]

### Added

- 新增 HappyWan（`happywan`），阿里的视频模型：480P、720P 和 1080P，2 到 45 秒（或 -1），可以用文字、首尾帧，或最多 50 张参考图、10 段参考视频和 10 段参考音频生成，也能编辑和延长一段视频。客户端用阿里云百炼的视频接口（`POST /api/v1/services/aigc/video-generation/video-synthesis`，再 `GET /api/v1/tasks/{task_id}`）或 OpenAI 的视频接口（`POST /v1/videos`）调用。
- HappyWan 按 `seconds`（生成的秒数加参考视频的秒数）和 `resolution`（输出分辨率）定价。

## [1.1.0]

### Added

- 新增 Seedance 2.0、2.0 Fast 和 2.0 mini，以及它们的 Unlock 版本：480p 和 720p（2.0 还有 1080p），4 到 15 秒。

## [1.0.0]

### Added

- 在你的 New API 上卖 HaryAI 的 Seedance 视频：Seedance 2.5 和 2.5 Flash，以及它们的 Unlock 版本，客户端可以用火山方舟的视频接口（`POST /api/v3/contents/generations/tasks`）或 OpenAI 的视频接口（`POST /v1/videos`）调用。
- 可以在指向 `https://api.haryai.com` 的 New API 渠道里，作为上游任务插件选择；也可以绑定到任务插件类型的渠道。
- 每个型号按 `tokens`、`resolution` 和 `video_input` 定价，和火山方舟官方 Seedance 的计费字段一样。
