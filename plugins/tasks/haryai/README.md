---
translations:
  zh-CN: README.zh-CN.md
---
# HaryAI

Seedance video from [HaryAI](https://haryai.com) on your New API gateway, below the official price: Seedance 2.5, Seedance 2.5 Unlock, Seedance 2.5 Flash, Seedance 2.5 Flash Unlock. The Unlock models have fewer content limits. Clients call Volcengine Ark's own video API or OpenAI's, unchanged.

## Channel setup

1. Get a HaryAI API key on your [HaryAI account page](https://haryai.com/en/dashboard).
2. Create a channel of type **New API**. API address: `https://api.haryai.com`. Key: your HaryAI key.
3. Click **Fetch from Upstream** and tick the models you sell. Chat and image models work through this channel without any plugin.
4. Under **Upstream task plugins**, pick **HaryAI**. Don't pick doubao for HaryAI: it declares only Volcengine's own model list, so New API refuses Flash and every Unlock model on it.

A **Task Plugin** channel bound to HaryAI works too, for video only. Leave its API address empty to use `https://api.haryai.com`.

## Models and endpoints

| Endpoint | Models |
| --- | --- |
| `POST /api/v3/contents/generations/tasks` | `doubao-seedance-2-5-260628`, `dreamina-seedance-2-5-260628`, `doubao-seedance-2-5-flash-261115`, `dreamina-seedance-2-5-flash-261115` |
| `POST /v1/videos` | the same |

Clients poll `GET /api/v3/contents/generations/tasks/{task_id}` (or `GET /v1/videos/{video_id}`) and download the video from your gateway.

## Billing

The price table has three fields: `tokens`, Seedance's billing tokens (estimated from the requested duration and resolution at submit, the delivered count on completion); `resolution`, the output resolution; and `video_input`, whether the request has a reference video, which Seedance bills at a lower rate.

What HaryAI charges you for each model, as a New API billing expression. Multiply the per-token numbers by your markup to set your price:

| Model | HaryAI's price |
| --- | --- |
| `doubao-seedance-2-5-260628` | `u("resolution") == "1080p" && u("video_input") == "video" ? tier("1080p_ref", u("tokens") * 6.16 / 1000000) : u("resolution") == "1080p" ? tier("1080p", u("tokens") * 10.296 / 1000000) : u("video_input") == "video" ? tier("base_ref", u("tokens") * 5.632 / 1000000) : tier("base", u("tokens") * 9.416 / 1000000)` |
| `dreamina-seedance-2-5-260628` | `u("resolution") == "1080p" && u("video_input") == "video" ? tier("1080p_ref", u("tokens") * 6.58 / 1000000) : u("resolution") == "1080p" ? tier("1080p", u("tokens") * 10.998 / 1000000) : u("video_input") == "video" ? tier("base_ref", u("tokens") * 6.016 / 1000000) : tier("base", u("tokens") * 10.058 / 1000000)` |
| `doubao-seedance-2-5-flash-261115` | `u("video_input") == "video" ? tier("base_ref", u("tokens") * 3.784 / 1000000) : tier("base", u("tokens") * 6.16 / 1000000)` |
| `dreamina-seedance-2-5-flash-261115` | `u("video_input") == "video" ? tier("base_ref", u("tokens") * 4.042 / 1000000) : tier("base", u("tokens") * 6.58 / 1000000)` |

Prices of every model: [haryai.com/en/pricing](https://haryai.com/en/pricing).

## Example

```bash
curl https://your-gateway.example.com/api/v3/contents/generations/tasks \
  -H "Authorization: Bearer sk-..." \
  -H "Content-Type: application/json" \
  -d '{"model": "doubao-seedance-2-5-flash-261115", "content": [{"type": "text", "text": "A cat on a windowsill"}], "duration": 5, "resolution": "480p"}'
```

## Limits

- `callback_url` is refused: poll the task instead.
- Draft mode (`"draft": true`) is on Seedance 2.5 only.
- HaryAI keeps a finished video for 24 hours. Download it from your gateway before then.
- Needs New API v1.0.0-rc.39 or later.
