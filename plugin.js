// HaryAI for New API: Seedance video from HaryAI (https://haryai.com) on a
// New API gateway. HaryAI answers in Volcengine Ark's own format, so the
// gateway's clients send Ark's request body (or OpenAI's video request) and
// get Ark's task back; this driver passes the body through to
// https://api.haryai.com/api/v3 and reads Ark's answer.
//
// Bind it to a New API channel (type 60, Upstream task plugins) whose base
// URL is https://api.haryai.com and whose key is a HaryAI API key, or to a
// Task Plugin channel (type 61). Chat and image models go through the New
// API channel itself and don't need the plugin.
//
// The model table and meta, between their markers, are generated from
// HaryAI's catalog (haryai-geo build/newapi-plugin-haryai.mts); meta is a plain
// literal because New API's marketplace reads it without running the file.
// The rest is written by hand.

// <models>
// Generated from HaryAI's catalog (10 video models a retail key can use): output
// resolutions, the longest duration in seconds, Draft mode, reference video.
const VIDEO_MODELS = {
  "doubao-seedance-2-5-260628": {resolutions: ["480p", "720p", "1080p"], maxDuration: 30, draft: true, videoInput: true},
  "dreamina-seedance-2-5-260628": {resolutions: ["480p", "720p", "1080p"], maxDuration: 30, draft: true, videoInput: true},
  "doubao-seedance-2-5-flash-261115": {resolutions: ["480p", "720p"], maxDuration: 30, videoInput: true},
  "dreamina-seedance-2-5-flash-261115": {resolutions: ["480p", "720p"], maxDuration: 30, videoInput: true},
  "doubao-seedance-2-0-260128": {resolutions: ["480p", "720p", "1080p"], maxDuration: 15, videoInput: true},
  "dreamina-seedance-2-0-260128": {resolutions: ["480p", "720p", "1080p"], maxDuration: 15, videoInput: true},
  "doubao-seedance-2-0-fast-260128": {resolutions: ["480p", "720p"], maxDuration: 15, videoInput: true},
  "dreamina-seedance-2-0-fast-260128": {resolutions: ["480p", "720p"], maxDuration: 15, videoInput: true},
  "doubao-seedance-2-0-mini-260615": {resolutions: ["480p", "720p"], maxDuration: 15, videoInput: true},
  "dreamina-seedance-2-0-mini-260615": {resolutions: ["480p", "720p"], maxDuration: 15, videoInput: true},
};
// </models>

const ALL_RESOLUTIONS = ["480p", "720p", "1080p"];
const DEFAULT_PROFILE = { resolutions: ALL_RESOLUTIONS, maxDuration: 30, videoInput: true };

