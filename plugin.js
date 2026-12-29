// HaryAI for New API: Seedance, HappyWan and Wan video and Seed Audio from HaryAI
// (https://haryai.com) on a New API gateway. HaryAI answers each model in its
// vendor's own format: Seedance in Volcengine Ark's task API, Seed Audio in
// Ark's synchronous one, HappyWan in Alibaba's (DashScope). The gateway's
// clients send that body and get the vendor's answer back; this driver
// passes the body through to https://api.haryai.com (/api/v3 for Ark,
// /api/v1 for DashScope) and reads the answer.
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
// Generated from HaryAI's catalog (19 video models a retail key can use).
// Ark's format: output resolutions, the longest duration in seconds, Draft
// mode, reference video.
const VIDEO_MODELS = {
  "doubao-seedance-2-6-261215": {resolutions: ["720p", "1080p"], maxDuration: 30, videoInput: true},
  "dreamina-seedance-2-6-261215": {resolutions: ["720p", "1080p"], maxDuration: 30, videoInput: true},
  "doubao-seedance-2-6-flash-261215": {resolutions: ["480p", "720p", "1080p"], maxDuration: 30, videoInput: true},
  "dreamina-seedance-2-6-flash-261215": {resolutions: ["480p", "720p", "1080p"], maxDuration: 30, videoInput: true},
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
  "kling-4.5-preview-cn": {resolutions: ["480p", "1080p"], maxDuration: 45, kling: true, minDuration: 3, draft: true},
  "kling-4.5-preview": {resolutions: ["480p", "1080p"], maxDuration: 45, kling: true, minDuration: 3, draft: true},
};
// Alibaba's format (DashScope): output resolutions, the shortest and longest
// duration in seconds, references of each kind, and the seconds the
// reference videos (and the reference audio) may run together; the
// parameters only it takes, its section in HaryAI's docs, and the most its
// reference video and output run together.
const DASHSCOPE_MODELS = {
  "happywan": {resolutions: ["480P", "720P", "1080P"], minDuration: 2, maxDuration: 45, refs: {reference_image: 50, reference_video: 10, reference_audio: 10}, refSeconds: 45, parameters: ["reference_task_type", "return_last_frame", "output_format"], docs: "happywan"},
  "happywan-unlock": {resolutions: ["480P", "720P", "1080P"], minDuration: 2, maxDuration: 45, refs: {reference_image: 50, reference_video: 10, reference_audio: 10}, refSeconds: 45, parameters: ["reference_task_type", "return_last_frame", "output_format"], docs: "happywan"},
  "wan3.0-video": {resolutions: ["480P", "720P", "1080P"], minDuration: 2, maxDuration: 30, refs: {reference_image: 10, reference_video: 5, reference_audio: 5}, refSeconds: 15, parameters: ["seed", "prompt_extend"], docs: "wan-3-0", totalSeconds: 30},
};
// Seed Audio (Ark's synchronous format): the longest output in seconds (a
// separation: per track), references, the most tracks of a separation.
const AUDIO_MODELS = {
  "doubao-seed-audio-1-5-261128": {maxSeconds: 360, refs: {audio: 6, image: 1, video: 1}, tracks: 6},
  "dola-seed-audio-1-5-261128": {maxSeconds: 360, refs: {audio: 6, image: 1, video: 1}, tracks: 6},
};
// The languages a video is dubbed into (dubbing_config.target_language).
const DUBBING_LANGUAGES = ["zh", "en", "ja", "ko", "de", "fr", "pt-BR", "pt-PT", "es-ES", "es-MX", "it", "ru", "nl", "pl", "tr", "sv", "ar", "th", "id", "vi", "ms", "fil", "fi", "da", "no", "cs", "hu", "el", "ro", "hi"];
// </models>

const ALL_RESOLUTIONS = ["480p", "720p", "1080p"];
const DEFAULT_PROFILE = { resolutions: ALL_RESOLUTIONS, maxDuration: 30, videoInput: true };

