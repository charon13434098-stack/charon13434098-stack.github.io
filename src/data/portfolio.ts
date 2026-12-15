export type Lang = "zh" | "jp";

export interface BiText {
  zh: string;
  jp: string;
}

export interface SectorPostItem {
  id: string;
  image: string;
  badge: BiText;
  title: BiText;
  likes: number;
  comments?: number;
  metricPrimary: BiText;
  metricSecondary: BiText;
  highlight?: boolean;
  summary: BiText;
  mechanic: BiText;
  insights: BiText[];
}

export interface SubcultureAngle {
  id: "anime" | "motorsport" | "music";
  label: BiText;
  focusTag: BiText;
  hook: BiText;
  copyTone: BiText;
  trigger: BiText;
}

export interface ToolNode {
  id: string;
  name: string;
  category: "ops" | "creative" | "data" | "build";
  tag: string;
  role: BiText;
  flows: ("reels" | "ship" | "product" | "archive")[];
}

export const CANDIDATE = {
  nameZh: "魏心怡",
  nameJp: "魏 心怡",
  nameEn: "WEI XINYI",
  email: "charon13434098@outlook.com",
  phoneCn: "178 4094 5810",
  phoneJp: "+81 70 3835 0908",
  location: { zh: "现居东京 · 深圳", jp: "東京在住" },
  instagramHandle: "@sectorzero_club",
  instagramUrl: "https://www.instagram.com/sectorzero_club/",
  yekeUrl: "https://charon134340.uk",
  yekeDomain: "charon134340.uk",
  school: {
    zh: "日本中央大学大学院 · 东洋史学硕士",
    jp: "中央大学大学院 · 東洋史学専攻（修士）",
  },
  graduation: {
    zh: "2027年4月毕业 · 可正式入职",
    jp: "2027年4月修了予定・入社可能",
  },
  targetRole: {
    zh: "2027届硕士 · 日本市场社媒运营",
    jp: "27卒修士 · 日本市場SNS運用・プロダクト企画",
  },
};

export const HEADLINE_RESULTS = [
  {
    num: "3,067",
    unit: { zh: "单条点赞", jp: "いいね" },
    sub: {
      zh: "5.2K 粉丝账号跑出 59% 赞粉比",
      jp: "5.2Kフォロワー規模で 59% のいいね率",
    },
    source: "UNDONE Lab · Sector Zero",
    target: "sector-zero",
  },
  {
    num: "1,238",
    unit: { zh: "单帖评论", jp: "コメント" },
    sub: {
      zh: "TZUYU 壁纸解锁帖 · 评赞比 54.6%",
      jp: "TZUYU限定壁紙投稿 · コメント対いいね比 54.6%",
    },
    source: "UNDONE Lab · @sectorzero_club",
    target: "sector-zero",
  },
  {
    num: "+4.6pp",
    unit: { zh: "直发率提升", jp: "直接送信率" },
    sub: {
      zh: "24 位日本士业访谈 + A/B 测试推翻原判断",
      jp: "士業24名インタビュー × A/Bテストで仮説更新",
    },
    source: "Ship · レスミー",
    target: "ship-pm",
  },
  {
    num: "1,100+",
    unit: { zh: "单日峰值访问", jp: "1日ピークPV" },
    sub: {
      zh: "独立上线椰壳碗 · 200+ 社群 / 100+ 评价",
      jp: "椰壳碗 単独公開 · 200名超 / 実レビュー100件超",
    },
    source: "charon134340.uk",
    target: "yeke-bowl",
  },
];

export const EDUCATION_RECORDS = [
  {
    period: "2025.04 — 2027.04",
    location: { zh: "日本 · 东京", jp: "日本・東京" },
    school: { zh: "日本中央大学大学院 文学研究科", jp: "中央大学大学院 文学研究科" },
    degree: { zh: "东洋史学专攻 · 硕士", jp: "東洋史学専攻・修士" },
    gpa: "GPA 3.9 / 4.0",
    rank: { zh: "前 5%", jp: "上位 5%" },
    rankPct: 95,
    detail: {
      zh: "研究清末新疆东部环境与社会史，整理档案、地方志与契约建立证据链；用 QGIS 制作研究区域图。",
      jp: "清末新疆東部の環境・社会史を研究。档案・地方志・契約文書を整理し、QGISで研究地域図を作成。",
    },
  },
  {
    period: "2017.09 — 2021.06",
    location: { zh: "中国 · 乌鲁木齐", jp: "中国・ウルムチ" },
    school: { zh: "新疆大学", jp: "新疆大学" },
    degree: { zh: "考古学 · 学士", jp: "考古学・学士" },
    gpa: "GPA 3.47 / 4.0",
    rank: { zh: "前 10%", jp: "上位 10%" },
    rankPct: 90,
    detail: {
      zh: "参加考古调查及自治区学生课题，本科论文研究吐鲁番阿斯塔那墓地葬俗。",
      jp: "考古学現地調査および自治区研究課題に参加。卒業論文は吐魯番アスターナ古墓群を研究。",
    },
  },
];