// <meta>
export const meta = {
  "apiVersion": 1,
  "key": "sunsiyuan_haryai",
  "name": "HaryAI",
  "description": {
    "en": "Seedance video from HaryAI, in Volcengine Ark's and OpenAI's video formats",
    "zh": "HaryAI 的 Seedance 视频，火山方舟和 OpenAI 两种视频接口"
  },
  "version": "1.1.0",
  "author": {
    "name": "HaryAI",
    "url": "https://haryai.com"
  },
  "website": "https://haryai.com/en/docs/new-api",
  "models": [
    "doubao-seedance-2-5-260628",
    "dreamina-seedance-2-5-260628",
    "doubao-seedance-2-5-flash-261115",
    "dreamina-seedance-2-5-flash-261115",
    "doubao-seedance-2-0-260128",
    "dreamina-seedance-2-0-260128",
    "doubao-seedance-2-0-fast-260128",
    "dreamina-seedance-2-0-fast-260128",
    "doubao-seedance-2-0-mini-260615",
    "dreamina-seedance-2-0-mini-260615"
  ],
  "baseUrl": "https://api.haryai.com",
  "upstreams": [
    "vendor",
    "new_api"
  ],
  "fetchMode": "per_task",
  "usageSchema": {
    "tokens": {
      "type": "number",
      "unit": "token",
      "description": {
        "en": "Billing token unit price",
        "zh": "计费 Token 单价"
      }
    },
    "resolution": {
      "enum": [
        "480p",
        "720p",
        "1080p"
      ],
      "enumLabels": {
        "480p": {
          "en": "480p",
          "zh": "480p"
        },
        "720p": {
          "en": "720p",
          "zh": "720p"
        },
        "1080p": {
          "en": "1080p",
          "zh": "1080p"
        }
      },
      "description": {
        "en": "Output video resolution",
        "zh": "输出视频分辨率"
      }
    },
    "video_input": {
      "enum": [
        "none",
        "video"
      ],
      "enumLabels": {
        "none": {
          "en": "No reference video",
          "zh": "无参考视频"
        },
        "video": {
          "en": "With reference video",
          "zh": "有参考视频"
        }
      },
      "description": {
        "en": "Reference video input",
        "zh": "参考视频输入"
      }
    }
  },
  "usageExamples": [
    {
      "label": "480p 5s",
      "facts": {
        "tokens": 48037.5,
        "resolution": "480p",
        "video_input": "none"
      }
    },
    {
      "label": "720p 5s",
      "facts": {
        "tokens": 108000,
        "resolution": "720p",
        "video_input": "none"
      }
    },
    {
      "label": "1080p 5s",
      "facts": {
        "tokens": 243000,
        "resolution": "1080p",
        "video_input": "none"
      }
    }
  ],
  "usageProfiles": [
    {
      "models": [
        "doubao-seedance-2-5-260628"
      ],
      "schema": {
        "tokens": {
          "type": "number",
          "unit": "token",
          "description": {
            "en": "Billing token unit price",
            "zh": "计费 Token 单价"
          }
        },
        "resolution": {
          "enum": [
            "480p",
            "720p",
            "1080p"
          ],
          "enumLabels": {
            "480p": {
              "en": "480p",
              "zh": "480p"
            },
            "720p": {
              "en": "720p",
              "zh": "720p"
            },
            "1080p": {
              "en": "1080p",
              "zh": "1080p"
            }
          },
          "description": {
            "en": "Output video resolution",
            "zh": "输出视频分辨率"
          }
        },
        "video_input": {
          "enum": [
            "none",
            "video"
          ],
          "enumLabels": {
            "none": {
              "en": "No reference video",
              "zh": "无参考视频"
            },
            "video": {
              "en": "With reference video",
              "zh": "有参考视频"
            }
          },
          "description": {
            "en": "Reference video input",
            "zh": "参考视频输入"
          }
        }
      },
      "examples": [
        {
          "label": "480p 5s",
          "facts": {
            "tokens": 48037.5,
            "resolution": "480p",
            "video_input": "none"
          }
        },
        {
          "label": "720p 5s",
          "facts": {
            "tokens": 108000,
            "resolution": "720p",
            "video_input": "none"
          }
        },
        {
          "label": "1080p 5s",
          "facts": {
            "tokens": 243000,
            "resolution": "1080p",
            "video_input": "none"
          }
        }
      ]
    },
    {
      "models": [
        "dreamina-seedance-2-5-260628"
      ],
      "schema": {
        "tokens": {
          "type": "number",
          "unit": "token",
          "description": {
            "en": "Billing token unit price",
            "zh": "计费 Token 单价"
          }
        },
        "resolution": {
          "enum": [
            "480p",
            "720p",
            "1080p"
          ],
          "enumLabels": {
            "480p": {
              "en": "480p",
              "zh": "480p"
            },
            "720p": {
              "en": "720p",
              "zh": "720p"
            },
            "1080p": {
              "en": "1080p",
              "zh": "1080p"
            }
          },
          "description": {
            "en": "Output video resolution",
            "zh": "输出视频分辨率"
          }
        },
        "video_input": {
          "enum": [
            "none",
            "video"
          ],
          "enumLabels": {
            "none": {
              "en": "No reference video",
              "zh": "无参考视频"
            },
            "video": {
              "en": "With reference video",
              "zh": "有参考视频"
            }
          },
          "description": {
            "en": "Reference video input",
            "zh": "参考视频输入"
          }
        }
      },
      "examples": [
        {
          "label": "480p 5s",
          "facts": {
            "tokens": 48037.5,
            "resolution": "480p",
            "video_input": "none"
          }
        },
        {
          "label": "720p 5s",
          "facts": {
            "tokens": 108000,
            "resolution": "720p",
            "video_input": "none"
          }
        },
        {
          "label": "1080p 5s",
          "facts": {
            "tokens": 243000,
            "resolution": "1080p",
            "video_input": "none"
          }
        }
      ]
    },
    {
      "models": [
        "doubao-seedance-2-5-flash-261115"
      ],
      "schema": {
        "tokens": {
          "type": "number",
          "unit": "token",
          "description": {
            "en": "Billing token unit price",
            "zh": "计费 Token 单价"
          }
        },
        "resolution": {
          "enum": [
            "480p",
            "720p"
          ],
          "enumLabels": {
            "480p": {
              "en": "480p",
              "zh": "480p"
            },
            "720p": {
              "en": "720p",
              "zh": "720p"
            }
          },
          "description": {
            "en": "Output video resolution",
            "zh": "输出视频分辨率"
          }
        },
        "video_input": {
          "enum": [
            "none",
            "video"
          ],
          "enumLabels": {
            "none": {
              "en": "No reference video",
              "zh": "无参考视频"
            },
            "video": {
              "en": "With reference video",
              "zh": "有参考视频"
            }
          },
          "description": {
            "en": "Reference video input",
            "zh": "参考视频输入"
          }
        }
      },
      "examples": [
        {
          "label": "480p 5s",
          "facts": {
            "tokens": 48037.5,
            "resolution": "480p",
            "video_input": "none"
          }
        },
        {
          "label": "720p 5s",
          "facts": {
            "tokens": 108000,
            "resolution": "720p",
            "video_input": "none"
          }
        }
      ]
    },
    {
      "models": [
        "dreamina-seedance-2-5-flash-261115"
      ],
      "schema": {
        "tokens": {
          "type": "number",
          "unit": "token",
          "description": {
            "en": "Billing token unit price",
            "zh": "计费 Token 单价"
          }
        },
        "resolution": {
          "enum": [
            "480p",
            "720p"
          ],
          "enumLabels": {
            "480p": {
              "en": "480p",
              "zh": "480p"
            },
            "720p": {
              "en": "720p",
              "zh": "720p"
            }
          },
          "description": {
            "en": "Output video resolution",
            "zh": "输出视频分辨率"
          }
        },
        "video_input": {
          "enum": [
            "none",
            "video"
          ],
          "enumLabels": {
            "none": {
              "en": "No reference video",
              "zh": "无参考视频"
            },
            "video": {
              "en": "With reference video",
              "zh": "有参考视频"
            }
          },
          "description": {
            "en": "Reference video input",
            "zh": "参考视频输入"
          }
        }
      },
      "examples": [
        {
          "label": "480p 5s",
          "facts": {
            "tokens": 48037.5,
            "resolution": "480p",
            "video_input": "none"
          }
        },
        {
          "label": "720p 5s",
          "facts": {
            "tokens": 108000,
            "resolution": "720p",
            "video_input": "none"
          }
        }
      ]
    },
    {
      "models": [
        "doubao-seedance-2-0-260128"
      ],
      "schema": {
        "tokens": {
          "type": "number",
          "unit": "token",
          "description": {
            "en": "Billing token unit price",
            "zh": "计费 Token 单价"
          }
        },
        "resolution": {
          "enum": [
            "480p",
            "720p",
            "1080p"
          ],
          "enumLabels": {
            "480p": {
              "en": "480p",
              "zh": "480p"
            },
            "720p": {
              "en": "720p",
              "zh": "720p"
            },
            "1080p": {
              "en": "1080p",
              "zh": "1080p"
            }
          },
          "description": {
            "en": "Output video resolution",
            "zh": "输出视频分辨率"
          }
        },
        "video_input": {
          "enum": [
            "none",
            "video"
          ],
          "enumLabels": {
            "none": {
              "en": "No reference video",
              "zh": "无参考视频"
            },
            "video": {
              "en": "With reference video",
              "zh": "有参考视频"
            }
          },
          "description": {
            "en": "Reference video input",
            "zh": "参考视频输入"
          }
        }
      },
      "examples": [
        {
          "label": "480p 5s",
          "facts": {
            "tokens": 48037.5,
            "resolution": "480p",
            "video_input": "none"
          }
        },
        {
          "label": "720p 5s",
          "facts": {
            "tokens": 108000,
            "resolution": "720p",
            "video_input": "none"
          }
        },
        {
          "label": "1080p 5s",
          "facts": {
            "tokens": 243000,
            "resolution": "1080p",
            "video_input": "none"
          }
        }
      ]
    },
    {
      "models": [
        "dreamina-seedance-2-0-260128"
      ],
      "schema": {
        "tokens": {
          "type": "number",
          "unit": "token",
          "description": {
            "en": "Billing token unit price",
            "zh": "计费 Token 单价"
          }
        },
        "resolution": {
          "enum": [
            "480p",
            "720p",
            "1080p"
          ],
          "enumLabels": {
            "480p": {
              "en": "480p",
              "zh": "480p"
            },
            "720p": {
              "en": "720p",
              "zh": "720p"
            },
            "1080p": {
              "en": "1080p",
              "zh": "1080p"
            }
          },
          "description": {
            "en": "Output video resolution",
            "zh": "输出视频分辨率"
          }
        },
        "video_input": {
          "enum": [
            "none",
            "video"
          ],
          "enumLabels": {
            "none": {
              "en": "No reference video",
              "zh": "无参考视频"
            },
            "video": {
              "en": "With reference video",
              "zh": "有参考视频"
            }
          },
          "description": {
            "en": "Reference video input",
            "zh": "参考视频输入"
          }
        }
      },
      "examples": [
        {
          "label": "480p 5s",
          "facts": {
            "tokens": 48037.5,
            "resolution": "480p",
            "video_input": "none"
          }
        },
        {
          "label": "720p 5s",
          "facts": {
            "tokens": 108000,
            "resolution": "720p",
            "video_input": "none"
          }
        },
        {
          "label": "1080p 5s",
          "facts": {
            "tokens": 243000,
            "resolution": "1080p",
            "video_input": "none"
          }
        }
      ]
    },
    {
      "models": [
        "doubao-seedance-2-0-fast-260128"
      ],
      "schema": {
        "tokens": {
          "type": "number",
          "unit": "token",
          "description": {
            "en": "Billing token unit price",
            "zh": "计费 Token 单价"
          }
        },
        "resolution": {
          "enum": [
            "480p",
            "720p"
          ],
          "enumLabels": {
            "480p": {
              "en": "480p",
              "zh": "480p"
            },
            "720p": {
              "en": "720p",
              "zh": "720p"
            }
          },
          "description": {
            "en": "Output video resolution",
            "zh": "输出视频分辨率"
          }
        },
        "video_input": {
          "enum": [
            "none",
            "video"
          ],
          "enumLabels": {
            "none": {
              "en": "No reference video",
              "zh": "无参考视频"
            },
            "video": {
              "en": "With reference video",
              "zh": "有参考视频"
            }
          },
          "description": {
            "en": "Reference video input",
            "zh": "参考视频输入"
          }
        }
      },
      "examples": [
        {
          "label": "480p 5s",
          "facts": {
            "tokens": 48037.5,
            "resolution": "480p",
            "video_input": "none"
          }
        },
        {
          "label": "720p 5s",
          "facts": {
            "tokens": 108000,
            "resolution": "720p",
            "video_input": "none"
          }
        }
      ]
    },
    {
      "models": [
        "dreamina-seedance-2-0-fast-260128"
      ],
      "schema": {
        "tokens": {
          "type": "number",
          "unit": "token",
          "description": {
            "en": "Billing token unit price",
            "zh": "计费 Token 单价"
          }
        },
        "resolution": {
          "enum": [
            "480p",
            "720p"
          ],
          "enumLabels": {
            "480p": {
              "en": "480p",
              "zh": "480p"
            },
            "720p": {
              "en": "720p",
              "zh": "720p"
            }
          },
          "description": {
            "en": "Output video resolution",
            "zh": "输出视频分辨率"
          }
        },
        "video_input": {
          "enum": [
            "none",
            "video"
          ],
          "enumLabels": {
            "none": {
              "en": "No reference video",
              "zh": "无参考视频"
            },
            "video": {
              "en": "With reference video",
              "zh": "有参考视频"
            }
          },
          "description": {
            "en": "Reference video input",
            "zh": "参考视频输入"
          }
        }
      },
      "examples": [
        {
          "label": "480p 5s",
          "facts": {
            "tokens": 48037.5,
            "resolution": "480p",
            "video_input": "none"
          }
        },
        {
          "label": "720p 5s",
          "facts": {
            "tokens": 108000,
            "resolution": "720p",
            "video_input": "none"
          }
        }
      ]
    },
    {
      "models": [
        "doubao-seedance-2-0-mini-260615"
      ],
      "schema": {
        "tokens": {
          "type": "number",
          "unit": "token",
          "description": {
            "en": "Billing token unit price",
            "zh": "计费 Token 单价"
          }
        },
        "resolution": {
          "enum": [
            "480p",
            "720p"
          ],
          "enumLabels": {
            "480p": {
              "en": "480p",
              "zh": "480p"
            },
            "720p": {
              "en": "720p",
              "zh": "720p"
            }
          },
          "description": {
            "en": "Output video resolution",
            "zh": "输出视频分辨率"
          }
        },
        "video_input": {
          "enum": [
            "none",
            "video"
          ],
          "enumLabels": {
            "none": {
              "en": "No reference video",
              "zh": "无参考视频"
            },
            "video": {
              "en": "With reference video",
              "zh": "有参考视频"
            }
          },
          "description": {
            "en": "Reference video input",
            "zh": "参考视频输入"
          }
        }
      },
      "examples": [
        {
          "label": "480p 5s",
          "facts": {
            "tokens": 48037.5,
            "resolution": "480p",
            "video_input": "none"
          }
        },
        {
          "label": "720p 5s",
          "facts": {
            "tokens": 108000,
            "resolution": "720p",
            "video_input": "none"
          }
        }
      ]
    },
    {
      "models": [
        "dreamina-seedance-2-0-mini-260615"
      ],
      "schema": {
        "tokens": {
          "type": "number",
          "unit": "token",
          "description": {
            "en": "Billing token unit price",
            "zh": "计费 Token 单价"
          }
        },
        "resolution": {
          "enum": [
            "480p",
            "720p"
          ],
          "enumLabels": {
            "480p": {
              "en": "480p",
              "zh": "480p"
            },
            "720p": {
              "en": "720p",
              "zh": "720p"
            }
          },
          "description": {
            "en": "Output video resolution",
            "zh": "输出视频分辨率"
          }
        },
        "video_input": {
          "enum": [
            "none",
            "video"
          ],
          "enumLabels": {
            "none": {
              "en": "No reference video",
              "zh": "无参考视频"
            },
            "video": {
              "en": "With reference video",
              "zh": "有参考视频"
            }
          },
          "description": {
            "en": "Reference video input",
            "zh": "参考视频输入"
          }
        }
      },
      "examples": [
        {
          "label": "480p 5s",
          "facts": {
            "tokens": 48037.5,
            "resolution": "480p",
            "video_input": "none"
          }
        },
        {
          "label": "720p 5s",
          "facts": {
            "tokens": 108000,
            "resolution": "720p",
            "video_input": "none"
          }
        }
      ]
    }
  ],
  "routes": [
    {
      "method": "POST",
      "path": "/api/v3/contents/generations/tasks",
      "type": "submit",
      "decode": "createTask",
      "render": "taskCreated"
    },
    {
      "method": "GET",
      "path": "/api/v3/contents/generations/tasks/:task_id",
      "type": "query",
      "render": "taskStatus"
    }
  ],
  "protocols": [
    {
      "name": "openai_video",
      "models": [
        "doubao-seedance-2-5-260628",
        "dreamina-seedance-2-5-260628",
        "doubao-seedance-2-5-flash-261115",
        "dreamina-seedance-2-5-flash-261115",
        "doubao-seedance-2-0-260128",
        "dreamina-seedance-2-0-260128",
        "doubao-seedance-2-0-fast-260128",
        "dreamina-seedance-2-0-fast-260128",
        "doubao-seedance-2-0-mini-260615",
        "dreamina-seedance-2-0-mini-260615"
      ]
    }
  ]
};
// </meta>

