---
changelogVersion: 1
plugin: "sunsiyuan_haryai"
version: "1.2.2"
locale: "zh-CN"
---
# Changelog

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