export const RESUME_EXPERIENCES = [
  {
    id: "undone-lab",
    period: "2026.09 — 2026.12",
    location: { zh: "日本 · 东京", jp: "日本・東京" },
    tag: { zh: "社媒与品牌增长", jp: "SNS・ブランド成長" },
    org: "UNDONE Lab（Sector Zero）",
    role: { zh: "内容运营实习生", jp: "コンテンツ運用インターン" },
    metrics: ["5.2K 粉", "35 帖 / 25 Reels", "3,067 赞", "1,238 评论"],
    summary: {
      zh: "负责 Atlassian Williams F1 Team ×《胆大党》及 TZUYU 联名官号 @sectorzero_club 运营，同时参与东京线下文化合作及 2027 F1 日本大奖赛（铃鹿）展出排期筹备。",
      jp: "Atlassian Williams F1 × ダンダダン / TZUYU コラボ公式IG（@sectorzero_club）を運用。東京のオフライン企画および2027 F1鈴鹿展示準備にも参画。",
    },
    anchorId: "sector-zero",
  },
  {
    id: "ship-pm",
    period: "2026.06 — 2026.09",
    location: { zh: "日本", jp: "日本" },
    tag: { zh: "用户研究与产品", jp: "ユーザー調査・PM" },
    org: "Ship（「レスミー」秘书工具）",
    role: { zh: "产品经理实习生", jp: "プロダクトマネージャー・インターン" },
    metrics: ["3 轮 24 位访谈", "SQL 漏斗定位", "直发率 +4.6pp"],
    summary: {
      zh: "独立完成 24 位日本律师/税理士一对一访谈、SQL 漏斗定位「注册未绑定邮箱」流失、调研 yaritori AI / LazyAI 写 PRD，并用 A/B 测试验证简洁版草稿直发率高出 4.6 个百分点。",
      jp: "弁護士・税理士24名への1on1調査、SQLによるメール連携離脱の特定、競合調査・PRD執筆、A/Bテスト（簡潔版の直接送信率+4.6pt）を主導。",
    },
    anchorId: "ship-pm",
  },
  {
    id: "yeke-project",
    period: "2026.02 — 至今",
    location: { zh: "已上线 · charon134340.uk", jp: "公開中 · charon134340.uk" },
    tag: { zh: "独立产品与社群", jp: "個人開発・コミュニティ" },
    org: "椰壳碗｜日本大学院导师评价平台",
    role: { zh: "发起人 · 需求 / 规则 / 验收", jp: "発起人 · 要件・規約・検収" },
    metrics: ["1,100+ 单日峰值", "200+ 社群", "100+ 真实评价"],
    summary: {
      zh: "针对赴日读研选导师信息差，设计匿名评价、人工审核与同研究室「可信」标记，完成需求、测试验收与上线，持续维护高风险筛查与内容质量。",
      jp: "日本の大学院進学における情報格差を解消。匿名投稿・人手審査・同研究室確認マークを設計し、公開からコミュニティ運営まで単独遂行。",
    },
    anchorId: "yeke-bowl",
  },
  {
    id: "turpan-project",
    period: "测试中 · 研究工具",
    location: { zh: "千件文献实测", jp: "1,000点超検証" },
    tag: { zh: "需求规则与核验", jp: "ワークフロー設計・検証" },
    org: "吐鲁番文书整理工作台 / 论文写作 Skill",
    role: { zh: "需求规则与质量核验", jp: "要件設計・品質検証" },
    metrics: ["1,000+ 文书", "OCR ~90%", "~200 条通过", "20% 人工复核"],
    summary: {
      zh: "围绕史料整理提出 OCR、地点结构化、史料卡片、地图、时间轴与 RAG 需求，用 1,000+ 吐鲁番文书测试输出并抽样五分之一人工核验校准规则。",
      jp: "OCR・地名構造化・史料カード・地図・年表・RAG要件を設計。1,000点超の吐魯番文書で検証し、20%の人手校正で精度を担保。",
    },
    anchorId: "turpan-ai",
  },
];