function trimmed(value) {
  return String(value || "").trim();
}

function isObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function hasVideo(content) {
  return Array.isArray(content) && content.some((item) => item && (item.type === "video_url" || Object.prototype.hasOwnProperty.call(item, "video_url")));
}

function profileOf(ctx) {
  for (const model of [ctx && ctx.upstreamModel, ctx && ctx.model].map(trimmed)) {
    if (Object.prototype.hasOwnProperty.call(VIDEO_MODELS, model)) return VIDEO_MODELS[model];
  }
  return DEFAULT_PROFILE;
}

function normalizeResolution(value) {
  const raw = trimmed(value).toLowerCase();
  if (ALL_RESOLUTIONS.includes(raw) || raw === "4k") return raw;
  const parts = raw.replace("*", "x").split("x");
  if (parts.length !== 2) return "";
  const max = Math.max(Number(parts[0]), Number(parts[1]));
  if (max >= 3840) return "4k";
  if (max >= 1920) return "1080p";
  if (max >= 1280) return "720p";
  return "480p";
}

// The tier the reservation is estimated at; tiers the model doesn't offer are
// refused before anything is reserved. No resolution reserves the model's
// highest tier; completion overlays the delivered one.
function videoResolution(ctx) {
  const req = ctx.requestBody || {};
  const body = req.vendorBody || req.metadata || {};
  const profile = profileOf(ctx);
  const resolution = normalizeResolution(body.resolution || req.size);
  if (!resolution) return profile.resolutions[profile.resolutions.length - 1];
  if (!profile.resolutions.includes(resolution))
    throw new Error(trimmed(ctx.model || ctx.upstreamModel) + " resolution must be one of " + profile.resolutions.join(", "));
  return resolution;
}

