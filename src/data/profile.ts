export const SITE = {
    title: "Zhilin Wang | AI & Music",
    name: "Zhilin Wang",
    email: "zhilin.nlp@gmail.com",
    
    author: {
        role: "First-year Ph.D. Student",
        institution: "USTC",
        intro_action: "Focusing on",
        interests: ["AI & Music", "Generative AI"], 
        avatar: "./myself.jpeg",
        bio: [
          "I am a first-year Ph.D. student at the <b>University of Science and Technology of China (USTC)</b>, fortunate to be advised by Prof. <b>Yu Cheng (CUHK)</b>.",
          "My research interests center on <b>AI and Music</b>. I am passionate about exploring the intersection of creative arts and artificial intelligence."
        ]
    },
    
    // 新增：打字机动画的文字列表
    typewriter: [
        "research Generative AI.",
        "play the music.",
    ],
    social: {
      github: "https://github.com/linzwcs/",
      scholar: "https://scholar.google.com/citations?user=KMMgwwcAAAAJ&hl=en",
       //bilibili: "#",
      twitter: "https://x.com/zhilin12167",
    },
   
  };
  
export const NEWS = [
  { 
    date: "Now", 
    content: "Building <b>DAW Cursor</b>, an AI assistant for music production.", 
    highlight: true 
},
{ 
    date: "Now", 
    content: "Working on an <b>Automatic Music Theory Question Generator</b> for RLVR.", 
    highlight: true 
},
  ];
 
const MY_NAME = "<span class='font-bold text-ink underline decoration-primary/30'>Zhilin Wang</span>";

export const PAPERS = [
  // --- 2025 ---
  {
    id: 1,
    title: "Unveiling Attractor Cycles in Large Language Models: A Dynamical Systems View of Successive Paraphrasing",
    authors: `${MY_NAME}, Yafu Li, Jianhao Yan, Yu Cheng, Yue Zhang.`,
    venue: "ACL 2025",
    category: "llm",
    pdf: "#", // 请替换为实际 PDF 链接
    code: "#", // 请替换为实际 GitHub 链接
    tags: ["LLM Dynamics", "Theory"]
  },
  {
    id: 2,
    title: "SEE: Continual Fine-tuning with Sequential Ensemble of Experts",
    authors: `${MY_NAME}, Yafu Li, Xiaoye Qu, Yu Cheng.`,
    venue: "Findings of ACL 2025",
    category: "llm",
    pdf: "#",
    code: "#",
    tags: ["Continual Learning", "PEFT"]
  },
  {
    id: 3,
    title: "Lost in Literalism: How Supervised Training Shapes Translationese in LLMs",
    authors: `Yafu Li, Ronghao Zhang, ${MY_NAME}, Huajian Zhang, Leyang Cui, Yongjing Yin, Tong Xiao, Yue Zhang.`,
    venue: "ACL 2025",
    category: "llm",
    pdf: "#",
    code: null,
    tags: ["Machine Translation", "LLM Analysis"]
  },
  {
    id: 4,
    title: "Towards an AI Musician: Synthesizing Sheet Music Problems for Musical Reasoning",
    authors: `${MY_NAME}, Zhe Yang, Yun Luo, Yafu Li, Xiaoye Qu, Ziqian Qiao, Haoran Zhang, Runzhe Zhan, Derek F Wong, Jizhe Zhou, et al.`,
    venue: "arXiv 2025",
    category: "music",
    pdf: "https://arxiv.org/abs/2509.04059",
    code: null,
    tags: ["Music AI", "Reasoning"]
  },
  {
    id: 5,
    title: "From Drafts to Answers: Unlocking LLM Potential via Aggregation Fine-Tuning",
    authors: `Yafu Li*, ${MY_NAME}*, Tingchen Fu, Ganqu Cui, Sen Yang, Yu Cheng. (* Equal Contribution)`,
    venue: "arXiv 2025",
    category: "llm",
    pdf: "https://arxiv.org/abs/2501.11877",
    code: null,
    tags: ["Fine-tuning", "Aggregation"]
  },
  {
    id: 6,
    title: "Reasoning over Boundaries: Enhancing Specification Alignment via Test-time Deliberation",
    authors: `Haoran Zhang, Yafu Li, Xuyang Hu, Dongrui Liu, ${MY_NAME}, Bo Li, Yu Cheng.`,
    venue: "arXiv 2025",
    category: "llm",
    pdf: "https://arxiv.org/abs/2509.14760",
    code: null,
    tags: ["Alignment", "Reasoning"]
  },

  // --- 2024 ---
  {
    id: 7,
    title: "Spotting AI's Touch: Identifying LLM-Paraphrased Spans in Text",
    authors: `Yafu Li*, ${MY_NAME}*, Leyang Cui, Wei Bi, Shuming Shi, Yue Zhang. (* Equal Contribution)`,
    venue: "Findings of ACL 2024",
    category: "llm",
    pdf: "#",
    code: "#",
    tags: ["Detection", "Security"]
  },
  {
    id: 8,
    title: "Mage: Machine-generated text detection in the wild",
    authors: `Yafu Li, Qintong Li, Leyang Cui, Wei Bi, ${MY_NAME}, Longyue Wang, Linyi Yang, Shuming Shi, Yue Zhang.`,
    venue: "ACL 2024",
    category: "llm",
    pdf: "#",
    code: "#",
    tags: ["Detection", "Benchmark"]
  },

  // --- 2023 ---
  {
    id: 9,
    title: "Just Like a Human Would, Direct Access to Sarcasm Augmented with Potential Result and Reaction",
    authors: `Changrong Min, Ximing Li, Liang Yang, ${MY_NAME}, Bo Xu, Hongfei Lin.`,
    venue: "ACL 2023",
    category: "llm",
    pdf: "#",
    code: null,
    tags: ["Sentiment Analysis", "NLP"]
  }
];

