---
changelogVersion: 1
plugin: "sunsiyuan_haryai"
version: "1.2.2"
locale: "en"
translations:
  zh-CN: CHANGELOG.zh-CN.md
---
# Changelog

## [1.2.2]

### Changed

- HappyWan takes only the fields Alibaba's API reference documents: `input.prompt`, `input.media`, and in `parameters` `reference_task_type`, `resolution`, `ratio`, `duration`, `audio`, `return_last_frame`, `output_format` and `watermark`. Any other field, such as `negative_prompt`, `seed`, `prompt_extend`, `shot_type` or `template`, is refused before anything is held, with a message naming it. Alibaba's older Wan field names (`img_url`, `image_url`, `first_frame_url`, `last_frame_url`, `reference_images`, `video_url`, `audio_url`, `size`) are still accepted and sent as `media`, `resolution` and `ratio`.

## [1.2.1]

### Removed

- OpenAI's video format (`POST /v1/videos`, `GET /v1/videos/{video_id}` and its content): OpenAI has retired that API. Clients call each vendor's own video API, Volcengine Ark's for Seedance and Alibaba's for HappyWan. A request reaching the plugin from any other route, such as New API's `/v1/video/generations`, is refused before anything is held.

## [1.2.0]

### Added

- HappyWan (`happywan`), Alibaba's video model: 480P, 720P and 1080P, 2 to 45 seconds (or -1), from text, a first and last frame, or up to 50 reference images, 10 videos and 10 audio clips; it also edits and extends a video. Clients call Alibaba's own video API (`POST /api/v1/services/aigc/video-generation/video-synthesis`, then `GET /api/v1/tasks/{task_id}`) or OpenAI's (`POST /v1/videos`).
- Price HappyWan on `seconds` (output plus any reference video) and `resolution` (the output resolution).

## [1.1.0]

### Added

- Seedance 2.0, 2.0 Fast and 2.0 mini, each also as Unlock: 480p and 720p (2.0 also 1080p), 4 to 15 seconds.

## [1.0.0]

### Added

- Sell HaryAI's Seedance video on your New API: Seedance 2.5 and 2.5 Flash, each also as Unlock, through Volcengine Ark's video API (`POST /api/v3/contents/generations/tasks`) or OpenAI's (`POST /v1/videos`).
- Bind it to a New API channel pointed at `https://api.haryai.com` under Upstream task plugins, or to a Task Plugin channel.
- Price each model on `tokens`, `resolution` and `video_input`, the same fields as Volcengine's own Seedance.
