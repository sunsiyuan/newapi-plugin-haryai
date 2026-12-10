---
translations:
  zh-CN: README.zh-CN.md
---
# HaryAI

Video from [HaryAI](https://haryai.com) on your New API gateway, below the official price: Seedance 2.5, Seedance 2.5 Unlock, Seedance 2.5 Flash, Seedance 2.5 Flash Unlock, Seedance 2.0, Seedance 2.0 Unlock, Seedance 2.0 Fast, Seedance 2.0 Fast Unlock, Seedance 2.0 mini, Seedance 2.0 mini Unlock, HappyWan. The Unlock models have fewer content limits. Clients call each vendor's own video API (Volcengine Ark's for Seedance, Alibaba's for HappyWan) or OpenAI's, unchanged.

## Channel setup

1. Get a HaryAI API key on your [HaryAI account page](https://haryai.com/en/dashboard).
2. Create a channel of type **New API**. API address: `https://api.haryai.com`. Key: your HaryAI key.
3. Click **Fetch from Upstream** and tick the models you sell. Chat and image models work through this channel without any plugin.
4. Under **Upstream task plugins**, pick **HaryAI**. Don't pick doubao for HaryAI: it declares only Volcengine's own model list, so New API refuses Flash and every Unlock model on it.

A **Task Plugin** channel bound to HaryAI works too, for video only. Leave its API address empty to use `https://api.haryai.com`.

## Models and endpoints

| Endpoint | Models |
| --- | --- |
| `POST /api/v3/contents/generations/tasks` | `doubao-seedance-2-5-260628`, `dreamina-seedance-2-5-260628`, `doubao-seedance-2-5-flash-261115`, `dreamina-seedance-2-5-flash-261115`, `doubao-seedance-2-0-260128`, `dreamina-seedance-2-0-260128`, `doubao-seedance-2-0-fast-260128`, `dreamina-seedance-2-0-fast-260128`, `doubao-seedance-2-0-mini-260615`, `dreamina-seedance-2-0-mini-260615` |
| `POST /api/v1/services/aigc/video-generation/video-synthesis` | `happywan` |
| `POST /v1/videos` | all of them |

Clients poll `GET /api/v3/contents/generations/tasks/{task_id}` (Seedance), `GET /api/v1/tasks/{task_id}` (HappyWan) or `GET /v1/videos/{video_id}` and download the video from your gateway.

## Billing

Seedance's price table has three fields: `tokens`, Seedance's billing tokens (estimated from the requested duration and resolution at submit, the delivered count on completion); `resolution`, the output resolution; and `video_input`, whether the request has a reference video, which Seedance bills at a lower rate.

HappyWan's has two: `seconds`, the seconds of video it makes plus the seconds of any reference video (at submit the requested duration, 45 for -1, plus 45 with a reference video; on completion the seconds HaryAI reports); and `resolution`, the output resolution (480P, 720P, 1080P).

Each model's official price as a billing expression: open the model's **Pricing** in New API, switch the editor to **Expression editor**, paste it and save. You then sell at the official price and keep HaryAI's discount; lower the numbers to sell for less. Image models and step-by-step screenshots: [haryai.com/en/docs/new-api](https://haryai.com/en/docs/new-api).

| Model | Official price |
| --- | --- |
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
| `happywan` | `u("resolution") == "1080P" ? tier("1080p", u("seconds") * 0.2) : u("resolution") == "720P" ? tier("720p", u("seconds") * 0.1) : tier("480p", u("seconds") * 0.05)` |

## Examples

```bash
curl https://your-gateway.example.com/api/v3/contents/generations/tasks \
  -H "Authorization: Bearer sk-..." \
  -H "Content-Type: application/json" \
  -d '{"model": "doubao-seedance-2-5-flash-261115", "content": [{"type": "text", "text": "A cat on a windowsill"}], "duration": 5, "resolution": "480p"}'
```

```bash
curl https://your-gateway.example.com/api/v1/services/aigc/video-generation/video-synthesis \
  -H "Authorization: Bearer sk-..." \
  -H "Content-Type: application/json" \
  -d '{"model": "happywan", "input": {"prompt": "A cat on a windowsill"}, "parameters": {"resolution": "720P", "duration": 5}}'
```

## Limits

- `callback_url` is refused: poll the task instead.
- Draft mode (`"draft": true`) is on Seedance 2.5 only.
- HappyWan needs a prompt, also with references, and takes references as URLs in `input.media` (on `/v1/videos`, `metadata.input.media`).
- HaryAI keeps a finished video for 24 hours. Download it from your gateway before then.
- Needs New API v1.0.0-rc.48 or later.