export const SECTOR_ZERO = {
  company: "UNDONE Lab",
  period: "2026.09 — 2026.12",
  handle: "@sectorzero_club",
  followers: 5200,
  totalPosts: 35,
  reelsCount: 25,
  staticCount: 10,
  title: {
    zh: "UNDONE Lab（Sector Zero）· 品牌 Instagram 运营",
    jp: "UNDONE Lab（Sector Zero）· 公式 Instagram 運用",
  },
  subtitle: {
    zh: "Atlassian Williams F1 Team ×《胆大党》及 TZUYU 跨界官号（5.2K 粉丝）：内容排期、分众文案、Reels 制作、数据复盘与东京线下展陈筹备。",
    jp: "Atlassian Williams F1 × ダンダダン / TZUYU コラボ公式（5.2Kフォロワー）：企画配信、界隈別コピー、Reels制作、数値分析、東京オフライン準備。",
  },
  posts: [
    {
      id: "tzuyu-wallpaper",
      image: "/portfolio/sz-tzuyu.jpg",
      badge: { zh: "评论第一 · 评赞比 54.6%", jp: "最多コメント · 比率 54.6%" },
      title: { zh: "TZUYU 限时壁纸解锁帖", jp: "TZUYU 期間限定壁紙アンロック投稿" },
      likes: 2268,
      comments: 1238,
      metricPrimary: { zh: "1,238 评论", jp: "1,238 コメント" },
      metricSecondary: { zh: "2,268 赞 · 粉丝数的 23.8% 参与留言", jp: "2,268 いいね · フォロワー比23.8%がコメント" },
      highlight: true,
      summary: {
        zh: "账号同期单帖评论最高。在 5.2K 粉丝基础上，用「限时解锁」把刷过即走的围观粉丝转化为 1,238 条主动留言。",
        jp: "同期最多コメント。5.2Kフォロワーの規模で「期間限定アンロック」を仕掛け、1,238件のコメントを獲得。",
      },
      mechanic: {
        zh: "限时壁纸福利 + 极简留言 CTA → 评赞比拉升至 54.6%，link in bio 承接官网与会员平台导流",
        jp: "限定壁紙インセンティブ × 明確なコメントCTAで比率54.6%を達成し、公式サイト・会員基盤へ送客",
      },
      insights: [
        {
          zh: "5.2K 粉丝盘子拿到 1,238 评论 / 2,268 赞，评赞比 54.6%，证明「参与动作设计」远比硬堆曝光有效。",
          jp: "5.2K規模で1,238コメント・コメント対いいね比54.6%を記録。参加設計の有効性を実証。",
        },
        {
          zh: "后续官宣、赛事与会员权益节点均复用这套留言解锁机制。",
          jp: "以降の告知・大会・会員特典キャンペーンでも参加型ギミックを横展開。",
        },
      ],
    },
    {
      id: "singapore-reel",
      image: "/portfolio/sz-singapore.jpg",
      badge: { zh: "点赞第一 · 59% 赞粉比", jp: "最高いいね · 対フォロワー比 59%" },
      title: { zh: "Singapore Fan Zone 回顾 Reel", jp: "Singapore Fan Zone 回顧 Reel" },
      likes: 3067,
      metricPrimary: { zh: "3,067 赞", jp: "3,067 いいね" },
      metricSecondary: { zh: "5.2K 粉丝账号跑出 59% 赞粉比", jp: "5.2K規模で 59% のいいね率" },
      summary: {
        zh: "新加坡 F1 赛事现场高光快速剪辑回流社媒，一条视频同时接住赛车迷与音乐粉丝，并导流官网看完整版。",
        jp: "シンガポールF1現地の熱量を即座にReels化し、レーシング層と音楽ファン双方を獲得、公式サイトへ送客。",
      },
      mechanic: {
        zh: "CapCut / Edits 强节奏剪辑 + Later 卡准赛事节点排期 + Iconosquare 复盘优化下一条钩子",
        jp: "CapCut / Editsでのテンポ編集 × Laterの最適配信 × Iconosquare検証",
      },
      insights: [
        {
          zh: "在 5.2K 粉丝体量上获得 3,067 赞（赞粉比 59%），实现跨圈层自然破圈。",
          jp: "5.2Kフォロワーに対し3,067いいね（59%）を獲得し、フォロワー外へ大きく波及。",
        },
        {
          zh: "结合赛事评论与互动数据，反过来优化下一条视频的开头钩子与发帖时间。",
          jp: "反応データとコメント傾向を次回動画の冒頭フックと配信時刻に反映。",
        },
      ],
    },
    {
      id: "kokone-tee",
      image: "/portfolio/sz-kokone.jpg",
      badge: { zh: "联名种草 · 艺人同款语境", jp: "商品訴求 · 推し同款文脈" },
      title: { zh: "KOKONE Tee 穿搭内容帖", jp: "KOKONE Tee 着用フィード投稿" },
      likes: 540,
      metricPrimary: { zh: "540 赞", jp: "540 いいね" },
      metricSecondary: { zh: "联名产品场景化种草", jp: "コラボアイテムの文脈訴求" },
      summary: {
        zh: "产品帖不堆砌面料参数，而是用「Wear KOKONE · Support TZUYU」绑定应援语境，降低硬广感。",
        jp: "スペック羅列ではなく「Wear KOKONE · Support TZUYU」の応援文脈で自然な共感を獲得。",
      },
      mechanic: {
        zh: "Canva 视觉排版 + 粉丝应援认同文案 + 主页网格调性承接",
        jp: "Canva統一デザイン × ファン心理に寄り添うコピー",
      },
      insights: [
        {
          zh: "同一 IP 按三类受众拆分文案：动漫突出联名角色与周边、赛车突出赛事节点、音乐突出 TZUYU 内容。",
          jp: "同一IPでもアニメはキャラ・グッズ、レーシングは大会、音楽はTZUYUと明確に入り口を分岐。",
        },
      ],
    },
  ] as SectorPostItem[],
  offlineHighlight: {
    title: {
      zh: "不止线上发帖：同步推进东京线下合作与 2027 F1 铃鹿站展出筹备",
      jp: "オンライン運用に留まらず、東京オフライン企画・2027 F1鈴鹿展示準備も推進",
    },
    desc: {
      zh: "参与东京线下文化合作前期沟通，整理合作方展出目标、场地条件与内容期望形成需求清单供团队对齐；将社媒粉丝互动反馈摘要转化为展陈内容参考，协助推进 2027 F1 日本大奖赛（铃鹿）展出节点排期。",
      jp: "東京オフライン文化コラボの初期調整に参画し、展示目標・会場条件・期待値を要件整理。SNSのファン反応を展示構成の参考に落とし込み、2027 F1日本GP（鈴鹿）展示スケジュール推進を支援。",
    },
  },
  subcultures: [
    {
      id: "music",
      label: { zh: "音乐粉 · 突出 TZUYU", jp: "音楽層 · TZUYU訴求" },
      focusTag: { zh: "TZUYU 壁纸解锁 & KOKONE Tee", jp: "TZUYU壁紙 & KOKONE Tee" },
      hook: {
        zh: "首屏直给高颜值瞬间与「限时专属福利」，让粉丝一秒停下并产生互动冲动。",
        jp: "冒頭で最強ビジュアルと「期間限定」を提示し、スクロールを止める。",
      },
      copyTone: {
        zh: "站在应援视角对话，推联名 T 恤时讲「同款与支持感」，不报干巴巴的参数。",
        jp: "応援目線のトーンで対話。アイテムもスペックではなく同款・応援文脈で訴求。",
      },
      trigger: {
        zh: "评论触发壁纸解锁，在 5.2K 粉丝基础上跑出 1,238 条评论 / 54.6% 评赞比。",
        jp: "コメント参加で限定壁紙を解放し、5.2K規模で1,238コメント・比率54.6%を記録。",
      },
    },
    {
      id: "motorsport",
      label: { zh: "赛车粉 · 突出赛事节点", jp: "レーシング層 · 大会ノード" },
      focusTag: { zh: "Williams F1 · Singapore / 铃鹿站", jp: "Williams F1 · シンガポール / 鈴鹿" },
      hook: {
        zh: "快剪赛事现场与赛道声浪（Singapore Reel 3,067 赞），把线下氛围实时带回社媒。",
        jp: "現地の熱量とテンポ編集でサーキット臨場感を再現（Singapore Reel 3,067いいね）。",
      },
      copyTone: {
        zh: "短促干脆，强调赛站时间坐标与现场高光，贴合 F1 观众刷 Reels 节奏。",
        jp: "短くシャープに開催地とハイライトを際立たせ、F1ファンの視聴テンポに適合。",
      },
      trigger: {
        zh: "卡准赛事窗口用 Later 排期，并用 link in bio 导流官网看完整视频与会员权益。",
        jp: "大会ピークに合わせてLater配信、link in bioで公式サイト・会員基盤へ送客。",
      },
    },
    {
      id: "anime",
      label: { zh: "动漫粉 · 突出角色与周边", jp: "アニメ層 · キャラ＆グッズ" },
      focusTag: { zh: "《胆大党》IP 联名", jp: "ダンダダン IPコラボ" },
      hook: {
        zh: "前 3 秒抛出原作联名角色与周边细节彩蛋，先赢得二次元受众「懂行」的认同。",
        jp: "冒頭3秒でコラボキャラとグッズの細部を見せ、「分かっている公式」として共感を獲得。",
      },
      copyTone: {
        zh: "去硬广官腔，贴合作者/作品语感，留出评论区讨论角色与周边的接梗空间。",
        jp: "宣伝臭を抑えた作品準拠のトーンで、コメント欄の語りを自然に生む。",
      },
      trigger: {
        zh: "围绕周边细节与角色偏好设计轻互动，带动收藏与二次转发。",
        jp: "グッズ細部や推しキャラの話題で保存・シェアを促進。",
      },
    },
  ] as SubcultureAngle[],
};

