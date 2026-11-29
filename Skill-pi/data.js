// Reported values from the accompanying Skill-π manuscript.
window.SKILL_PI_DATA = {
  "benchmarks": [
    "MathVerse",
    "MATH-Vision",
    "MathVista",
    "We-Math",
    "HallusionBench",
    "ChartQA",
    "MMMU",
    "Avg."
  ],
  "models": {
    "7b": [
      {
        "name": "Qwen2.5-VL-7B",
        "values": [
          46.3,
          25.1,
          67.8,
          62.1,
          65.0,
          83.5,
          58.6,
          58.3
        ]
      },
      {
        "name": "ThinkLite-VL-7B",
        "values": [
          52.1,
          32.9,
          75.1,
          69.3,
          70.9,
          84.8,
          55.5,
          62.9
        ]
      },
      {
        "name": "Skill-π-7B",
        "values": [
          54.2,
          34.5,
          76.3,
          72.8,
          71.7,
          87.8,
          61.4,
          65.5
        ],
        "highlight": true
      }
    ],
    "8b": [
      {
        "name": "Qwen3-VL-8B",
        "values": [
          62.1,
          53.9,
          77.2,
          72.5,
          72.1,
          84.6,
          69.6,
          70.3
        ]
      },
      {
        "name": "Qwen3-VL-8B-TIR",
        "values": [
          63.1,
          54.7,
          79.4,
          73.1,
          72.8,
          85.4,
          70.9,
          71.3
        ]
      },
      {
        "name": "Skill-π-8B",
        "values": [
          66.4,
          57.8,
          84.7,
          80.3,
          74.2,
          89.3,
          75.1,
          75.4
        ],
        "highlight": true
      }
    ]
  },
  "controls": [
    {
      "name": "Cold-start",
      "values": [
        48.8,
        27.3,
        70.2,
        64.6,
        66.2,
        84.3,
        59.0,
        60.1
      ],
      "highlight": false
    },
    {
      "name": "No-skill GRPO",
      "values": [
        50.6,
        30.0,
        73.0,
        68.3,
        68.8,
        85.7,
        60.4,
        62.4
      ],
      "highlight": false
    },
    {
      "name": "Vision-SR1",
      "values": [
        51.5,
        31.5,
        74.0,
        69.7,
        69.2,
        86.1,
        60.7,
        63.2
      ],
      "highlight": false
    },
    {
      "name": "Skill-π · retrieval off",
      "values": [
        52.8,
        32.8,
        75.0,
        70.8,
        70.6,
        87.1,
        61.0,
        64.3
      ],
      "highlight": false
    },
    {
      "name": "Skill-π · retrieval on",
      "values": [
        54.2,
        34.5,
        76.3,
        72.8,
        71.7,
        87.8,
        61.4,
        65.5
      ],
      "highlight": true
    }
  ],
  "algorithms": [
    {
      "name": "GRPO",
      "values": [
        54.2,
        34.5,
        76.3,
        72.8,
        71.7,
        87.8,
        61.4,
        65.5
      ]
    },
    {
      "name": "DAPO",
      "values": [
        54.6,
        35.3,
        76.8,
        73.1,
        72.1,
        88.0,
        61.7,
        65.9
      ]
    },
    {
      "name": "GSPO",
      "values": [
        53.9,
        34.0,
        76.2,
        72.3,
        71.5,
        87.5,
        61.2,
        65.2
      ]
    }
  ],
  "rounds": [
    {
      "name": "MathVerse",
      "values": [
        48.8,
        50.7,
        52.5,
        54.2,
        54.6,
        54.3,
        55.0,
        54.8,
        55.2,
        54.7,
        55.0
      ]
    },
    {
      "name": "MATH-Vision",
      "values": [
        27.3,
        29.8,
        32.2,
        34.5,
        35.0,
        35.2,
        35.5,
        35.1,
        35.7,
        35.3,
        35.6
      ]
    },
    {
      "name": "MathVista",
      "values": [
        70.2,
        72.3,
        74.3,
        76.3,
        76.9,
        76.5,
        77.2,
        76.8,
        77.0,
        76.4,
        76.7
      ]
    },
    {
      "name": "We-Math",
      "values": [
        64.6,
        67.5,
        70.2,
        72.8,
        73.3,
        72.9,
        73.7,
        73.1,
        73.6,
        72.8,
        73.3
      ]
    },
    {
      "name": "HallusionBench",
      "values": [
        66.2,
        68.1,
        69.9,
        71.7,
        72.0,
        71.5,
        71.8,
        71.0,
        71.5,
        70.5,
        70.9
      ]
    },
    {
      "name": "ChartQA",
      "values": [
        84.3,
        85.5,
        86.7,
        87.8,
        88.0,
        87.8,
        88.2,
        88.0,
        88.2,
        87.7,
        87.9
      ]
    },
    {
      "name": "MMMU",
      "values": [
        59.0,
        59.9,
        60.7,
        61.4,
        61.7,
        61.8,
        62.1,
        62.3,
        62.0,
        62.4,
        62.6
      ]
    },
    {
      "name": "Avg.",
      "values": [
        60.1,
        62.0,
        63.8,
        65.5,
        65.9,
        65.7,
        66.2,
        65.9,
        66.2,
        65.7,
        66.0
      ]
    },
    {
      "name": "Library size",
      "values": [
        837.0,
        946.0,
        928.0,
        1039.0,
        1066.0,
        1074.0,
        1071.0,
        1078.0,
        1072.0,
        1084.0,
        1077.0
      ]
    },
    {
      "name": "Added",
      "values": [
        null,
        148.0,
        62.0,
        157.0,
        75.0,
        57.0,
        44.0,
        49.0,
        35.0,
        52.0,
        34.0
      ]
    },
    {
      "name": "Merged",
      "values": [
        null,
        21.0,
        47.0,
        28.0,
        31.0,
        33.0,
        29.0,
        24.0,
        25.0,
        24.0,
        23.0
      ]
    },
    {
      "name": "Removed",
      "values": [
        null,
        18.0,
        33.0,
        18.0,
        17.0,
        16.0,
        18.0,
        18.0,
        16.0,
        16.0,
        18.0
      ]
    }
  ],
  "steps": [
    {
      "name": "20",
      "values": [
        60.7,
        62.6,
        64.4
      ]
    },
    {
      "name": "40",
      "values": [
        61.2,
        63.0,
        64.8
      ]
    },
    {
      "name": "60",
      "values": [
        61.0,
        63.2,
        65.0
      ]
    },
    {
      "name": "80",
      "values": [
        61.8,
        63.6,
        65.1
      ]
    },
    {
      "name": "100",
      "values": [
        62.0,
        63.8,
        65.5
      ]
    },
    {
      "name": "120",
      "values": [
        62.2,
        63.7,
        65.6
      ]
    },
    {
      "name": "140",
      "values": [
        62.1,
        63.9,
        65.5
      ]
    },
    {
      "name": "160",
      "values": [
        62.3,
        64.0,
        65.7
      ]
    },
    {
      "name": "180",
      "values": [
        62.5,
        64.2,
        65.8
      ]
    },
    {
      "name": "200",
      "values": [
        62.4,
        64.1,
        65.8
      ]
    },
    {
      "name": "220",
      "values": [
        62.5,
        64.1,
        65.7
      ]
    },
    {
      "name": "240",
      "values": [
        62.5,
        64.3,
        65.9
      ]
    },
    {
      "name": "260",
      "values": [
        62.4,
        64.2,
        65.8
      ]
    },
    {
      "name": "280",
      "values": [
        62.6,
        64.3,
        65.9
      ]
    },
    {
      "name": "300",
      "values": [
        62.5,
        64.2,
        65.9
      ]
    }
  ],
  "updates": [
    {
      "policy": "Frozen",
      "library": "Frozen",
      "off": 60.1,
      "on": 60.9,
      "size": 837
    },
    {
      "policy": "Frozen",
      "library": "Enabled",
      "off": 60.1,
      "on": 61.5,
      "size": 1016
    },
    {
      "policy": "Enabled",
      "library": "Frozen",
      "off": 63.6,
      "on": 64.2,
      "size": 837
    },
    {
      "policy": "Enabled",
      "library": "Enabled",
      "off": 64.3,
      "on": 65.5,
      "size": 1039
    }
  ]
};
