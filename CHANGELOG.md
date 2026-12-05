---
changelogVersion: 1
plugin: "sunsiyuan_haryai"
version: "1.1.0"
locale: "en"
translations:
  zh-CN: CHANGELOG.zh-CN.md
---
# Changelog

## [1.1.0]

### Added

- Seedance 2.0, 2.0 Fast and 2.0 mini, each also as Unlock: 480p and 720p (2.0 also 1080p), 4 to 15 seconds.

## [1.0.0]

### Added

- Sell HaryAI's Seedance video on your New API: Seedance 2.5 and 2.5 Flash, each also as Unlock, through Volcengine Ark's video API (`POST /api/v3/contents/generations/tasks`) or OpenAI's (`POST /v1/videos`).
- Bind it to a New API channel pointed at `https://api.haryai.com` under Upstream task plugins, or to a Task Plugin channel.
- Price each model on `tokens`, `resolution` and `video_input`, the same fields as Volcengine's own Seedance.