export const SHIP_CASE = {
  company: "Ship（日本）",
  product: "「レスミー」商务秘书工具",
  period: "2026.06 — 2026.09",
  role: { zh: "产品经理实习生", jp: "プロダクトマネージャー・インターン" },
  title: {
    zh: "Ship「レスミー」· 日本士业用户研究、漏斗分析与 A/B 测试",
    jp: "Ship「レスミー」· 士業ユーザー調査・ファネル分析・A/Bテスト",
  },
  subtitle: {
    zh: "面向日本律师、税理士等高门槛商务群体，通过 24 位深度访谈、SQL 漏斗定位与草稿 A/B 测试，用数据推翻直觉假设并驱动 PRD 迭代。",
    jp: "日本の弁護士・税理士向けに24名の1on1調査、SQL離脱分析、A/Bテストを実施し、直感的な仮説をデータで覆してPRD優先度を更新。",
  },
  abTest: {
    headline: "+4.6 个百分点",
    headlineJp: "+4.6 pt",
    summary: {
      zh: "策划「礼貌版 vs 简洁版」草稿 A/B 测试，不只看平均值，而是对照「草稿直接发送比例 + 用户修改幅度 + 周活」：结果简洁版直接发送比例高出 4.6 个百分点，结合访谈推翻了团队原本「日本商务越礼貌周全越受欢迎」的判断，结论同步团队并重排 PRD 迭代优先级。",
      jp: "「丁寧版 vs 簡潔版」のA/Bテストを企画し、平均値だけでなく直接送信率・修正量・WAUを比較。簡潔版の直接送信率が4.6ポイント上回り、「丁寧な方が好まれる」という当初仮説を覆してPRD優先度を刷新。",
    },
    // Relative index for clean visual comparison (baseline = 100 vs +4.6pp lift, labeled strictly with factual delta)
    politeNote: { zh: "对照组 · 礼貌周全版（修改字数偏多）", jp: "対照群 · 丁寧版（ユーザー修正量が多い）" },
    conciseNote: { zh: "实验组 · 简洁高效版（直接发送率 +4.6pp）", jp: "実験群 · 簡潔版（直接送信率 +4.6pt）" },
  },
  funnel: [
    {
      step: "01",
      label: { zh: "用户完成注册", jp: "新規登録完了" },
      status: { zh: "入口正常", jp: "正常推移" },
      width: 100,
      alert: false,
    },
    {
      step: "02",
      label: { zh: "绑定工作邮箱授权", jp: "メール連携・権限付与" },
      status: { zh: "SQL 定位核心流失点", jp: "SQLで最大離脱を特定" },
      width: 44,
      alert: true,
    },
    {
      step: "03",
      label: { zh: "日常草稿生成与发送", jp: "下書き利用・定着" },
      status: { zh: "补充隐私说明与引导进入迭代", jp: "不安解消ガイドを改善項目化" },
      width: 72,
      alert: false,
    },
  ],
  pillars: [
    {
      code: "01",
      metric: "3 轮 · 24 位",
      title: { zh: "日本律师 / 税理士 1 对 1 访谈", jp: "日本の弁護士・税理士 24名調査" },
      desc: {
        zh: "独立起草访谈提纲、自行联系士业用户并完成 3 轮 24 人深访，在 Notion 按草稿语气、日程冲突等主题归类沉淀。",
        jp: "インタビュー設計からリクルーティング・記録まで単独遂行。3クール計24名をNotionでテーマ別分類。",
      },
    },
    {
      code: "02",
      metric: "SQL + 访谈",
      title: { zh: "精准定位「注册未绑邮箱」流失", jp: "「登録後メール未連携」離脱を特定" },
      desc: {
        zh: "用数据看板 / SQL 抓出最大流失环节，再通过访谈发现士业群体对授权邮箱的顾虑，把绑定引导与隐私说明带入团队会共定优先级。",
        jp: "データ基盤/SQLで離脱箇所を特定し、定性調査で権限付与への不安を発見。改善案をチーム合意へ推進。",
      },
    },
    {
      code: "03",
      metric: "2 款日本竞品",
      title: { zh: "调研 yaritori AI / LazyAI 与 PRD 评审", jp: "yaritori AI / LazyAI 競合調査・PRD" },
      desc: {
        zh: "拆解日本本土同类工具优劣，输出 PRD 初稿（问题背景与需求描述），按业务影响与开发成本排优先级，与负责人及工程师评审定取舍。",
        jp: "日本ローカル競合を分析しPRD初稿を作成。インパクトと開発コストで優先順位を付け、開発陣と合意形成。",
      },
    },
  ],
};