function resolutionMaxPixels(resolution) {
  if (resolution === "480p") return [854, 480];
  if (resolution === "1080p") return [1920, 1080];
  return [1280, 720];
}

function estimateTokens(seconds, resolution) {
  const dims = resolutionMaxPixels(resolution);
  return (seconds * dims[0] * dims[1] * 24) / 1024;
}

function draftTaskIds(content) {
  if (!Array.isArray(content)) return [];
  return content.filter((item) => item && item.type === "draft_task").map((item) => trimmed(item.draft_task && item.draft_task.id));
}

// The draft a final is made from: one of this user's tasks on this channel
// (the host resolved and pinned it). Clients hold this gateway's task id;
// HaryAI wants its own, which its last answer carries as id.
function originDraft(ctx, publicId) {
  const origin = (Array.isArray(ctx.originTasks) ? ctx.originTasks : []).find((task) => task && task.taskId === publicId);
  if (!origin) throw new Error("draft task " + publicId + " not found");
  const ark = isObject(origin.data) ? origin.data : {};
  if (ark.draft !== true) throw new Error("task " + publicId + " is not a draft");
  if (origin.status !== "SUCCESS" || !trimmed(ark.id)) throw new Error("draft task " + publicId + " has not succeeded");
  return { id: trimmed(ark.id), duration: Number(ark.duration) };
}

