// ── 網站文案與履歷資料 ──────────────────────────────────────────
// 這份檔案放「不常變動」的內容：導覽列文字、首頁自介、履歷。
// 文章／作品內容改走 Astro Content Collections（src/content/writing、
// src/content/projects），未來會接 Notion 同步。
// 中文／英文都要填，網站才能雙語切換（NavBar 右上角地球圖示）。

export interface Bilingual {
  zh: string;
  en: string;
}

export const UI = {
  zh: {
    navHome: '首頁',
    navArticles: '文章',
    navProjects: '作品集',
    navResume: '我的履歷',
    navContact: '聯絡',
    aboutKicker: '關於我',
    readMore: '看更多 →',
    recentArticles: '最近文章',
    myProjects: '我的作品',
    emailLabel: 'Email 我',
    linkedinLabel: '我的 LinkedIn',
    resumeLabel: '我的履歷',
    statusLive: '已上線使用',
    statusProgress: '進行中',
    statusArchived: '已封存',
    articlesPageTitle: '文章',
    projectsPageTitle: '作品集',
    backHome: '← 回首頁',
    backArticles: '← 回文章列表',
    backProjects: '← 回作品集',
    contactTitle: '聯絡我',
    contactSub: '有想法、合作機會，或只是想聊聊，歡迎跟我說一聲。',
    painPoint: '起心動念',
    howISolve: '怎麼做的',
    status: '目前狀態',
    viewProject: '看專案 →',
    resumeTitle: '履歷',
    education: '學歷',
    experience: '實習經驗',
    leadership: '領導與課外活動',
    skillsLabel: '技能',
    languagesLabel: '語言',
    interestsLabel: '興趣',
    contactLabel: '聯絡方式',
    downloadResume: '下載 PDF',
    noEnYet: '（此文章目前只有中文版）',
  },
  en: {
    navHome: 'Home',
    navArticles: 'Articles',
    navProjects: 'Projects',
    navResume: 'My Resume',
    navContact: 'Contact',
    aboutKicker: 'About Me',
    readMore: 'Read more →',
    recentArticles: 'Recent Articles',
    myProjects: 'My Projects',
    emailLabel: 'Email me',
    linkedinLabel: 'My LinkedIn',
    resumeLabel: 'My Resume',
    statusLive: 'Live & in use',
    statusProgress: 'In progress',
    statusArchived: 'Archived',
    articlesPageTitle: 'Articles',
    projectsPageTitle: 'Projects',
    backHome: '← Back home',
    backArticles: '← Back to articles',
    backProjects: '← Back to projects',
    contactTitle: 'Get in touch',
    contactSub: 'Got an idea, a project, or just want to chat? Say hi.',
    painPoint: 'Why I started',
    howISolve: 'How I solved it',
    status: 'Status',
    viewProject: 'View project →',
    resumeTitle: 'Resume',
    education: 'Education',
    experience: 'Experience',
    leadership: 'Leadership & Activities',
    skillsLabel: 'Skills',
    languagesLabel: 'Languages',
    interestsLabel: 'Interests',
    contactLabel: 'Contact',
    downloadResume: 'Download PDF',
    noEnYet: '(English version coming soon)',
  },
};

export const PROFILE = {
  name: { zh: '黃翌宸 Elinor', en: 'Yi-Chen (Elinor) Huang' } as Bilingual,
  role: { zh: '科技管理碩士生 ‧ AI Builder', en: 'Tech Management Grad Student & AI Builder' } as Bilingual,
  about: {
    zh: '嗨，我是 Elinor。現在是一名研究生，就讀政大科管智財所，研究企業策略與競爭優勢。課業之外，我把大部分時間花在 AI 上：研究 Agent Workflow、打造各種小工具，也不斷嘗試人與 AI 有效的協作方式。我享受把混亂整理成流程，把想法快速做成可以真正解決問題的工具。',
    en: "Hi, I'm Elinor, a tech management grad student at NCCU researching corporate strategy and competitive advantage. Most of my time outside the classroom is spent exploring AI—building tools, designing agent workflows, and experimenting with human-AI collaboration. I enjoy turning complexity into clear workflows and ideas into tools that solve real problems.",
  } as Bilingual,
  email: 'jane112523@gmail.com',
  linkedin: 'https://www.linkedin.com/in/elinor-huang-5051191b8/',
};

