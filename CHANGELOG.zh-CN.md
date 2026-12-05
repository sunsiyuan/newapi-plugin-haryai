---
changelogVersion: 1
plugin: "sunsiyuan_haryai"
version: "1.1.0"
locale: "zh-CN"
---
# Changelog

## [1.1.0]

### Added

- 新增 Seedance 2.0、2.0 Fast 和 2.0 mini，以及它们的 Unlock 版本：480p 和 720p（2.0 还有 1080p），4 到 15 秒。

## [1.0.0]

### Added

- 在你的 New API 上卖 HaryAI 的 Seedance 视频：Seedance 2.5 和 2.5 Flash，以及它们的 Unlock 版本，客户端可以用火山方舟的视频接口（`POST /api/v3/contents/generations/tasks`）或 OpenAI 的视频接口（`POST /v1/videos`）调用。
- 可以在指向 `https://api.haryai.com` 的 New API 渠道里，作为上游任务插件选择；也可以绑定到任务插件类型的渠道。
- 每个型号按 `tokens`、`resolution` 和 `video_input` 定价，和火山方舟官方 Seedance 的计费字段一样。