function checkDraft(ctx, body) {
  const ids = draftTaskIds(body.content);
  if (body.draft !== true && !ids.length) return;
  if (!profileOf(ctx).draft) throw new Error(trimmed(ctx.model || ctx.upstreamModel) + " has no draft mode");
  if (body.draft === true) {
    if (ids.length) throw new Error("a draft cannot be made from a draft_task");
    if (!body.resolution) body.resolution = "480p";
    if (normalizeResolution(body.resolution) !== "480p") throw new Error("a draft must be 480p");
    return;
  }
  if (body.content.length !== 1 || !ids[0]) throw new Error("content must be a single draft_task item");
}

function requestHeaders(ctx) {
  return { "Content-Type": "application/json", Accept: "application/json", Authorization: "Bearer " + ctx.apiKey };
}

function tasksUrl(ctx) {
  return ctx.baseUrl + "/api/v3/contents/generations/tasks";
}

// HaryAI's answer to a task query, as this gateway's clients get it: this
// gateway's task id and the client's model name in place of HaryAI's, and
// the video at this gateway's own download address. The last frame
// (return_last_frame) stays HaryAI's link.
function arkTask(task, artifacts) {
  const ark = isObject(task.data) ? task.data : {};
  const statusMap = { NOT_START: "queued", SUBMITTED: "queued", QUEUED: "queued", IN_PROGRESS: "running", SUCCESS: "succeeded", FAILURE: "failed" };
  const out = Object.assign({}, ark, {
    id: task.task_id,
    model: trimmed(task.properties && task.properties.origin_model_name) || trimmed(ark.model),
    status: statusMap[task.status] || "queued",
  });
  delete out.content;
  if (out.status === "succeeded") {
    const video = artifacts && artifacts.video;
    out.content = { video_url: video && trimmed(video.url) ? video.url : "" };
    const lastFrame = isObject(ark.content) ? trimmed(ark.content.last_frame_url) : "";
    if (lastFrame) out.content.last_frame_url = lastFrame;
  }
  if (out.status === "failed") {
    const error = isObject(ark.error) ? ark.error : {};
    out.error = { code: trimmed(error.code) || "InternalServiceError", message: trimmed(error.message) || task.fail_reason || "task failed" };
  }
  return out;
}