export const RESUME = {
  name: 'Yi-Chen (Elinor) Huang',
  subtitle: {
    zh: 'Hi，我是 Elinor，一個樂於探險、勇於突破的探索家。我對新興科技抱有高度熱忱，渴望親手做出成果，也期待更順暢的工作流與有凝聚力的團隊文化。我喜歡當實踐者，也喜歡當傾聽者，懷抱著成為創業家的夢想，我正積極學習認識用戶、幫助用戶、改變世界！',
    en: "Hi, I'm Elinor — an explorer who loves pushing boundaries. I'm endlessly excited by emerging tech and eager to turn ideas into real, hands-on results, always chasing smoother workflows and teams with real cohesion. I love leading, and I love listening — chasing a founder's dream, I'm learning every day how to understand users, help them, and change the world.",
  } as Bilingual,
  contact: {
    email: 'jane112523@gmail.com',
    availability: { zh: '實習可到職日期：2026 年 5 月 25 日', en: 'Internship availability: from May 25, 2026' } as Bilingual,
  },
  education: [
    {
      school: { zh: '國立政治大學', en: 'National Chengchi University' } as Bilingual,
      location: 'Taipei, Taiwan',
      degree: { zh: '科技管理與智慧財產研究所 碩士（TIIPM）｜科技管理組', en: 'M.S., Graduate Institute of Technology, Innovation and Intellectual Property Management (TIIPM), Technology Management Track' } as Bilingual,
      date: 'Sep 2025 – Jun 2027',
      note: 'GPA 4.26/4.3',
    },
    {
      school: { zh: '國立清華大學', en: 'National Tsing Hua University' } as Bilingual,
      location: 'Hsinchu, Taiwan',
      degree: { zh: '科技管理學院學士班（IPMT）｜第一專長 管理｜第二專長 法律', en: "Bachelor's degree, Interdisciplinary Program of Management and Technology (IPMT), specializing in Management and Law" } as Bilingual,
      date: 'Sep 2019 – Jun 2023',
      note: '',
    },
  ],
  experience: [
    {
      org: { zh: '國立政治大學 科技管理與智慧財產研究所', en: 'National Chengchi University, TIIPM' } as Bilingual,
      location: 'Taipei, Taiwan',
      role: { zh: '研究助理', en: 'Research Assistant' } as Bilingual,
      date: 'Sep 2026 – Present',
      bullets: {
        zh: ['個案教學：規劃教學內容與進行方式，並教授一個半小時的互動式課程', '教學工具：維護並持續改善課程使用的教學 AI agent，並測試教學平台的教師後台功能，彙整使用回饋供平台優化'],
        en: ['Designed and led a 90-minute interactive case-based class', 'Maintain an AI teaching agent, test the instructor dashboard of a learning platform, and provide feedback on usability'],
      } as { zh: string[]; en: string[] },
    },
    {
      org: { zh: '光寶科技 LITE-ON Technology', en: 'LITE-ON Technology Corporation' } as Bilingual,
      location: 'Taipei, Taiwan',
      role: { zh: '新創事業開發實習生', en: 'Startup Scouting & Development Intern' } as Bilingual,
      date: 'Jul 2025 – Jul 2026',
      bullets: {
        zh: ['協助 LITEON+ 新創計畫的新創搜尋、評估與商務接洽', '重新梳理對外簡報敘事，強化部門價值主張與計畫可信度', '分析 25+ 家新創的公開資訊與募資簡報，產出技術定位與差異化摘要供合作評估'],
        en: ['Supported startup sourcing, evaluation, and outreach for the LITEON+ Startup Program', "Redesigned the program's presentation deck to better communicate its value to external partners", 'Created one-page briefs on 25+ startups using public information and pitch decks to assess potential partnerships'],
      } as { zh: string[]; en: string[] },
    },
    {
      org: { zh: '台灣 FORUM8 軟體科技', en: 'Taiwan Forum 8 Software Technology Co., Ltd.' } as Bilingual,
      location: 'Taipei, Taiwan',
      role: { zh: '國內業務人員', en: 'Sales Representative' } as Bilingual,
      date: 'Aug 2023 – Dec 2023',
      bullets: {
        zh: ['向台灣 B2B 客戶推廣 VR Design Studio 與 Virtual Platform，聚焦運輸與建築產業的數位孿生與模擬應用'],
        en: ['Promoted VR Design Studio and Virtual Platform to B2B clients, focusing on digital twin and simulation applications for transportation and architecture'],
      } as { zh: string[]; en: string[] },
    },
    {
      org: { zh: '安可日子股份有限公司', en: 'Encoredays Inc.' } as Bilingual,
      location: 'Taipei, Taiwan',
      role: { zh: '創作者運營實習生', en: 'Creator Operations Intern' } as Bilingual,
      date: 'Jul 2022 – Jan 2023',
      bullets: {
        zh: ['拓展「Encore 創作者招募計畫」，透過陌生開發引進 5 名 KOC，並維運客戶關係', '規劃 LINE@ 官方帳號內容策略，半年內好友數成長約 180 人，月均開封率達 40%+', '主導「創作者專訪」企劃，產出 4 篇專訪，其中 3 篇獲聯合報轉載'],
        en: ['Recruited and onboarded 5 KOCs through direct outreach and managed ongoing client relationships', 'Added approximately 180 LINE@ followers in six months while maintaining an average open rate of over 40%', 'Managed a creator interview series from planning to publication, producing four articles, three of which were republished by United Daily News'],
      } as { zh: string[]; en: string[] },
    },
  ],
  leadership: [
    {
      title: { zh: '新加坡創新創業海外研習計畫', en: 'Singapore Innovation & Entrepreneurship Program' } as Bilingual,
      role: { zh: '', en: '' } as Bilingual,
      date: '2026',
      bullets: {
        zh: ['參與 15 天國際創業培訓，與團隊共同完成創業提案，榮獲 Pitch Day 第一名', '修習 SMU 創業課程，涵蓋商業模式、智慧財產權、競爭壁壘及募資策略，建立創業者與投資人雙視角的商業評估能力', '透過新創交流、企業參訪及 LaunchPad@one-north 社群活動，深入認識新加坡創業生態與市場拓展策略'],
        en: ['Won 1st place at Pitch Day in a 15-day international program', 'Completed SMU courses on business models, intellectual property, competitive strategy, and fundraising from both founder and investor perspectives', "Explored Singapore's startup ecosystem through company visits and networking events at LaunchPad@one-north"],
      } as { zh: string[]; en: string[] },
    },
    {
      title: { zh: '2026 政大創意點子黑客松', en: '2026 NCCU Creative Ideas Hackathon' } as Bilingual,
      role: { zh: '團隊隊長', en: 'Team Captain' } as Bilingual,
      date: '2026',
      bullets: {
        zh: ['負責問題定義與提案整合，針對場館人潮壅塞與疏散問題，提出科技解決方案'],
        en: ['Collaborated with the team to develop a solution for crowd congestion at event venues'],
      } as { zh: string[]; en: string[] },
    },
    {
      title: { zh: '阿里山精品咖啡推廣計劃（課程專案）', en: 'Alishan Coffee Promotion Project' } as Bilingual,
      role: { zh: '團隊負責人 / 專案經理', en: 'Team Leader & PM · Course Project' } as Bilingual,
      date: 'Sep 2025 – Dec 2025',
      bullets: {
        zh: ['帶領 5 人團隊透過深度訪談了解消費者需求，設計提升阿里山咖啡國內能見度的體驗館提案', '透過訪談、人物誌與使用者旅程，找出關鍵消費者認知落差並轉化為提案核心價值主張'],
        en: ['Led a team of five to develop a concept for an immersive Alishan coffee pavilion', 'Conducted user interviews and created personas and customer journey maps to identify gaps in consumer perceptions'],
      } as { zh: string[]; en: string[] },
    },
    {
      title: { zh: '2025 TIIPM 招生說明會', en: '2025 TIIPM Information Session' } as Bilingual,
      role: { zh: '團隊負責人', en: 'Team Leader' } as Bilingual,
      date: 'Jul 2025 – Sep 2025',
      bullets: {
        zh: ['帶領 45 人團隊規劃執行線上與實體兩場活動，分別吸引 120+ 與 50+ 位潛在申請者參與'],
        en: ['Led a 45-member team to plan and run 2 events (online & in-person), attracting 120+ and 50+ participants respectively'],
      } as { zh: string[]; en: string[] },
    },
    {
      title: { zh: '商業思維學院 x CakeResume 產品經理學習營', en: 'Business Thinking Academy x CakeResume PM Bootcamp' } as Bilingual,
      role: { zh: '', en: '' } as Bilingual,
      date: '2024',
      bullets: {
        zh: ['針對用戶主頁更新率低，訪談用戶、建立輪廓，以設計思考歸納推拉力並提出解方'],
        en: ['Conducted user interviews and developed personas to understand why users rarely updated their profiles'],
      } as { zh: string[]; en: string[] },
    },
  ],
  skills: ['User Interview / User Persona', 'Customer Journey Map', 'Wireframe', 'Market Research', 'Project Management', 'Event Planning', 'Figma', 'Canva', 'Notion', 'Claude / Claude Code', 'ChatGPT', 'Gemini', 'Vibe Coding'],
  languages: { zh: '中文（母語）、英文（流利）｜IELTS 7.0、TOEIC 960', en: 'Mandarin (Native), English (Fluent) | IELTS 7.0, TOEIC 960' } as Bilingual,
  interests: { zh: '科技趨勢、音樂、烹飪、咖啡廳巡禮', en: 'Tech Trends, Music, Cooking, Café hopping' } as Bilingual,
};