export const VIDEOS = [
    {
      title: "Jane Doe",
      type: "Performance",
      platform: "Bilibili",
      url: "https://www.bilibili.com/video/BV1aUiuBMEgw/",
      cover: "http://i2.hdslb.com/bfs/archive/2f003637673a454fb54f6019edbf8910dbbf963e.jpg", 
    },
    {
      title: "编曲Demo，最近很Emo",
      type: "Guitar Composition Demo",
      platform: "Bilibili",
      url: "https://www.bilibili.com/video/BV1vRm9BwEBJ/",
      cover: "https://i2.hdslb.com/bfs/archive/258e0524557f802a2b13d99b6cd3ea23cece1e82.jpg@472w_264h_1c_!web-dynamic.webp", 
    },
    {
      title: "回学校，第一次上台演出",
      type: "Performance",
      platform: "Bilibili",
      url: "https://www.bilibili.com/video/BV1nvm4BcEEY/",
      cover: "https://i0.hdslb.com/bfs/archive/2243caa27c0333d74a7ca7c88c08fcd8636d6f7e.jpg", 
    },
  ];
  // 你可以继续添加 Honors, Service, Code 的数据...

  export const EXPERIENCE = [
    {
        org: "Shanghai AI Laboratory",
        role: "Research Intern", // 我为您补充了职称，如果是其他请修改
        date: "2024.09 - Present",
        location: "Shanghai, China",
        desc: "Conducting research on Large Language Models and Musical Reasoning.", // 可选描述
        current: true // 用于高亮显示
    },
    {
        org: "Westlake University (WestlakeNLP)",
        role: "Visiting Student",
        date: "2023.07 - 2023.09 & 2024.06 - 2024.08", // 处理了两段经历
        location: "Hangzhou, China",
        desc: "Mentored by Prof. Yue Zhang. Focused on NLP research.",
        current: false
    },
    {
        org: "Jilin University",
        role: "Undergraduate Student",
        date: "2021.08 - 2025.06",
        location: "Changchun, China",
        desc: "Major in Computer Science.",
        current: false
    }
];

export const AWARDS = [
    { name: "Huawei ICT Competition", award: "Global Grand Prize", year: "2023" },
    { name: "Computer Games Competition", award: "First Prize", year: "2023" },
    { name: "CCF BDCI Contest", award: "Third Prize", year: "2022" },
    { name: "Nanrui Jibao Scholarship", award: "Scholarship", year: "2025" },
];

export const CODE_REPOS = [
  {
    title: "Echos",
    description: "A headless DAW kernel designed for autonomous music production. It features a graph-based audio processing engine, enabling developers to build AI-driven music tools without GUI constraints.",
    url: "https://github.com/Linzwcs/echos",
    icon: "fa-server", 
    stats: "Building",
    theme: "primary" 
},
];

export const SERVICES = [
  //{
  //    title: "Conference Area Chair / SPC",
  //    role: "Organizer", // 右上角的标签
  //    icon: "fa-gavel",  // FontAwesome 图标
  //    theme: "primary",  // 对应 themeConfig 的颜色
  //    // description 可以是字符串，也可以是数组（如果是数组，组件会渲染成标签云）
  //    description: ["CVPR 2025", "ICCV 2025", "ECCV 2024", "NeurIPS 2024", "AAAI 2023 (SPC)"] 
  //},
  //{
  //    title: "Journal Reviewer",
  //    role: "Reviewer",
  //    icon: "fa-book-open",
  //    theme: "accent",
  //    description: ["TPAMI", "IJCV", "TIP", "TMM", "Pattern Recognition"]
  //},
  {
      title: "Conference Reviewer",
      theme: "orange",
      icon: "fa-users-viewfinder",
      description: ["ACL", "EMNLP", "NAACL"]
  },
  //{
  //    title: "Teaching Assistant",
  //    role: "Teaching",
  //    theme: "emerald",
  //    icon: "fa-chalkboard-user",
  //    description: "Introduction to Computer Vision (Fall 2023), Deep Learning (Spring 2022) at University X."
  //}
];