const ERROR_CODES = {
  400: "InvalidParameter",
  401: "AuthenticationError",
  403: "AccessDenied",
  404: "NotFound",
  429: "RateLimitExceeded",
  500: "InternalServiceError",
};

export const native = {
  // Ark's own body. A callback_url would reach HaryAI's task ids, which this
  // gateway never hands out; a draft_task names this gateway's task id,
  // which the host resolves and pins to the draft's channel.
  createTask: function (ctx) {
    if (!ctx.body || ctx.body.kind !== "json") throw new Error("JSON body required");
    const body = ctx.body.value;
    if (!isObject(body)) throw new Error("request body must be an object");
    const model = trimmed(body.model);
    if (!model) throw new Error("model is required");
    if (body.callback_url !== undefined && body.callback_url !== null) throw new Error("callback_url is not supported; query the task instead");
    if (!Array.isArray(body.content) || !body.content.some(isObject)) throw new Error("content is required");
    const hasReference = body.content.some((item) => isObject(item) && item.type !== "text");
    const intent = { kind: "submit", model: model, action: hasReference ? "image_to_video" : "text_to_video", requestBody: { model: model, vendorBody: body } };
    const draftIds = draftTaskIds(body.content).filter(Boolean);
    if (draftIds.length) intent.originTaskIds = draftIds;
    return intent;
  },
  taskCreated: function (ctx, task) {
    return { id: task.task_id };
  },
  taskStatus: function (ctx, task) {
    return arkTask(task, ctx.artifacts);
  },
  error: function (ctx, error) {
    return { error: { code: ERROR_CODES[error.httpStatus] || "InternalServiceError", message: error.message } };
  },
};

