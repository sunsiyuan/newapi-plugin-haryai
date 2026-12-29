---
changelogVersion: 1
plugin: "sunsiyuan_haryai"
version: "1.4.7"
locale: "en"
translations:
  zh-CN: CHANGELOG.zh-CN.md
---
# Changelog

## [1.4.7]

### Added

- 480p on Seedance 2.6 Flash Unlock (`dreamina-seedance-2-6-flash-261215`), beside 720p and 1080p. 480p has a price of its own: if you set this model's price by hand, copy the new expression from the README.

## [1.4.6]

### Added

- Seedance 2.6 Flash (`doubao-seedance-2-6-flash-261215`) in Volcengine Ark's format: 480p, 720p or 1080p, 4 to 30 seconds, up to 10 reference images, 5 videos and 5 audio clips. No Draft mode. Its Unlock stays at 720p and 1080p.

## [1.4.5]

### Added

- Seedance 2.6 Flash Unlock (`dreamina-seedance-2-6-flash-261215`), the cheaper Seedance 2.6 with fewer content limits, in Volcengine Ark's format: 720p or 1080p, 4 to 30 seconds, up to 10 reference images, 5 videos and 5 audio clips. No Draft mode.

## [1.4.4]

### Added

- Wan 3.0 (`wan3.0-video`) in Alibaba's DashScope format: 480P, 720P or 1080P, 2 to 30 seconds, first and last frames, reference images, videos and audio, plus `seed` and `prompt_extend`.

## [1.4.3]

### Added

- Seedance 2.6 (`doubao-seedance-2-6-261215`) and Seedance 2.6 Unlock (`dreamina-seedance-2-6-261215`), with fewer content limits, in Volcengine Ark's format: 720p or 1080p, 4 to 30 seconds, reference images, videos and audio. No Draft mode.

## [1.4.2]

### Added

- HappyWan Unlock (`happywan-unlock`): HappyWan with fewer content limits, in Alibaba's DashScope format like HappyWan.

## [1.4.1]

### Changed

- The plugin description names kinds of model (video and audio) instead of a list that left out Kling.
- Kling's duration range comes from the model table instead of being typed in the check.

## [1.4.0]

### Added

- Kling 4.5 Preview (`kling-4.5-preview-cn`) and Kling 4.5 Preview Unlock (`kling-4.5-preview`) via the Ark-compatible video endpoint. Generate a clip from a prompt or first and optional last frame in 480p or 1080p, from 3 to 45 seconds.
- Settle Kling video charges using the output resolution and the seconds reported by HaryAI.

## [1.3.0]

### Added

- Seed Audio 1.5 (`doubao-seed-audio-1-5-261128`) and Seed Audio 1.5 Unlock (`dola-seed-audio-1-5-261128`), on Volcengine Ark's synchronous API (`POST /api/v3/contents/generations`): one request does one task, decided by the roles in `content` (from a prompt, with reference audio or an image, sound for a video, dubbing a video into one of 30 languages, splitting an audio clip into tracks), and answers with the finished audio. Fields are exactly Ark's; anything else is refused before anything is held.
- Price Seed Audio on `seconds` (the seconds of audio made; a separation counts every track) and `task`. A request holds the most its task can make (6 minutes; a separation 6 tracks of 6 minutes) and bills the seconds HaryAI reports.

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