// <meta>
export const meta = {
  "apiVersion": 1,
  "key": "sunsiyuan_haryai",
  "name": "HaryAI",
  "description": {
    "en": "HaryAI's video and audio models in Ark's and Alibaba's formats",
    "zh": "HaryAI 的视频和音频模型，火山方舟和阿里云百炼接口"
  },
  "version": "1.4.7",
  "author": {
    "name": "HaryAI",
    "url": "https://haryai.com"
  },
  "website": "https://haryai.com/en/docs/new-api",
  "models": [
    "doubao-seedance-2-6-261215",
    "dreamina-seedance-2-6-261215",
    "doubao-seedance-2-6-flash-261215",
    "dreamina-seedance-2-6-flash-261215",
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
    "kling-4.5-preview-cn",
    "kling-4.5-preview",
    "happywan",
    "happywan-unlock",
    "wan3.0-video",
    "doubao-seed-audio-1-5-261128",
    "dola-seed-audio-1-5-261128"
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
        "doubao-seedance-2-6-261215"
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
            "720p",
            "1080p"
          ],
          "enumLabels": {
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
        "dreamina-seedance-2-6-261215"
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
            "720p",
            "1080p"
          ],
          "enumLabels": {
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
        "doubao-seedance-2-6-flash-261215"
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
        "dreamina-seedance-2-6-flash-261215"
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
        "kling-4.5-preview-cn"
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
            "1080P"
          ],
          "enumLabels": {
            "480P": {
              "en": "480P",
              "zh": "480P"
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
          "label": "1080P 5s",
          "facts": {
            "seconds": 5,
            "resolution": "1080P"
          }
        }
      ]
    },
    {
      "models": [
        "kling-4.5-preview"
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
            "1080P"
          ],
          "enumLabels": {
            "480P": {
              "en": "480P",
              "zh": "480P"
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
          "label": "1080P 5s",
          "facts": {
            "seconds": 5,
            "resolution": "1080P"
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
    },
    {
      "models": [
        "happywan-unlock"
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
    },
    {
      "models": [
        "wan3.0-video"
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
    },
    {
      "models": [
        "doubao-seed-audio-1-5-261128",
        "dola-seed-audio-1-5-261128"
      ],
      "schema": {
        "seconds": {
          "type": "number",
          "unit": "second",
          "description": {
            "en": "Audio generation unit price",
            "zh": "音频生成单价"
          }
        },
        "task": {
          "enum": [
            "t2a",
            "reference",
            "reference_video",
            "dubbing",
            "separate"
          ],
          "enumLabels": {
            "t2a": {
              "en": "Text to audio",
              "zh": "文生音频"
            },
            "reference": {
              "en": "From reference audio or an image",
              "zh": "参考音频或图片"
            },
            "reference_video": {
              "en": "From a reference video",
              "zh": "参考视频"
            },
            "dubbing": {
              "en": "Video translation and dubbing",
              "zh": "视频翻译配音"
            },
            "separate": {
              "en": "Track separation",
              "zh": "音轨分离"
            }
          },
          "description": {
            "en": "Task",
            "zh": "任务"
          }
        }
      },
      "examples": [
        {
          "label": "t2a 30s",
          "facts": {
            "seconds": 30,
            "task": "t2a"
          }
        },
        {
          "label": "dubbing 60s",
          "facts": {
            "seconds": 60,
            "task": "dubbing"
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
    },
    {
      "method": "POST",
      "path": "/api/v3/contents/generations",
      "type": "submit",
      "models": [
        "doubao-seed-audio-1-5-261128",
        "dola-seed-audio-1-5-261128"
      ],
      "decode": "createAudio",
      "render": "audioCreated",
      "retainResult": false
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
  const body = req.vendorBody || {};
  const profile = profileOf(ctx);
  const resolution = normalizeResolution(body.resolution);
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

// ── HappyWan and Wan, in Alibaba's format (DashScope) ──────────────────────
// Clients send DashScope's body to the video-synthesis path and poll
// /api/v1/tasks/{task_id}; HaryAI serves the same paths, checks the same
// limits and answers in DashScope's shape. The request is checked here first,
// so a request HaryAI would refuse is refused before anything is reserved.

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

// Whether the request runs in DashScope's format. Each model takes only its
// vendor's own body, decoded on that vendor's route: a body decoded for the
// other format (a channel mapping one onto the other) or a request from
// another route (the host's /v1/video/generations) is refused.
function isDashScopeRequest(ctx) {
  const req = ctx.requestBody || {};
  const model = dashscopeModelOf(ctx);
  const named = trimmed(ctx.upstreamModel || ctx.model || req.model);
  if (model && req.format !== "dashscope") throw new Error(model + " takes Alibaba's format: POST " + DASHSCOPE_SUBMIT_PATH);
  if (!model && !req.vendorBody) throw new Error(named + " takes Volcengine Ark's format: POST /api/v3/contents/generations/tasks");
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

// Alibaba's size, WIDTH*HEIGHT (or WIDTHxHEIGHT): the tier from the short
// side (1000 and up 1080P, 640 and up 720P, else 480P) and the nearest of the
// model's ratios.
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

function dashscopeAction(req) {
  const input = objectValue((req.metadata || {}).input, "metadata.input");
  for (const source of [req, input]) {
    if (
      trimmed(source.image) ||
      trimmed(source.img_url) ||
      trimmed(source.image_url) ||
      trimmed(source.first_frame_url) ||
      trimmed(source.video_url) ||
      trimmed(source.audio_url) ||
      (Array.isArray(source.reference_images) && source.reference_images.length) ||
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

// The fields a DashScope request may carry: only those the model's own API
// reference documents (help.aliyun.com and alibabacloud.com, HappyWan's read
// 2026-12-11, Wan 3.0's 2026-12-23): input prompt and media, and the
// parameters below plus the model's own (DASHSCOPE_MODELS parameters).
// Anything else is refused, as HaryAI refuses it.
// DASHSCOPE_LEGACY_INPUT is Alibaba's older Wan 2.x input and size its older
// parameter: they are translated into input.media, resolution and ratio.
const DASHSCOPE_INPUT_FIELDS = ["prompt", "media"];
const DASHSCOPE_LEGACY_INPUT = ["img_url", "image_url", "first_frame_url", "last_frame_url", "reference_images", "video_url", "audio_url"];
const DASHSCOPE_PARAMETER_FIELDS = ["resolution", "ratio", "duration", "audio", "watermark", "size"];
const DASHSCOPE_OUTPUT_FORMATS = ["mp4", "mov"];

// The body HaryAI gets: {model, input, parameters}, as Alibaba documents it.
function dashscopeBody(ctx) {
  const req = ctx.requestBody || {};
  const model = dashscopeModelOf(ctx);
  const profile = dashscopeProfile(model);
  if (!profile) throw new Error("unsupported model: " + trimmed(ctx.upstreamModel || ctx.model));
  const docs = "; see https://haryai.com/docs/video#" + profile.docs;
  const metadata = objectValue(req.metadata, "metadata");
  if (metadata.model !== undefined && metadata.model !== model && metadata.model !== req.model) throw new Error("can't change model with metadata");
  const nativeInput = objectValue(metadata.input, "metadata.input");
  const nativeParameters = objectValue(metadata.parameters, "metadata.parameters");
  for (const key of Object.keys(nativeInput)) {
    if (!DASHSCOPE_INPUT_FIELDS.includes(key) && !DASHSCOPE_LEGACY_INPUT.includes(key)) throw new Error(model + " doesn't take input." + key + docs);
  }
  for (const key of Object.keys(nativeParameters)) {
    if (!DASHSCOPE_PARAMETER_FIELDS.includes(key) && !profile.parameters.includes(key)) throw new Error(model + " doesn't take parameters." + key + docs);
  }
  const input = {};
  if (req.prompt !== undefined) input.prompt = req.prompt;
  Object.assign(input, nativeInput);
  const parameters = Object.assign({}, nativeParameters);
  if (parameters.reference_task_type != null && !DASHSCOPE_TASK_TYPES.includes(parameters.reference_task_type))
    throw new Error(model + " reference_task_type must be one of " + DASHSCOPE_TASK_TYPES.join(", "));
  for (const key of ["watermark", "audio", "return_last_frame", "prompt_extend"]) {
    if (parameters[key] != null && typeof parameters[key] !== "boolean") throw new Error(key + " must be a boolean");
  }
  if (parameters.seed != null && (!Number.isInteger(parameters.seed) || parameters.seed < 0 || parameters.seed > 2147483647))
    throw new Error("seed must be an integer between 0 and 2147483647");
  if (parameters.output_format != null && !DASHSCOPE_OUTPUT_FORMATS.includes(parameters.output_format))
    throw new Error(model + " output_format must be one of " + DASHSCOPE_OUTPUT_FORMATS.join(", "));

  const sizeValue = nativeParameters.size;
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
  const legacy = DASHSCOPE_LEGACY_INPUT.filter((key) => input[key] !== undefined && input[key] !== null && input[key] !== "");
  for (const key of legacy) {
    if (key === "reference_images") {
      if (!Array.isArray(input.reference_images) || input.reference_images.some((url) => typeof url !== "string" || !trimmed(url)))
        throw new Error("input.reference_images must be a list of URLs");
    } else if (typeof input[key] !== "string") throw new Error("input." + key + " must be a URL");
  }
  if (input.media && input.media.length && legacy.length) throw new Error("give references in input.media or in input." + legacy.join(", input.") + ", not both");
  if (!input.media || input.media.length === 0) {
    input.media = [];
    // img_url (Wan's image-to-video), image_url and first_frame_url
    // (keyframes) all name the first frame; two different ones can't be meant.
    const firsts = [trimmed(input.first_frame_url), trimmed(input.img_url), trimmed(input.image_url)].filter(Boolean);
    if (new Set(firsts).size > 1) throw new Error("input.img_url, image_url and first_frame_url name one first frame: give one");
    if (firsts.length) input.media.push({ type: "first_frame", url: firsts[0] });
    if (trimmed(input.last_frame_url)) input.media.push({ type: "last_frame", url: trimmed(input.last_frame_url) });
    for (const url of input.reference_images || []) input.media.push({ type: "reference_image", url: trimmed(url) });
    if (trimmed(input.video_url)) input.media.push({ type: "reference_video", url: trimmed(input.video_url) });
    if (trimmed(input.audio_url)) input.media.push({ type: "reference_audio", url: trimmed(input.audio_url) });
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
  for (const key of DASHSCOPE_LEGACY_INPUT) delete input[key];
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
// video, the longest the reference videos may run, up to the model's limit on
// both together; completion bills the seconds HaryAI reports.
function dashscopeUsage(ctx) {
  const body = dashscopeBody(ctx);
  const profile = dashscopeProfile(body.model);
  const hasReferenceVideo = (body.input.media || []).some((media) => media.type === "reference_video");
  const output = body.parameters.duration === -1 ? profile.maxDuration : body.parameters.duration;
  const held = output + (hasReferenceVideo ? profile.refSeconds : 0);
  const seconds = profile.totalSeconds ? Math.min(held, profile.totalSeconds) : held;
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

// ── Seed Audio (Volcengine Ark's synchronous format) ─────────────────────────
//
// HaryAI serves Seed Audio on Ark's own synchronous route, POST
// /api/v3/contents/generations: one request does one task, which the roles
// of its content items decide, and the answer is the finished audio (no task
// to poll; retainResult false). The fields are exactly Ark's (as HaryAI's
// own gateway checks them, its docs at haryai.com/docs/audio): anything else
// is refused before the hold. Custom voices (file://) and tos:// links are
// refused; a video goes by public https URL.
//
// Billing: `seconds`, the seconds of generated audio (usage.duration_ms
// rounded up; a separation counts every track), and `task`. The hold is the
// most the task can produce, since this gateway can't measure the files
// first: six minutes for text, reference and video tasks, and six tracks of
// six minutes for a separation. The buyer needs that much balance; the
// charge is what was made.

const AUDIO_TASKS = ["t2a", "reference", "reference_video", "dubbing", "separate"];
const AUDIO_PATH = "/api/v3/contents/generations";
const AUDIO_FIELDS = ["model", "content", "output_format", "audio_config", "dubbing_config", "include", "watermark"];
const AUDIO_OUTPUT_FORMATS = ["wav", "mp3", "pcm", "ogg_opus"];
const AUDIO_INCLUDE = ["video_url", "subtitles.srt", "subtitles.jsonl", "subtitles_source.srt", "subtitles_source.jsonl"];
const AUDIO_SAMPLE_RATES = [8000, 16000, 24000, 32000, 44100, 48000];
const AUDIO_CONFIG = { speech_rate: [-50, 100], loudness_rate: [-50, 100], pitch_rate: [-12, 12] };
const DIALOGUE_ENHANCEMENT = ["off", "low", "medium", "high"];
// Each content type and the roles it may carry; text carries none.
const AUDIO_ROLES = {
  audio_url: ["reference_audio", "separate_audio"],
  image_url: ["reference_image"],
  video_url: ["reference_video", "dubbing_video"],
};
const AUDIO_ERROR_CODES = {
  400: "InvalidParameter",
  401: "AuthenticationError",
  403: "AccessDenied",
  404: "NotFound",
  413: "RequestEntityTooLarge",
  429: "RateLimitExceeded",
  500: "InternalServiceError",
};

function audioModelOf(ctx) {
  for (const model of [ctx && ctx.upstreamModel, ctx && ctx.model]) {
    const name = trimmed(model);
    if (Object.prototype.hasOwnProperty.call(AUDIO_MODELS, name)) return name;
  }
  return "";
}

function onlyFields(object, allowed, where) {
  for (const key of Object.keys(object)) {
    if (!allowed.includes(key)) throw new Error(where + " has no field " + key + "; it takes " + allowed.join(", "));
  }
}

// A media link: https or http, a data URL where the item takes Base64, a
// preset voice for reference audio.
function checkAudioUrl(item, field, role) {
  const holder = item[field];
  if (!isObject(holder)) throw new Error(field + " must be an object with a url");
  onlyFields(holder, ["url"], field);
  const url = trimmed(holder.url);
  if (!url) throw new Error(field + ".url is required");
  const scheme = url.slice(0, url.indexOf(":") + 1).toLowerCase();
  if (scheme === "file:") throw new Error("custom voices (file://) are not supported; use a preset voice (speaker://) or pass the reference audio itself");
  if (scheme === "speaker:") {
    if (role !== "reference_audio") throw new Error("a preset voice (speaker://) is reference audio only");
    return;
  }
  if (scheme === "data:") {
    if (field === "video_url") throw new Error("a video must be a public https URL, not Base64");
    return;
  }
  if (scheme !== "https:" && scheme !== "http:") throw new Error(field + ".url must be a public https URL" + (field === "video_url" ? "" : ", a Base64 data URL") + (role === "reference_audio" ? " or a preset voice (speaker://)" : ""));
}

// The task, from the roles of the content items, after every item and its
// counts are checked.
function audioContentTask(content, profile) {
  if (!Array.isArray(content) || !content.length) throw new Error("content must be a non-empty array");
  const count = { text: 0, reference_audio: 0, separate_audio: 0, reference_image: 0, reference_video: 0, dubbing_video: 0 };
  for (const item of content) {
    if (!isObject(item)) throw new Error("each content item must be an object");
    const type = trimmed(item.type);
    if (type === "text") {
      onlyFields(item, ["type", "text"], "a text item");
      if (typeof item.text !== "string" || !trimmed(item.text)) throw new Error("a text item needs its text");
      count.text++;
      continue;
    }
    const roles = AUDIO_ROLES[type];
    if (!roles) throw new Error("content type must be text, audio_url, image_url or video_url");
    onlyFields(item, ["type", type, "role"], "a " + type + " item");
    const role = trimmed(item.role);
    if (!roles.includes(role)) throw new Error("a " + type + " item takes role " + roles.join(" or "));
    checkAudioUrl(item, type, role);
    count[role]++;
  }
  if (count.text > 1) throw new Error("content takes at most one text item");
  const others = (allowed) => Object.keys(count).filter((role) => role !== "text" && count[role] && !allowed.includes(role));
  if (count.dubbing_video) {
    if (count.dubbing_video > 1 || count.text || others(["dubbing_video"]).length)
      throw new Error("dubbing takes one dubbing_video and nothing else in content (no text)");
    return "dubbing";
  }
  if (!count.text) throw new Error("content needs a text item (the prompt)");
  if (count.separate_audio) {
    if (count.separate_audio > 1 || others(["separate_audio"]).length) throw new Error("track separation takes the prompt and one separate_audio, nothing else");
    return "separate";
  }
  if (count.reference_audio > profile.refs.audio) throw new Error("content takes at most " + profile.refs.audio + " reference_audio clips");
  if (count.reference_image) {
    if (count.reference_image > profile.refs.image || others(["reference_image"]).length) throw new Error("a reference_image goes alone: one image, without audio or video");
    return "reference";
  }
  if (count.reference_video) {
    if (count.reference_video > profile.refs.video) throw new Error("content takes one reference_video");
    return "reference_video";
  }
  return count.reference_audio ? "reference" : "t2a";
}

function checkAudioNumber(value, name, min, max) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < min || value > max) throw new Error(name + " must be a number from " + min + " to " + max);
}

function checkAudioConfig(config, task, format) {
  if (config === undefined || config === null) return;
  if (!isObject(config)) throw new Error("audio_config must be an object");
  onlyFields(config, ["sample_rate"].concat(Object.keys(AUDIO_CONFIG)), "audio_config");
  if (config.sample_rate !== undefined) {
    if (!AUDIO_SAMPLE_RATES.includes(config.sample_rate)) throw new Error("audio_config.sample_rate must be one of " + AUDIO_SAMPLE_RATES.join(", "));
    if (format === "ogg_opus" && config.sample_rate !== 48000) throw new Error("ogg_opus is 48000 Hz only");
  }
  for (const name of Object.keys(AUDIO_CONFIG)) {
    if (config[name] === undefined) continue;
    if (task === "separate" || task === "dubbing") throw new Error("audio_config." + name + " is not taken for " + (task === "separate" ? "track separation" : "dubbing"));
    checkAudioNumber(config[name], "audio_config." + name, AUDIO_CONFIG[name][0], AUDIO_CONFIG[name][1]);
  }
}

function checkDubbingConfig(config, task) {
  if (task !== "dubbing") {
    if (config !== undefined && config !== null) throw new Error("dubbing_config is for dubbing only (a dubbing_video in content)");
    return;
  }
  if (!isObject(config)) throw new Error("dubbing needs dubbing_config with a target_language");
  onlyFields(config, ["target_language", "custom_subtitle", "glossaries", "dialogue_enhancement"], "dubbing_config");
  if (!DUBBING_LANGUAGES.includes(config.target_language)) throw new Error("dubbing_config.target_language must be one of " + DUBBING_LANGUAGES.join(", "));
  if (config.dialogue_enhancement !== undefined && !DIALOGUE_ENHANCEMENT.includes(config.dialogue_enhancement))
    throw new Error("dubbing_config.dialogue_enhancement must be one of " + DIALOGUE_ENHANCEMENT.join(", "));
  if (config.custom_subtitle !== undefined) {
    const subtitle = config.custom_subtitle;
    if (!isObject(subtitle)) throw new Error("dubbing_config.custom_subtitle must be {format: \"srt\", url}");
    onlyFields(subtitle, ["format", "url"], "dubbing_config.custom_subtitle");
    if (subtitle.format !== "srt" || !/^https?:\/\//i.test(trimmed(subtitle.url))) throw new Error("dubbing_config.custom_subtitle must be {format: \"srt\", url} with a public https URL");
    if (config.glossaries !== undefined) throw new Error("dubbing_config takes custom_subtitle or glossaries, not both");
  }
  if (config.glossaries !== undefined) {
    if (!Array.isArray(config.glossaries) || config.glossaries.length > 20) throw new Error("dubbing_config.glossaries must be a list of up to 20 terms");
    for (const term of config.glossaries) {
      if (!isObject(term) || typeof term.source !== "string" || !trimmed(term.source)) throw new Error("each glossary term needs a source");
      onlyFields(term, ["source", "target"], "a glossary term");
      if (term.target !== undefined && typeof term.target !== "string") throw new Error("a glossary target must be text");
    }
  }
}

// The whole body against Ark's reference; its task.
function checkAudioBody(body, profile) {
  if (!isObject(body)) throw new Error("request body must be an object");
  onlyFields(body, AUDIO_FIELDS, "the request");
  if (!trimmed(body.model)) throw new Error("model is required");
  const task = audioContentTask(body.content, profile);
  const format = body.output_format === undefined ? "wav" : body.output_format;
  if (!AUDIO_OUTPUT_FORMATS.includes(format)) throw new Error("output_format must be one of " + AUDIO_OUTPUT_FORMATS.join(", "));
  checkAudioConfig(body.audio_config, task, format);
  checkDubbingConfig(body.dubbing_config, task);
  if (body.include !== undefined) {
    if (!Array.isArray(body.include) || body.include.some((value) => !AUDIO_INCLUDE.includes(value))) throw new Error("include must be a list of " + AUDIO_INCLUDE.join(", "));
  }
  if (body.watermark !== undefined && typeof body.watermark !== "boolean") throw new Error("watermark must be true or false");
  return task;
}

function audioProfile(ctx) {
  const model = audioModelOf(ctx);
  if (!model) throw new Error("unsupported model: " + trimmed(ctx && (ctx.upstreamModel || ctx.model)));
  return AUDIO_MODELS[model];
}

// The seconds a request holds: the most its task can produce.
function audioHoldSeconds(task, profile) {
  return task === "separate" ? profile.maxSeconds * profile.tracks : profile.maxSeconds;
}

function audioIntent(ctx) {
  if (!ctx.body || ctx.body.kind !== "json") throw new Error("JSON body required");
  const body = ctx.body.value;
  if (!isObject(body)) throw new Error("request body must be an object");
  const model = trimmed(body.model);
  if (!Object.prototype.hasOwnProperty.call(AUDIO_MODELS, model)) throw new Error(model + " is not an audio model; video goes to POST /api/v3/contents/generations/tasks");
  const task = checkAudioBody(body, AUDIO_MODELS[model]);
  return { kind: "submit", model: model, action: task, requestBody: { model: model, task: task, vendorBody: body } };
}

function audioSubmit(ctx) {
  const req = ctx.requestBody || {};
  const body = Object.assign({}, req.vendorBody);
  const task = checkAudioBody(body, audioProfile(ctx));
  body.model = ctx.upstreamModel || req.model;
  return { url: ctx.baseUrl + AUDIO_PATH, method: "POST", headers: requestHeaders(ctx), body: body, action: task, rewriteModel: body.model };
}

// HaryAI answers in the request: the audio, or an error (an error answered
// with 200 counts as a failure; nothing was made and nothing is billed).
function audioSubmitted(ctx, resp) {
  const taskId = trimmed(ctx.publicTaskId);
  if (!taskId) throw new Error("missing gateway task id");
  const body = isObject(resp.body) ? resp.body : {};
  if (isObject(body.error)) {
    const reason = (trimmed(body.error.code) || "upstream_error") + ": " + (trimmed(body.error.message) || "audio generation failed");
    return { taskId: taskId, taskData: body, immediate: { status: "FAILURE", reason: reason } };
  }
  const audios = isObject(body.content) && Array.isArray(body.content.audios) ? body.content.audios : [];
  const first = audios.find((audio) => isObject(audio) && trimmed(audio.url));
  if (!first) return { taskId: taskId, taskData: body, immediate: { status: "FAILURE", reason: "the reply has no audio" } };
  return { taskId: taskId, taskData: body, immediate: { status: "SUCCESS", progress: "100%", url: trimmed(first.url) } };
}

function audioUsage(ctx) {
  if (ctx.usagePurpose === "billing_ratios") return null;
  const req = ctx.requestBody || {};
  const profile = audioProfile(ctx);
  const task = checkAudioBody(req.vendorBody || {}, profile);
  return { seconds: audioHoldSeconds(task, profile), task: task };
}

// The seconds billed: usage.duration_ms rounded up (separation: every track).
function audioUsageOnComplete(body) {
  const usage = isObject(body) && isObject(body.usage) ? body.usage : {};
  const ms = Number(usage.duration_ms);
  if (!Number.isFinite(ms) || ms < 0) return {};
  return { seconds: Math.ceil(ms / 1000) };
}

function isAudioData(data) {
  return isObject(data) && (isObject(data.usage) && data.usage.duration_ms !== undefined || (isObject(data.content) && Array.isArray(data.content.audios)));
}

// Ark's answer as HaryAI gave it, under this gateway's id and the model the
// client named. The audio, subtitle and video links are signed links that
// last 24 hours; clients download them at once.
function audioCreated(ctx, task) {
  const data = isObject(task.data) ? task.data : {};
  const model = trimmed(task.properties && task.properties.origin_model_name) || trimmed(data.model);
  if (task.status === "FAILURE") {
    const error = isObject(data.error) ? data.error : {};
    const code = trimmed(error.code) || "InternalServiceError";
    const status = /RateLimit|Quota|Busy/i.test(code) ? 429 : /Internal|Timeout|Unavailable|ServerError/i.test(code) ? 500 : 400;
    return { __status: status, __body: { error: { code: code, message: trimmed(error.message) || task.fail_reason || "audio generation failed" } } };
  }
  const out = Object.assign({}, data, { id: task.task_id });
  if (model) out.model = model;
  return out;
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
    if (Object.prototype.hasOwnProperty.call(AUDIO_MODELS, model)) throw new Error(model + " answers in the request: POST " + AUDIO_PATH);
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
  // Ark's synchronous body (Seed Audio), checked against the reference.
  createAudio: function (ctx) {
    return audioIntent(ctx);
  },
  audioCreated: function (ctx, task) {
    return audioCreated(ctx, task);
  },
  error: function (ctx, error) {
    if (DASHSCOPE_PATH.test(trimmed(ctx && ctx.path))) return dashscopeError(ctx, error);
    return { error: { code: ERROR_CODES[error.httpStatus] || "InternalServiceError", message: error.message } };
  },
};

export function buildSubmitRequest(ctx) {
  if (audioModelOf(ctx)) return audioSubmit(ctx);
  if (isDashScopeRequest(ctx)) return dashscopeSubmit(ctx);
  const req = ctx.requestBody;
  videoResolution(ctx);
  const body = Object.assign({}, req.vendorBody);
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
  if (audioModelOf(ctx)) return audioSubmitted(ctx, resp);
  if (dashscopeModelOf(ctx)) return dashscopeSubmitted(resp);
  const id = resp.body && trimmed(resp.body.id);
  if (!id) {
    const error = resp.body && resp.body.error;
    throw new Error(error && error.message ? error.message : "task id is empty");
  }
  return { taskId: id, taskData: resp.body };
}

export function extractUsage(ctx) {
  if (audioModelOf(ctx)) return audioUsage(ctx);
  if (isDashScopeRequest(ctx)) return dashscopeUsage(ctx);
  const req = ctx.requestBody || {};
  const body = req.vendorBody || {};
  if (ctx.usagePurpose === "billing_ratios") return null;
  const profile = profileOf(ctx);
  // A missing duration or -1 (the model picks) reserves the longest one.
  const draftIds = draftTaskIds(body.content);
  const stated = draftIds.length ? originDraft(ctx, draftIds[0]).duration : body.duration;
  let seconds = typeof stated === "number" || typeof stated === "string" ? Number(stated) : 0;
  if (!Number.isFinite(seconds) || seconds <= 0) seconds = profile.maxDuration;
  seconds = Math.min(seconds, 3600);
  // An unstated resolution is the one draft mode allows, else the highest.
  let resolution = draftIds.length ? "1080p" : body.draft === true ? "480p" : "";
  if (!resolution || body.resolution) resolution = videoResolution(ctx);
  if (profile.kling) {
    if (seconds < profile.minDuration || seconds > profile.maxDuration || !Number.isInteger(seconds)) throw new Error("Kling duration must be a whole number from " + profile.minDuration + " to " + profile.maxDuration + " seconds");
    return { seconds, resolution: resolution.toUpperCase() };
  }
  const facts = { tokens: estimateTokens(seconds, resolution), resolution: resolution };
  if (profile.videoInput) facts.video_input = hasVideo(body.content) ? "video" : "none";
  return facts;
}

export function buildQueryRequest(ctx) {
  if (audioModelOf(ctx)) throw new Error("Seed Audio answers in the request; there is no task to query");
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
  if (task.status !== "SUCCESS" || audioModelOf(task)) return [];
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
  if (audioModelOf(task) || isAudioData(body)) return audioUsageOnComplete(body);
  if (isDashScopeData(body)) return dashscopeUsageOnComplete(body);
  if (!isObject(body) || body.status !== "succeeded") return {};
  const facts = {};
  const usage = body.usage || {};
  if (profileOf(task).kling) {
    const seconds = Number(usage.output_duration);
    return Number.isInteger(seconds) && seconds >= 3 && seconds <= 45 ? { seconds } : {};
  }
  let tokens = Number(usage.completion_tokens);
  if (!Number.isFinite(tokens) || tokens <= 0) tokens = Number(usage.total_tokens);
  if (Number.isFinite(tokens) && tokens > 0) facts.tokens = tokens;
  const resolution = normalizeResolution(body.resolution);
  if (profileOf(task).resolutions.includes(resolution)) facts.resolution = resolution;
  return facts;
}