export const YEKE_BOWL = {
  launched: "2026.02",
  domain: "charon134340.uk",
  url: "https://charon134340.uk",
  logo: "/portfolio/yeke-logo.png",
  title: {
    zh: "椰壳碗｜日本大学院导师评价平台",
    jp: "椰壳碗｜日本の大学院・指導教員レビュー基盤",
  },
  subtitle: {
    zh: "独立发起并上线运营的个人产品：平衡「匿名投稿意愿」与「信息真实性」，已沉淀 100+ 真实评价、200+ 社群与 1,100+ 单日峰值访问。",
    jp: "単独で企画・公開・運営する個人サービス。匿名投稿のしやすさと信頼性を両立し、実レビュー100件超・200名超・1日1,100PV超を達成。",
  },
  stats: [
    { value: "1,100+", pct: 100, label: { zh: "单日访问峰值", jp: "1日ピークPV" } },
    { value: "200+", pct: 60, label: { zh: "活跃社群成员", jp: "コミュニティ人数" } },
    { value: "100+", pct: 38, label: { zh: "累计真实评价", jp: "累計実レビュー" } },
  ],
  ownership: [
    {
      id: "spec",
      step: "01",
      title: { zh: "切中痛点与信任设计", jp: "課題設計と信頼担保" },
      desc: {
        zh: "发现赴日申请者选导师信息缺口，设计「匿名评价 + 人工审核 + 同研究室可信标记」，既敢说真话又经得起核验。",
        jp: "大学院進学の情報不足に着目し、匿名投稿・人手審査・同研究室確認マークで信頼性と投稿意欲を両立。",
      },
    },
    {
      id: "build",
      step: "02",
      title: { zh: "独立验收上线", jp: "実装・テスト・公開" },
      desc: {
        zh: "结合 Codex 与 Supabase 后端，独立完成需求拆解、边界测试、体验验收与线上部署。",
        jp: "CodexとSupabaseを活用し、要件定義からエッジケース検証・公開まで一貫完遂。",
      },
    },
    {
      id: "governance",
      step: "03",
      title: { zh: "持续风控与社群运营", jp: "リスク管理・運営" },
      desc: {
        zh: "制定举报下架与高风险线索筛查规则，按 200+ 社群反馈持续调优评价字段，守住平台口碑。",
        jp: "通報削除・高リスク検知ルールを整備し、200名超コミュニティの声をもとに項目を継続改善。",
      },
    },
  ],
};

