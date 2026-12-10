// HaryAI for New API: Seedance and HappyWan video from HaryAI
// (https://haryai.com) on a New API gateway. HaryAI answers each model in its
// vendor's own format: Seedance in Volcengine Ark's, HappyWan in Alibaba's
// (DashScope). The gateway's clients send that body (or OpenAI's video
// request) and get the vendor's task back; this driver passes the body
// through to https://api.haryai.com (/api/v3 for Ark, /api/v1 for DashScope)
// and reads the answer.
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
// Generated from HaryAI's catalog (11 video models a retail key can use).
// Ark's format: output resolutions, the longest duration in seconds, Draft
// mode, reference video.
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
// Alibaba's format (DashScope): output resolutions, the shortest and longest
// duration in seconds, references of each kind, and the seconds the
// reference videos (and the reference audio) may run together.
const DASHSCOPE_MODELS = {
  "happywan": {resolutions: ["480P", "720P", "1080P"], minDuration: 2, maxDuration: 45, refs: {reference_image: 50, reference_video: 10, reference_audio: 10}, refSeconds: 45},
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
    "en": "HaryAI's Seedance and HappyWan video in Ark's, Alibaba's and OpenAI's formats",
    "zh": "HaryAI 的 Seedance 和 HappyWan 视频，火山方舟、阿里云百炼和 OpenAI 接口"
  },
  "version": "1.2.0",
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
    "dreamina-seedance-2-0-mini-260615",
    "happywan"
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
    },
    {
      "models": [
        "happywan"
      ],
      "schema": {
        "seconds": {
          "type": "number",
          "unit": "second",
          "description": {
            "en": "Video generation unit price",
            "zh": "视频生成单价"
          }
        },
        "resolution": {
          "enum": [
            "480P",
            "720P",
            "1080P"
          ],
          "enumLabels": {
            "480P": {
              "en": "480P",
              "zh": "480P"
            },
            "720P": {
              "en": "720P",
              "zh": "720P"
            },
            "1080P": {
              "en": "1080P",
              "zh": "1080P"
            }
          },
          "description": {
            "en": "Output video resolution",
            "zh": "输出视频分辨率"
          }
        }
      },
      "examples": [
        {
          "label": "480P 5s",
          "facts": {
            "seconds": 5,
            "resolution": "480P"
          }
        },
        {
          "label": "720P 5s",
          "facts": {
            "seconds": 5,
            "resolution": "720P"
          }
        },
        {
          "label": "1080P 5s",
          "facts": {
            "seconds": 5,
            "resolution": "1080P"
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
    },
    {
      "method": "POST",
      "path": "/api/v1/services/aigc/video-generation/video-synthesis",
      "type": "submit",
      "decode": "createVideoTask",
      "render": "videoTaskCreated"
    },
    {
      "method": "GET",
      "path": "/api/v1/tasks/:task_id",
      "type": "query",
      "render": "videoTaskStatus"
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
        "dreamina-seedance-2-0-mini-260615",
        "happywan"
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

// ── HappyWan, in Alibaba's format (DashScope) ──────────────────────────────
// Clients send DashScope's body to the video-synthesis path (or OpenAI's video
// request) and poll /api/v1/tasks/{task_id}; HaryAI serves the same paths,
// checks the same limits and answers in DashScope's shape. The request is
// checked here first, so a request HaryAI would refuse is refused before
// anything is reserved.

const DASHSCOPE_SUBMIT_PATH = "/api/v1/services/aigc/video-generation/video-synthesis";
const DASHSCOPE_PATH = /\/api\/v1\/(services|tasks)\//;
const DASHSCOPE_RATIOS = ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9", "adaptive"];
const DASHSCOPE_TASK_TYPES = ["auto", "reference", "edit", "extend"];
const DASHSCOPE_ERROR_CODES = {
  400: "InvalidParameter",
  401: "InvalidApiKey",
  403: "AccessDenied",
  404: "NotFound",
  409: "Conflict",
  413: "BadRequest.TooLarge",
  429: "Throttling",
  503: "ServiceUnavailable",
};

function dashscopeProfile(model) {
  const name = trimmed(model);
  return Object.prototype.hasOwnProperty.call(DASHSCOPE_MODELS, name) ? DASHSCOPE_MODELS[name] : null;
}

// The DashScope model a request or task runs: the upstream name (a channel's
// model mapping) first, then the client's.
function dashscopeModelOf(ctx) {
  for (const model of [ctx && ctx.upstreamModel, ctx && ctx.model]) {
    if (dashscopeProfile(model)) return trimmed(model);
  }
  return "";
}

// A DashScope reply (a created task or a task query) carries an output
// object; Ark's carries status and content.
function isDashScopeData(data) {
  return isObject(data) && isObject(data.output);
}

// Whether the request runs in DashScope's format. A body decoded for one
// format never reaches the other's model (a channel mapping one onto the
// other): such a request is refused.
function isDashScopeRequest(ctx) {
  const req = ctx.requestBody || {};
  const model = dashscopeModelOf(ctx);
  const named = trimmed(ctx.upstreamModel || ctx.model || req.model);
  if (model && req.vendorBody) throw new Error(model + " takes Alibaba's format: POST " + DASHSCOPE_SUBMIT_PATH);
  if (!model && req.format === "dashscope") throw new Error(named + " takes Volcengine Ark's format: POST /api/v3/contents/generations/tasks");
  return Boolean(model);
}

function headerValue(ctx, name) {
  const headers = (ctx && ctx.requestHeaders) || {};
  const wanted = name.toLowerCase();
  for (const key of Object.keys(headers)) {
    if (key.toLowerCase() === wanted) return trimmed(headers[key]);
  }
  return "";
}

function objectValue(value, name) {
  if (value === undefined || value === null) return {};
  if (typeof value !== "object" || Array.isArray(value)) throw new Error(name + " must be an object");
  return value;
}

function dashscopeResolution(value) {
  let resolution = trimmed(value).toUpperCase();
  if (!resolution) return "";
  if (!resolution.endsWith("P")) resolution += "P";
  return resolution;
}

// OpenAI's size, any WIDTHxHEIGHT: the tier from the short side (1000 and up
// 1080P, 640 and up 720P, else 480P) and the nearest of the model's ratios.
const DASHSCOPE_SIZE_RATIOS = { "16:9": 16 / 9, "9:16": 9 / 16, "1:1": 1, "4:3": 4 / 3, "3:4": 3 / 4, "21:9": 21 / 9 };
function dashscopeSize(value) {
  const size = trimmed(value).replace(/x/i, "*");
  if (!size.includes("*")) return { resolution: dashscopeResolution(size) };
  const parts = size.split("*").map(Number);
  if (parts.length !== 2 || !(parts[0] > 0) || !(parts[1] > 0)) throw new Error("invalid size: " + size);
  const short = Math.min(parts[0], parts[1]);
  const actual = parts[0] / parts[1];
  let ratio = "16:9";
  for (const name of Object.keys(DASHSCOPE_SIZE_RATIOS)) {
    if (Math.abs(Math.log(DASHSCOPE_SIZE_RATIOS[name] / actual)) < Math.abs(Math.log(DASHSCOPE_SIZE_RATIOS[ratio] / actual))) ratio = name;
  }
  return { resolution: short >= 1000 ? "1080P" : short >= 640 ? "720P" : "480P", ratio: ratio };
}

function firstImage(req) {
  if (trimmed(req.image)) return trimmed(req.image);
  for (const image of req.images || []) if (trimmed(image)) return trimmed(image);
  return trimmed(req.input_reference);
}

function secondImage(req) {
  let count = 0;
  for (const image of req.images || []) {
    if (!trimmed(image)) continue;
    count++;
    if (count === 2) return trimmed(image);
  }
  return "";
}

function dashscopeAction(req) {
  const input = objectValue((req.metadata || {}).input, "metadata.input");
  for (const source of [req, input]) {
    if (
      firstImage(source) ||
      trimmed(source.img_url) ||
      trimmed(source.image_url) ||
      trimmed(source.first_frame_url) ||
      (Array.isArray(source.media) && source.media.length)
    )
      return "image_to_video";
  }
  return "text_to_video";
}

// Decoders fold the "-1 = the model picks the length" duration, wherever the
// client put it, into one marker; the body sends -1 and the hold is the
// model's longest clip.
function dashscopeNormalize(value) {
  const req = Object.assign({}, value);
  const metadata = objectValue(req.metadata, "metadata");
  const parameters = Object.assign({}, objectValue(metadata.parameters, "metadata.parameters"));
  if (req.metadata !== undefined) {
    req.metadata = Object.assign({}, metadata, { parameters: parameters });
    objectValue(metadata.input, "metadata.input");
  }
  const duration = parameters.duration ?? req.duration ?? req.seconds ?? (req.auto_duration === true ? -1 : undefined);
  for (const key of ["duration", "seconds"]) {
    if (Number(req[key]) === -1) delete req[key];
  }
  if (Number(parameters.duration) === -1) delete parameters.duration;
  if (Number(duration) === -1) {
    req.auto_duration = true;
    delete req.duration;
    delete req.seconds;
  } else delete req.auto_duration;
  if (req.resolution != null) req.resolution = dashscopeResolution(req.resolution);
  if (parameters.resolution != null) parameters.resolution = dashscopeResolution(parameters.resolution);
  req.format = "dashscope";
  return req;
}

// The body HaryAI gets: {model, input, parameters}, as Alibaba documents it.
function dashscopeBody(ctx) {
  const req = ctx.requestBody || {};
  const model = dashscopeModelOf(ctx);
  const profile = dashscopeProfile(model);
  if (!profile) throw new Error("unsupported model: " + trimmed(ctx.upstreamModel || ctx.model));
  const metadata = objectValue(req.metadata, "metadata");
  if (metadata.model !== undefined && metadata.model !== model && metadata.model !== req.model) throw new Error("can't change model with metadata");
  const input = {};
  for (const key of ["prompt", "negative_prompt", "img_url", "image_url", "first_frame_url", "last_frame_url", "audio_url", "template", "media"]) {
    if (req[key] !== undefined) input[key] = req[key];
  }
  const image = firstImage(req);
  if (image && input.img_url === undefined) input.img_url = image;
  Object.assign(input, objectValue(metadata.input, "metadata.input"));
  const nativeParameters = objectValue(metadata.parameters, "metadata.parameters");
  // HappyWan doesn't rewrite prompts: prompt_extend is never sent.
  const parameters = {};
  for (const key of ["resolution", "ratio", "watermark", "audio", "seed", "shot_type"]) {
    if (req[key] !== undefined) parameters[key] = req[key];
  }
  Object.assign(parameters, nativeParameters);
  delete parameters.prompt_extend;
  if (parameters.reference_task_type != null && !DASHSCOPE_TASK_TYPES.includes(parameters.reference_task_type))
    throw new Error(model + " reference_task_type must be one of " + DASHSCOPE_TASK_TYPES.join(", "));
  for (const key of ["watermark", "audio"]) {
    if (parameters[key] != null && typeof parameters[key] !== "boolean") throw new Error(key + " must be a boolean");
  }
  if (parameters.seed != null && (!Number.isInteger(parameters.seed) || parameters.seed < -1 || parameters.seed > 2147483647))
    throw new Error("seed must be an integer between -1 and 2147483647");

  const sizeValue = nativeParameters.size ?? req.size;
  const size = sizeValue == null || sizeValue === "" ? {} : dashscopeSize(sizeValue);
  const resolution = dashscopeResolution(parameters.resolution ?? size.resolution ?? profile.resolutions[profile.resolutions.length - 1]);
  const ratio = parameters.ratio ?? size.ratio ?? "adaptive";
  if (!profile.resolutions.includes(resolution)) throw new Error(model + " resolution must be one of " + profile.resolutions.join(", "));
  if (!DASHSCOPE_RATIOS.includes(ratio)) throw new Error(model + " ratio must be one of " + DASHSCOPE_RATIOS.join(", "));
  parameters.resolution = resolution;
  parameters.ratio = ratio;
  delete parameters.size;

  let rawDuration = nativeParameters.duration ?? (req.auto_duration === true ? -1 : (req.duration ?? req.seconds));
  // An edit is as long as its input video: duration -1 only.
  if (parameters.reference_task_type === "edit") {
    if (rawDuration == null) rawDuration = -1;
    else if (Number(rawDuration) !== -1) throw new Error(model + " edit takes duration -1: the output is as long as the input video");
  }
  if (rawDuration != null && ((typeof rawDuration !== "number" && typeof rawDuration !== "string") || String(rawDuration).trim() === ""))
    throw new Error("duration must be a number");
  const duration = rawDuration == null ? 5 : Number(rawDuration);
  if (duration !== -1 && (!Number.isInteger(duration) || duration < profile.minDuration || duration > profile.maxDuration))
    throw new Error(model + " duration must be -1 or an integer between " + profile.minDuration + " and " + profile.maxDuration);
  parameters.duration = duration;

  if (input.media !== undefined && !Array.isArray(input.media)) throw new Error("input.media must be an array");
  if (!input.media || input.media.length === 0) {
    input.media = [];
    const first = trimmed(input.first_frame_url) || trimmed(input.img_url) || firstImage(req);
    const last = trimmed(input.last_frame_url) || secondImage(req);
    if (first) input.media.push({ type: "first_frame", url: first });
    if (last) input.media.push({ type: "last_frame", url: last });
    if (trimmed(input.audio_url)) input.media.push({ type: "reference_audio", url: input.audio_url });
  }
  const counts = {};
  const limits = Object.assign({ first_frame: 1, last_frame: 1 }, profile.refs);
  for (const media of input.media) {
    if (!isObject(media) || !Object.prototype.hasOwnProperty.call(limits, media.type) || !trimmed(media.url)) throw new Error("invalid input.media type or url");
    counts[media.type] = (counts[media.type] || 0) + 1;
    if (counts[media.type] > limits[media.type]) throw new Error("too many input.media entries for " + media.type);
  }
  const frames = counts.first_frame || counts.last_frame;
  const references = counts.reference_image || counts.reference_video || counts.reference_audio;
  if ((frames && references) || (counts.last_frame && !counts.first_frame)) throw new Error("unsupported " + model + " input.media combination");
  if (!trimmed(input.prompt)) throw new Error(model + " requires a prompt");
  if (!input.media.length) delete input.media;
  delete input.img_url;
  delete input.first_frame_url;
  delete input.last_frame_url;
  delete input.audio_url;
  return { model: model, input: input, parameters: parameters };
}

// The client's X-DashScope-OssResourceResolve lets Alibaba read its oss://
// uploads; no other DashScope header is the client's to set.
function dashscopeHeaders(ctx, asynchronous) {
  const headers = { "Content-Type": "application/json", Accept: "application/json", Authorization: "Bearer " + ctx.apiKey };
  if (asynchronous) headers["X-DashScope-Async"] = "enable";
  if (headerValue(ctx, "X-DashScope-OssResourceResolve") === "enable") headers["X-DashScope-OssResourceResolve"] = "enable";
  return headers;
}

function dashscopeSubmit(ctx) {
  const body = dashscopeBody(ctx);
  return {
    url: ctx.baseUrl + DASHSCOPE_SUBMIT_PATH,
    method: "POST",
    headers: dashscopeHeaders(ctx, true),
    body: body,
    action: dashscopeAction(body.input),
    rewriteModel: body.model,
  };
}

function dashscopeSubmitted(resp) {
  const body = isObject(resp.body) ? resp.body : {};
  if (body.code) throw new Error(body.code + ": " + (body.message || ""));
  if (isObject(body.error) && body.error.message) throw new Error(body.error.message);
  const id = isObject(body.output) ? trimmed(body.output.task_id) : "";
  if (!id) throw new Error("task_id is empty");
  return { taskId: id, taskData: body };
}

// The hold: the stated output (the longest for -1) plus, with a reference
// video, the longest the reference videos may run; completion bills the
// seconds HaryAI reports.
function dashscopeUsage(ctx) {
  const body = dashscopeBody(ctx);
  const profile = dashscopeProfile(body.model);
  const hasReferenceVideo = (body.input.media || []).some((media) => media.type === "reference_video");
  const output = body.parameters.duration === -1 ? profile.maxDuration : body.parameters.duration;
  const seconds = output + (hasReferenceVideo ? profile.refSeconds : 0);
  if (ctx.usagePurpose === "billing_ratios") return { seconds: seconds };
  return { seconds: seconds, resolution: body.parameters.resolution };
}

// Input and output video seconds and the output resolution, as HaryAI
// reports them; without both durations the hold stands.
function dashscopeUsageOnComplete(body) {
  const output = body.output || {};
  const usage = isObject(body.usage) ? body.usage : {};
  const facts = {};
  const inputSeconds = usage.input_video_duration;
  const outputSeconds = usage.output_video_duration ?? usage.duration;
  if (inputSeconds != null && outputSeconds != null) {
    if (typeof inputSeconds !== "number" || !Number.isFinite(inputSeconds) || inputSeconds < 0) facts.seconds = inputSeconds;
    else if (typeof outputSeconds !== "number" || !Number.isFinite(outputSeconds) || outputSeconds < 0) facts.seconds = outputSeconds;
    else facts.seconds = inputSeconds + outputSeconds;
  }
  const resolution = usage.SR ?? output.resolution;
  if (resolution != null) facts.resolution = dashscopeResolution(resolution);
  return facts;
}

function dashscopeQuery(ctx) {
  return { url: ctx.baseUrl + "/api/v1/tasks/" + encodeURIComponent(ctx.taskId), method: "GET", headers: { Accept: "application/json", Authorization: "Bearer " + ctx.apiKey } };
}

function dashscopeVideoUrl(data) {
  const output = isObject(data) && isObject(data.output) ? data.output : {};
  return trimmed(output.video_url) || trimmed(isObject(output.results) ? output.results.video_url : "");
}

function dashscopeResult(body) {
  const output = body.output;
  const status = output.task_status;
  if (status === "PENDING") return { status: "QUEUED", progress: "10%" };
  if (status === "RUNNING") return { status: "IN_PROGRESS", progress: "50%" };
  if (status === "SUCCEEDED") {
    const url = dashscopeVideoUrl(body);
    if (!url) return { status: "FAILURE", progress: "100%", reason: "succeeded without a video" };
    return { status: "SUCCESS", progress: "100%", url: url };
  }
  if (["FAILED", "CANCELED", "UNKNOWN"].includes(status)) {
    let reason = trimmed(body.message);
    if (!reason && (output.code || output.message)) reason = [trimmed(output.code), trimmed(output.message)].filter(Boolean).join(": ");
    return { status: "FAILURE", progress: "100%", reason: reason || "task failed" };
  }
  return { status: "UNKNOWN", reason: "status " + String(status || "") };
}

// HaryAI's last task reply, as this gateway's clients get it: this gateway's
// task id, and a finished video at this gateway's own download address. A
// task the gateway failed while HaryAI still reported it running shows FAILED.
function dashscopeTask(task, artifacts) {
  const data = isObject(task.data) ? task.data : {};
  const output = Object.assign({}, isObject(data.output) ? data.output : {}, { task_id: task.task_id });
  if (!output.task_status) output.task_status = "PENDING";
  const video = artifacts && artifacts.video;
  if (task.status === "SUCCESS" && video && trimmed(video.url)) output.video_url = video.url;
  if (task.status === "FAILURE" && !["FAILED", "CANCELED", "UNKNOWN"].includes(output.task_status)) {
    output.task_status = "FAILED";
    output.code = "InternalError";
    output.message = task.fail_reason || "task failed";
  }
  return Object.assign({}, data, { request_id: task.task_id, output: output });
}

// DashScope answers a task it does not have with status UNKNOWN.
function dashscopeError(ctx, error) {
  if (error.httpStatus === 404 && ctx.params && ctx.params.task_id)
    return { __status: 200, __body: { request_id: error.requestId || "", output: { task_id: ctx.params.task_id, task_status: "UNKNOWN" } } };
  return { code: DASHSCOPE_ERROR_CODES[error.httpStatus] || "InternalError", message: error.message, request_id: error.requestId || "" };
}

function dashscopeNativeIntent(ctx) {
  if (!ctx.body || ctx.body.kind !== "json" || !isObject(ctx.body.value)) throw new Error("JSON object required");
  const req = ctx.body.value;
  const input = objectValue(req.input, "input");
  const parameters = objectValue(req.parameters, "parameters");
  const model = trimmed(req.model);
  if (!model) throw new Error("model is required");
  if (Object.prototype.hasOwnProperty.call(VIDEO_MODELS, model)) throw new Error(model + " takes Volcengine Ark's format: POST /api/v3/contents/generations/tasks");
  const requestBody = { model: model, metadata: { input: input, parameters: parameters } };
  if (input.prompt !== undefined) requestBody.prompt = input.prompt;
  const image = input.img_url || input.image_url || input.first_frame_url;
  if (image !== undefined) requestBody.image = image;
  return { kind: "submit", model: model, action: dashscopeAction(requestBody), requestBody: dashscopeNormalize(requestBody) };
}

// OpenAI's video request for a DashScope model: Alibaba's fields in
// metadata.input and metadata.parameters, references as URLs.
function dashscopeOpenAIIntent(ctx) {
  let req;
  if (ctx.body && ctx.body.kind === "json") req = ctx.body.value;
  else if (ctx.body && ctx.body.kind === "multipart") {
    if ((ctx.body.files || []).length) throw new Error(dashscopeModelOf(ctx) + " takes references as URLs: put them in metadata.input.media");
    const fields = ctx.body.fields || {};
    req = {};
    for (const name of Object.keys(fields)) {
      if (name === "images") {
        req.images = fields[name] || [];
        continue;
      }
      if ((fields[name] || []).length > 1) throw new Error(name + " must be provided once");
      req[name] = fields[name][0];
    }
    if (req.metadata !== undefined) {
      let parsed;
      try {
        parsed = JSON.parse(req.metadata);
      } catch (e) {
        throw new Error("metadata must be a JSON object string");
      }
      if (!isObject(parsed)) throw new Error("metadata must be a JSON object string");
      req.metadata = parsed;
    }
    if (req.seconds !== undefined) req.seconds = Number(req.seconds);
    else if (req.duration !== undefined) req.seconds = Number(req.duration);
    if (req.duration !== undefined) req.duration = Number(req.duration);
    if (req.seed !== undefined) req.seed = Number(req.seed);
    for (const key of ["prompt_extend", "watermark", "audio", "auto_duration"]) {
      if (req[key] === undefined) continue;
      if (req[key] !== "true" && req[key] !== "false") throw new Error(key + " must be true or false");
      req[key] = req[key] === "true";
    }
  } else throw new Error("JSON or multipart body required");
  if (!isObject(req)) throw new Error("request body must be an object");
  if (req.images !== undefined && !Array.isArray(req.images)) throw new Error("images must be an array");
  const requestBody = dashscopeNormalize(Object.assign({}, req, { model: ctx.model }));
  return { kind: "submit", model: ctx.model, action: dashscopeAction(requestBody), requestBody: requestBody };
}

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
    if (dashscopeProfile(model)) throw new Error(model + " takes Alibaba's format: POST " + DASHSCOPE_SUBMIT_PATH);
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
  // Alibaba's own body (DashScope), checked by buildSubmitRequest.
  createVideoTask: function (ctx) {
    return dashscopeNativeIntent(ctx);
  },
  videoTaskCreated: function (ctx, task) {
    const output = isObject(task.data) && isObject(task.data.output) ? task.data.output : {};
    return { request_id: task.task_id, output: { task_id: task.task_id, task_status: trimmed(output.task_status) || "PENDING" } };
  },
  videoTaskStatus: function (ctx, task) {
    return dashscopeTask(task, ctx.artifacts);
  },
  error: function (ctx, error) {
    if (DASHSCOPE_PATH.test(trimmed(ctx && ctx.path))) return dashscopeError(ctx, error);
    return { error: { code: ERROR_CODES[error.httpStatus] || "InternalServiceError", message: error.message } };
  },
};

export function buildSubmitRequest(ctx) {
  if (isDashScopeRequest(ctx)) return dashscopeSubmit(ctx);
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
  if (dashscopeModelOf(ctx)) return dashscopeSubmitted(resp);
  const id = resp.body && trimmed(resp.body.id);
  if (!id) {
    const error = resp.body && resp.body.error;
    throw new Error(error && error.message ? error.message : "task id is empty");
  }
  return { taskId: id, taskData: resp.body };
}

export function extractUsage(ctx) {
  if (isDashScopeRequest(ctx)) return dashscopeUsage(ctx);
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
  if (dashscopeModelOf(ctx) || isDashScopeData(ctx.data)) return dashscopeQuery(ctx);
  return { url: tasksUrl(ctx) + "/" + encodeURIComponent(ctx.taskId), method: "GET", headers: requestHeaders(ctx) };
}

export function parseTaskResult(ctx, body) {
  if (isDashScopeData(body)) return dashscopeResult(body);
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
  if (isDashScopeData(task.data)) return dashscopeVideoUrl(task.data) ? [{ key: "video", type: "video", mimeType: "video/mp4" }] : [];
  return videoUrl(task) ? [{ key: "video", type: "video", mimeType: "video/mp4" }] : [];
}

export function buildContentRequest(ctx) {
  const url = ctx.artifactKey !== "video" ? "" : isDashScopeData(ctx.data) ? dashscopeVideoUrl(ctx.data) : videoUrl(ctx);
  if (!url) throw new Error("artifact_not_found");
  // HaryAI's video link is signed and takes no key.
  return { url: url, method: ctx.clientRequest.method, credentialless: true };
}

export function extractUsageOnComplete(task, taskResult, body) {
  if (isDashScopeData(body)) return dashscopeUsageOnComplete(body);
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
      if (dashscopeModelOf(ctx)) return dashscopeOpenAIIntent(ctx);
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
      const out = openaiVideo(task);
      // Alibaba's failed task names its error in output.code and output.message.
      const output = isDashScopeData(task.data) ? task.data.output : null;
      if (out.error && output && (trimmed(output.code) || trimmed(output.message)))
        out.error = { message: trimmed(output.message) || out.error.message, code: trimmed(output.code) };
      return out;
    },
  },
};
