---
translations:
  zh-CN: README.zh-CN.md
---
# HaryAI

Video and audio from [HaryAI](https://haryai.com) on your New API gateway, below the official price: Seedance 2.6, Seedance 2.6 Unlock, Seedance 2.6 Flash, Seedance 2.6 Flash Unlock, Seedance 2.5, Seedance 2.5 Unlock, Seedance 2.5 Flash, Seedance 2.5 Flash Unlock, Seedance 2.0, Seedance 2.0 Unlock, Seedance 2.0 Fast, Seedance 2.0 Fast Unlock, Seedance 2.0 mini, Seedance 2.0 mini Unlock, Kling 4.5 Preview, Kling 4.5 Preview Unlock, HappyWan, HappyWan Unlock, Wan 3.0, Seed Audio 1.5, Seed Audio 1.5 Unlock. The Unlock models have fewer content limits. Clients call each vendor's own API (Volcengine Ark's for Seedance and Seed Audio, Alibaba's for HappyWan and Wan 3.0), and Kling through an Ark-compatible video endpoint, unchanged.

## Channel setup

1. Get a HaryAI API key on your [HaryAI account page](https://haryai.com/en/dashboard).
2. Create a channel of type **New API**. API address: `https://api.haryai.com`. Key: your HaryAI key.
3. Click **Fetch from Upstream** and tick the models you sell. Chat and image models work through this channel without any plugin.
4. Under **Upstream task plugins**, pick **HaryAI**. Don't pick doubao for HaryAI: it declares only Volcengine's own model list, so New API refuses Flash and every Unlock model on it.

A **Task Plugin** channel bound to HaryAI works too, for video and audio only. Leave its API address empty to use `https://api.haryai.com`.

## Models and endpoints

| Endpoint | Models |
| --- | --- |
| `POST /api/v3/contents/generations/tasks` | `doubao-seedance-2-6-261215`, `dreamina-seedance-2-6-261215`, `doubao-seedance-2-6-flash-261215`, `dreamina-seedance-2-6-flash-261215`, `doubao-seedance-2-5-260628`, `dreamina-seedance-2-5-260628`, `doubao-seedance-2-5-flash-261115`, `dreamina-seedance-2-5-flash-261115`, `doubao-seedance-2-0-260128`, `dreamina-seedance-2-0-260128`, `doubao-seedance-2-0-fast-260128`, `dreamina-seedance-2-0-fast-260128`, `doubao-seedance-2-0-mini-260615`, `dreamina-seedance-2-0-mini-260615`, `kling-4.5-preview-cn`, `kling-4.5-preview` |
| `POST /api/v1/services/aigc/video-generation/video-synthesis` | `happywan`, `happywan-unlock`, `wan3.0-video` |
| `POST /api/v3/contents/generations` | `doubao-seed-audio-1-5-261128`, `dola-seed-audio-1-5-261128` |

Clients poll `GET /api/v3/contents/generations/tasks/{task_id}` (Seedance) or `GET /api/v1/tasks/{task_id}` (HappyWan, Wan 3.0) and download the video from your gateway. Seed Audio answers in the request itself: the reply holds links to the audio (and the video or subtitles it was asked for), which last 24 hours.

## Billing

Seedance's price table has three fields: `tokens`, Seedance's billing tokens (estimated from the requested duration and resolution at submit, the delivered count on completion); `resolution`, the output resolution; and `video_input`, whether the request has a reference video, which Seedance bills at a lower rate.

The price tables of HappyWan and Wan 3.0 have two: `seconds`, the seconds of video made plus the seconds of any reference video (at submit the requested duration: HappyWan 45 for -1, plus 45 with a reference video; Wan 3.0 30 for -1, plus 15 with a reference video, 30 at most; on completion the seconds HaryAI reports); and `resolution`, the output resolution (480P, 720P, 1080P).

Seed Audio's has two: `seconds`, the seconds of audio it makes (a separation counts every track), and `task`: `t2a` (from a prompt), `reference` (with reference audio or an image), `reference_video` (sound for a video), `dubbing` (a video into another language) or `separate` (an audio clip split into tracks). At submit the plugin holds the most the task can make, 6 minutes (a separation 6 tracks of 6 minutes), so the buyer needs that much balance; on completion it bills the seconds HaryAI reports.

Each model's official price as a billing expression: open the model's **Pricing** in New API, switch the editor to **Expression editor**, paste it and save. You then sell at the official price and keep HaryAI's discount; lower the numbers to sell for less. Image models and step-by-step screenshots: [haryai.com/en/docs/new-api](https://haryai.com/en/docs/new-api).

| Model | Official price |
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

## Examples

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

## Limits

- `callback_url` is refused: poll the task instead.
- Draft mode (`"draft": true`) is on Seedance 2.5 only.
- HappyWan and Wan 3.0 need a prompt, also with references, and take references as URLs in `input.media`.
- HaryAI keeps a finished video for 24 hours. Download it from your gateway before then.
- A Seed Audio request takes from ten seconds to a few minutes (a dubbing about as long as the video). Leave `RELAY_TIMEOUT` at 0 or set it to 900 or more, and give any proxy in front of your gateway a read timeout of 900 seconds: Cloudflare's 100 seconds cuts long requests.
- Seed Audio takes a video by public https URL, audio as a URL, Base64 or a preset voice (`speaker://`), and no custom voices (`file://`).
- Needs New API v1.0.0-rc.48 or later.