export const TURPAN_WORKBENCH = {
  title: {
    zh: "吐鲁番文书整理工作台 / 论文写作 Skill",
    jp: "吐魯番古文書整理ワークベンチ / 論文執筆ツール",
  },
  subtitle: {
    zh: "围绕 1,000+ 件难辨认的吐鲁番古文书，设计 OCR、地点结构化、史料卡片、地图、时间轴与 RAG 需求及人工核验规则。",
    jp: "1,000点超の吐魯番古文書に対し、OCR・地名構造化・史料カード・地図・年表・RAG要件と人手検証ルールを設計。",
  },
  stats: [
    { value: "1,000+", pct: 100, label: { zh: "测试吐鲁番文书总量", jp: "テスト古文書点数" } },
    { value: "~90%", pct: 90, label: { zh: "中文 OCR 识别准确率", jp: "中国語OCR精度" } },
    { value: "~200", pct: 52, label: { zh: "结构化记录通过测试", jp: "構造化テスト通過" } },
    { value: "1 / 5", pct: 20, label: { zh: "人工复核抽样占比 (~20%)", jp: "人手校正割合（約20%）" } },
  ],
};

export const WORKFLOW_TOOLS: ToolNode[] = [
  {
    id: "later",
    name: "Later",
    category: "ops",
    tag: "SCHEDULE",
    role: { zh: "IG 网格视觉预览与跨时区定时排期", jp: "IGフィード設計・予約配信" },
    flows: ["reels"],
  },
  {
    id: "iconosquare",
    name: "Iconosquare",
    category: "ops",
    tag: "ANALYTICS",
    role: { zh: "社媒深度数据复盘与竞品对标", jp: "SNS詳細分析・競合比較" },
    flows: ["reels"],
  },
  {
    id: "notion",
    name: "Notion",
    category: "ops",
    tag: "OPS / PRD",
    role: { zh: "内容日历、24人访谈归类与 PRD 文档", jp: "企画管理・24名調査分類・PRD" },
    flows: ["reels", "ship", "product", "archive"],
  },
  {
    id: "airtable",
    name: "Airtable",
    category: "ops",
    tag: "CONTENT DB",
    role: { zh: "多维选题库与互动数据追踪表", jp: "多軸の企画DB・反応管理" },
    flows: ["reels", "archive"],
  },
  {
    id: "canva",
    name: "Canva",
    category: "creative",
    tag: "VISUAL",
    role: { zh: "联名视觉作图、活动壁纸海报排版", jp: "コラボ画像・キャンペーン制作" },
    flows: ["reels", "product"],
  },
  {
    id: "capcut",
    name: "CapCut / Edits",
    category: "creative",
    tag: "REELS",
    role: { zh: "Reels 节奏剪辑与前 3 秒钩子制作", jp: "Reels編集・冒頭フック制作" },
    flows: ["reels"],
  },
  {
    id: "qgis",
    name: "QGIS / Excel",
    category: "data",
    tag: "DATA / MAP",
    role: { zh: "区域地图绘制、数据对比与漏斗整理", jp: "研究地図作成・データ集計" },
    flows: ["ship", "archive"],
  },
  {
    id: "sql",
    name: "SQL / Python",
    category: "data",
    tag: "FUNNEL",
    role: { zh: "注册流失漏斗排查与数据清洗验证", jp: "離脱ファネル確認・データ検証" },
    flows: ["ship", "archive"],
  },
  {
    id: "chatgpt",
    name: "ChatGPT / Claude",
    category: "build",
    tag: "COPY / LOGIC",
    role: { zh: "多语种文案推敲、资料提炼与逻辑校对", jp: "多言語コピー推敲・構造整理" },
    flows: ["reels", "ship", "product", "archive"],
  },
  {
    id: "dify",
    name: "Dify / GAS",
    category: "build",
    tag: "AUTOMATION",
    role: { zh: "工作流搭建与表格重复任务自动化", jp: "ワークフロー構築・定型自動化" },
    flows: ["archive", "reels"],
  },
  {
    id: "cursor",
    name: "Cursor / Codex",
    category: "build",
    tag: "WEB BUILD",
    role: { zh: "椰壳碗搭建落地与页面交互实现", jp: "椰壳碗実装・Webプロダクト構築" },
    flows: ["product", "archive"],
  },
  {
    id: "obsidian",
    name: "Obsidian / Supabase",
    category: "build",
    tag: "BACKEND / KB",
    role: { zh: "知识卡片库与椰壳碗线上数据库支撑", jp: "知識管理・椰壳碗バックエンド" },
    flows: ["product", "archive"],
  },
];