export function buildSubmitRequest(ctx) {
  const req = ctx.requestBody;
  videoResolution(ctx);
  let body;
  if (req.vendorBody) {
    body = Object.assign({}, req.vendorBody);
  } else {
    // OpenAI's video request mapped onto Ark's fields.
    const metadata = req.metadata || {};
    body = Object.assign({ content: [] }, metadata);
    const images = Array.isArray(req.images) ? req.images : [];
    const content = images.map((item) =>
      typeof item === "string"
        ? { type: "image_url", image_url: { url: item }, role: "reference_image" }
        : { type: "image_url", image_url: { url: item.url }, role: item.role });
    body.content = content.concat((Array.isArray(body.content) ? body.content : []).filter((item) => item && item.type !== "text"));
    if (trimmed(req.prompt) || !body.content.length) body.content.push({ type: "text", text: req.prompt || "" });
    const seconds = Number.parseInt(req.seconds || "", 10);
    if (seconds > 0 || seconds === -1) body.duration = seconds;
    if (!body.resolution && req.size) body.resolution = normalizeResolution(req.size);
  }
  body.model = ctx.upstreamModel || req.model;
  checkDraft(ctx, body);
  const draftIds = draftTaskIds(body.content);
  if (draftIds.length) body.content = [{ type: "draft_task", draft_task: { id: originDraft(ctx, draftIds[0]).id } }];
  return {
    url: tasksUrl(ctx),
    method: "POST",
    headers: requestHeaders(ctx),
    body: body,
    action: body.content.some((item) => isObject(item) && item.type !== "text") ? "image_to_video" : "text_to_video",
    rewriteModel: body.model,
  };
}

export function parseSubmitResponse(ctx, resp) {
  const id = resp.body && trimmed(resp.body.id);
  if (!id) {
    const error = resp.body && resp.body.error;
    throw new Error(error && error.message ? error.message : "task id is empty");
  }
  return { taskId: id, taskData: resp.body };
}

export function extractUsage(ctx) {
  const req = ctx.requestBody || {};
  const body = req.vendorBody || req.metadata || {};
  if (ctx.usagePurpose === "billing_ratios") return null;
  const profile = profileOf(ctx);
  // A missing duration or -1 (the model picks) reserves the longest one.
  const draftIds = draftTaskIds(body.content);
  const stated = draftIds.length ? originDraft(ctx, draftIds[0]).duration : req.seconds || req.duration || body.duration;
  let seconds = typeof stated === "number" || typeof stated === "string" ? Number(stated) : 0;
  if (!Number.isFinite(seconds) || seconds <= 0) seconds = profile.maxDuration;
  seconds = Math.min(seconds, 3600);
  // An unstated resolution is the one draft mode allows, else the highest.
  let resolution = draftIds.length ? "1080p" : body.draft === true ? "480p" : "";
  if (!resolution || body.resolution) resolution = videoResolution(ctx);
  const facts = { tokens: estimateTokens(seconds, resolution), resolution: resolution };
  if (profile.videoInput) facts.video_input = hasVideo(body.content) ? "video" : "none";
  return facts;
}

export function buildQueryRequest(ctx) {
  return { url: tasksUrl(ctx) + "/" + encodeURIComponent(ctx.taskId), method: "GET", headers: requestHeaders(ctx) };
}

export function parseTaskResult(ctx, body) {
  if (!isObject(body) || !trimmed(body.status)) return { status: "UNKNOWN", reason: "no task in the reply" };
  if (body.status === "succeeded") {
    const url = isObject(body.content) ? trimmed(body.content.video_url) : "";
    if (!url) return { status: "FAILURE", progress: "100%", reason: "succeeded without a video" };
    const result = { status: "SUCCESS", progress: "100%", url: url };
    const usage = body.usage || {};
    const completionTokens = Number(usage.completion_tokens || 0);
    const totalTokens = Number(usage.total_tokens || 0);
    if (Number.isFinite(completionTokens) && completionTokens > 0) result.completionTokens = completionTokens;
    if (Number.isFinite(totalTokens) && totalTokens > 0) result.totalTokens = totalTokens;
    return result;
  }
  if (body.status === "failed") {
    const error = isObject(body.error) ? body.error : {};
    return { status: "FAILURE", progress: "100%", reason: trimmed(error.message) || "failed" };
  }
  if (body.status === "queued") return { status: "QUEUED", progress: "10%" };
  if (body.status === "running") return { status: "IN_PROGRESS", progress: "50%" };
  return { status: "UNKNOWN", reason: "status " + body.status };
}

function videoUrl(task) {
  const ark = isObject(task && task.data) ? task.data : {};
  return isObject(ark.content) ? trimmed(ark.content.video_url) : "";
}

export function listArtifacts(task) {
  if (task.status !== "SUCCESS") return [];
  return videoUrl(task) ? [{ key: "video", type: "video", mimeType: "video/mp4" }] : [];
}

export function buildContentRequest(ctx) {
  const url = ctx.artifactKey === "video" ? videoUrl(ctx) : "";
  if (!url) throw new Error("artifact_not_found");
  // HaryAI's video link is signed and takes no key.
  return { url: url, method: ctx.clientRequest.method, credentialless: true };
}

export function extractUsageOnComplete(task, taskResult, body) {
  if (!isObject(body) || body.status !== "succeeded") return {};
  const facts = {};
  const usage = body.usage || {};
  let tokens = Number(usage.completion_tokens);
  if (!Number.isFinite(tokens) || tokens <= 0) tokens = Number(usage.total_tokens);
  if (Number.isFinite(tokens) && tokens > 0) facts.tokens = tokens;
  const resolution = normalizeResolution(body.resolution);
  if (profileOf(task).resolutions.includes(resolution)) facts.resolution = resolution;
  return facts;
}

// OpenAI's video object; the host serves the video at
// /v1/videos/{id}/content from listArtifacts.
function openaiVideo(task) {
  const statusMap = { NOT_START: "queued", SUBMITTED: "queued", QUEUED: "queued", IN_PROGRESS: "in_progress", SUCCESS: "completed", FAILURE: "failed" };
  const out = {
    id: task.task_id,
    object: "video",
    model: task.properties ? task.properties.origin_model_name || "" : "",
    status: statusMap[task.status] || "queued",
    progress: Number(String(task.progress || "0").replace("%", "")),
    created_at: task.created_at,
    completed_at: task.updated_at,
  };
  if (task.status === "FAILURE") {
    const ark = isObject(task.data) ? task.data : {};
    const error = isObject(ark.error) ? ark.error : {};
    out.error = { message: error.message || task.fail_reason || "task failed", code: error.code || "" };
  }
  return out;
}

const IMAGE_TYPES = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif", bmp: "image/bmp" };

// Uploaded files of an OpenAI video request: input_reference, and the
// first_frame / last_frame / image[] fields some clients send. Images go to
// HaryAI as data URLs (file placeholders the host fills in); reference videos
// and audio go only as URLs. Some clients repeat every image in an "images"
// field too, which is then ignored.
function uploadedImages(files) {
  const named = files.filter((f) => f.field !== "images");
  const chosen = named.length ? named : files;
  return chosen.map((f) => {
    const ext = String(f.filename || "").split(".").pop().toLowerCase();
    const mime = String(f.mimeType || "").startsWith("image/") ? f.mimeType : IMAGE_TYPES[ext];
    if (!mime) throw new Error("upload images only; send reference videos and audio as URLs in metadata.content");
    const role = f.field === "first_frame" || f.field === "last_frame" ? f.field : "reference_image";
    return { url: { __fileRef: f.ref, encoding: "dataUrl", mimeType: mime }, role: role };
  });
}

function openaiVideoRequest(req, uploads) {
  const seconds = req.seconds === undefined ? req.duration : req.seconds;
  if (seconds !== undefined && Number(seconds) !== -1 && (!Number.isFinite(Number(seconds)) || Number(seconds) <= 0 || Number(seconds) > 3600))
    throw new Error("seconds must be -1 or between 1 and 3600");
  const images = [];
  for (const value of [req.input_reference, req.image].concat(Array.isArray(req.images) ? req.images : [])) {
    if (typeof value === "string" && trimmed(value)) images.push(trimmed(value));
  }
  for (const role of ["first_frame", "last_frame"]) {
    if (typeof req[role] === "string" && trimmed(req[role])) images.push({ url: trimmed(req[role]), role: role });
  }
  const all = images.concat(uploads || []);
  const roles = all.map((item) => (typeof item === "string" ? "reference_image" : item.role));
  if (roles.includes("reference_image") && roles.some((r) => r !== "reference_image"))
    throw new Error("use a first and last frame or reference images, not both");
  const request = { prompt: trimmed(req.prompt), images: all };
  if (seconds !== undefined) request.seconds = Number(seconds);
  if (trimmed(req.size)) request.size = trimmed(req.size);
  if (isObject(req.metadata)) request.metadata = req.metadata;
  return request;
}

export const protocols = {
  openai_video: {
    decodeRequest: function (ctx) {
      let req;
      if (ctx.body && ctx.body.kind === "json") {
        if (!isObject(ctx.body.value)) throw new Error("JSON object required");
        req = ctx.body.value;
      } else if (ctx.body && ctx.body.kind === "multipart") {
        req = {};
        const fields = ctx.body.fields || {};
        for (const name of Object.keys(fields)) {
          if ((fields[name] || []).length > 1) throw new Error(name + " must be provided once");
          req[name] = fields[name][0];
        }
        if (req.metadata !== undefined) {
          try {
            req.metadata = JSON.parse(req.metadata);
          } catch (e) {
            throw new Error("metadata must be a JSON object string");
          }
        }
      } else {
        throw new Error("JSON or multipart body required");
      }
      const uploads = ctx.body.kind === "multipart" ? uploadedImages(ctx.body.files || []) : [];
      const request = Object.assign(openaiVideoRequest(req, uploads), { model: ctx.model });
      return { kind: "submit", model: ctx.model, action: request.images.length ? "image_to_video" : "text_to_video", requestBody: request };
    },
    render: function (ctx, task) {
      return openaiVideo(task);
    },
  },
};
