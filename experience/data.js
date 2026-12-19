/* Portfolio content: curated public work only. No private sources or invented skill scores. */
window.KAISER_DATA = Object.freeze({
  owner: { name: "Yue Yu", zhName: "于越", github: "https://github.com/KaiserIIII", email: "hello@kaiseriii.me" },
  domains: [
    { id:"systems", color:"#C67858", label:{en:"Systems",zh:"系统设计"} },
    { id:"data", color:"#667D70", label:{en:"Data & protocols",zh:"数据与协议"} },
    { id:"verification", color:"#697F98", label:{en:"Verification",zh:"验证与可靠性"} },
    { id:"research", color:"#8A748A", label:{en:"Research",zh:"实验与研究"} }
  ],
  projects: [
    {
      id:"cardcraft", name:"CardCraft", field:"01", group:"product", domains:["systems","verification"],
      tech:["Godot","GDScript","Steamworks"],
      en:{tag:"GAME / PRODUCT",short:"A card game where networking, persistence and Workshop content are part of the engineering.",story:"Beyond a playable card game: online state, Steam P2P, mod packages, save compatibility and a repeatable release process.",focus:"Multiplayer state, Steam integration and shipping a real game.",proof:"Playable Steam demo + open engineering case notes.",note:"The game source is private; its public case studies and Steam build are the inspectable evidence."},
      zh:{tag:"游戏 / 产品",short:"卡牌游戏，也是一套包含联机、存档和创意工坊的完整工程实践。",story:"不只是能玩的卡牌游戏，还涉及 Steam P2P、联机状态、模组内容、存档兼容及发布流程。",focus:"多人联机状态、Steam 集成与游戏交付。",proof:"可玩的 Steam Demo + 公开的工程技术案例。",note:"游戏完整源码为私有；公开技术案例与 Steam Demo 可供核验。"},
      links:[{title:"Steam demo",url:"https://store.steampowered.com/app/5107690/"},{title:"Engineering cases",url:"https://github.com/KaiserIIII/cardcraft-engineering-portfolio"},{title:"Full game",url:"https://store.steampowered.com/app/4338300/"}]
    },
    {
      id:"zhixu", name:"Zhixu / 知序", field:"02", group:"systems", domains:["systems","data","verification"],
      tech:["Python","FastAPI","RAG","SQLAlchemy"],
      en:{tag:"KNOWLEDGE / PLATFORM",short:"A self-hosted knowledge system with tenant boundaries, evidence-linked retrieval and workflows.",story:"The hard part is not a chatbot window: it is authorization boundaries, document ingestion, hybrid retrieval, citation provenance and versioned workflows.",focus:"Backend architecture, data isolation, async workflows and source-grounded retrieval.",proof:"Documented run: 120 backend tests + 33 frontend tests (2026-10-08).",note:"The documented tests use bounded fixtures; production-scale integration remains separate work."},
      zh:{tag:"知识 / 平台",short:"自托管知识系统，覆盖多租户隔离、检索引用和可视化工作流。",story:"真正困难的不是聊天窗口，而是权限边界、文档导入、混合检索、引用溯源与工作流版本管理。",focus:"后端架构、数据隔离、异步流程及证据型检索。",proof:"2026-10-08 验证记录：后端 120 项 + 前端 33 项测试。",note:"测试基于受控环境；不等同于已完成生产规模验收。"},
      links:[{title:"Source",url:"https://github.com/KaiserIIII/zhixu"},{title:"Verification",url:"https://github.com/KaiserIIII/zhixu/blob/main/docs/verification.md"}]
    },
    {
      id:"wifiscope", name:"WiFiScope", field:"03", group:"product", domains:["data","verification","systems"],
      tech:["Python","Tkinter","TCP / TLS","PCAP"],
      en:{tag:"NETWORK / DESKTOP",short:"A local-first network workstation with bounded checks and privacy-aware evidence handling.",story:"Network discovery, scoped TCP/TLS inspection, PCAP interpretation and SQLite case evidence — built to keep observations traceable.",focus:"Network I/O limits, evidence provenance, privacy and Windows packaging.",proof:"Portable Windows release and cross-platform CI records.",note:"Tests do not claim universal coverage of physical networks."},
      zh:{tag:"网络 / 桌面",short:"本地优先的网络工作台，强调有边界的检查与隐私友好的证据处理。",story:"网络发现、有边界的 TCP/TLS 检查、PCAP 解析以及 SQLite 案件证据，关注可追溯性。",focus:"网络 I/O 边界、证据来源、隐私保护和 Windows 打包。",proof:"Windows 便携版本及跨平台 CI 记录。",note:"自动测试不能替代所有实际网络环境验收。"},
      links:[{title:"Repository",url:"https://github.com/KaiserIIII/WiFiScope"},{title:"Windows release",url:"https://github.com/KaiserIIII/WiFiScope/releases/latest"}]
    },
    {
      id:"migrationwitness", name:"MigrationWitness", field:"04", group:"research", domains:["data","verification","research"],
      tech:["PostgreSQL","Python","Contract tests"],
      en:{tag:"DATABASE / REPRODUCTION",short:"A database migration can report success while silently breaking an application contract.",story:"Reproduces privilege loss after a real pg-osc migration on PostgreSQL 16/17, then checks application behavior with independent SQL invariants.",focus:"Fault reproduction, database permissions and independent oracles.",proof:"Recorded PostgreSQL 16/17 experiments and native ALTER controls.",note:"A specific tool and regression, not a blanket claim about every migration system."},
      zh:{tag:"数据库 / 实验复现",short:"数据库迁移即便显示成功，也可能悄悄破坏应用权限契约。",story:"在 PostgreSQL 16/17 上复现真实 pg-osc 迁移的权限问题，并以独立 SQL 不变量核验应用行为。",focus:"故障复现、数据库权限及独立验证逻辑。",proof:"PostgreSQL 16/17 实验记录及原生 ALTER 对照组。",note:"这是具体工具与问题的复现，不代表所有迁移方案都有相同缺陷。"},
      links:[{title:"Source",url:"https://github.com/KaiserIIII/migrationwitness"},{title:"Experiment record",url:"https://github.com/KaiserIIII/migrationwitness/blob/main/CROSS_VERSION_RESULTS.md"}]
    },
    {
      id:"cost", name:"Construction Cost Analyzer", field:"05", group:"systems", domains:["systems","data"],
      tech:["Python","Decimal","BOQ","Cost modelling"],
      en:{tag:"CONSTRUCTION / COMPUTING",short:"A bridge between engineering management and reproducible, auditable calculations.",story:"Quantity takeoff, unit-rate estimating, bills of quantities and development appraisal within a consistent calculation model.",focus:"Domain modelling, numerical precision and traceable assumptions.",proof:"1,500 official ONS index observations (13 Aug 2026 release), open calculation engine and methodology notes.",note:"Educational and analytical workflows; not a claim of universal regulatory compliance."},
      zh:{tag:"工程 / 计算",short:"把工程管理知识转化为可复核、可追溯的造价计算系统。",story:"将工程量计算、单价分析、工程量清单和开发评价整合到一致的计算模型。",focus:"领域建模、数值精度及计算假设。",proof:"1,500 条官方 ONS 指数观测值（2026-08-13 发布），公开计算引擎与方法说明。",note:"面向学习与分析，不代表全面符合所有地区造价规范。"},
      links:[{title:"Source",url:"https://github.com/KaiserIIII/construction-cost-analyzer"},{title:"Methods",url:"https://github.com/KaiserIIII/construction-cost-analyzer/blob/main/docs/course-methods.md"}]
    },
    {
      id:"reproshift", name:"ReproShift", field:"06", group:"research", domains:["research","verification"],
      tech:["Python","Reproducibility","Environments"],
      en:{tag:"RESEARCH / REPRODUCIBILITY",short:"Exploring what historical software environments do to reproducibility.",story:"A versioned study of dependency compatibility, environment reconstruction and the boundaries of experimental reproduction.",focus:"Controlled experiments, dependency forensics and evidence retention.",proof:"Published versioned research artifact and protocols.",note:"Reproducing an environment is not the same as reproducing a scientific claim."},
      zh:{tag:"研究 / 可复现",short:"研究历史软件依赖环境与实验可复现性之间的关系。",story:"以版本化实验研究依赖兼容、环境重建，以及实验复现范围的真实边界。",focus:"受控实验、依赖诊断及证据保留。",proof:"公开的版本化研究工件与实验方案。",note:"复现运行环境不等于已复现科学结论。"},
      links:[{title:"Artifact",url:"https://github.com/KaiserIIII/reproshift-artifact"}]
    },
    {
      id:"qldevice", name:"QLDeviceCheck", field:"07", group:"systems", domains:["systems","data","verification"],
      tech:["Python","Modbus","SQLite"],
      en:{tag:"INDUSTRIAL / INSPECTION",short:"An inspection workflow for industrial devices, configuration snapshots and retests.",story:"Connects protocol-level observations to field acceptance: bounded checks, durable results and repeatability.",focus:"Protocol adapters, stateful acceptance and failure-focused retesting.",proof:"Repository, demo instructions and validation notes.",note:"Hardware-specific checks depend on the field environment."},
      zh:{tag:"工业 / 验收",short:"面向工业设备的巡检、配置快照和复测工作台。",story:"把工业协议观察与现场验收连接起来，包括有边界的检查、持久化结果和失败项复测。",focus:"协议适配、验收状态及针对失败项的复测。",proof:"公开仓库、演示说明和验证记录。",note:"硬件层面的验证依赖实际现场环境。"},
      links:[{title:"Source",url:"https://github.com/KaiserIIII/QLDeviceCheck_Generic_WebUI_Linux"},{title:"Demo notes",url:"https://github.com/KaiserIIII/QLDeviceCheck_Generic_WebUI_Linux/blob/main/docs/DEMO.md"}]
    },
    {
      id:"importproof", name:"ImportProof", field:"08", group:"systems", domains:["data","verification"],
      tech:["Python","CSV / XLSX","LibreOffice"],
      en:{tag:"DATA / FIDELITY",short:"Asking what actually survives when spreadsheets and text tables are imported or exported.",story:"A data-fidelity comparison tool which preserves evidence and explicitly reports uncertainty when equivalence cannot be established.",focus:"Formats, value semantics, conversion uncertainty and truthful results.",proof:"Real LibreOffice conversion records and test coverage.",note:"Some XLSX comparisons remain intentionally inconclusive."},
      zh:{tag:"数据 / 保真",short:"研究表格导入和导出时，哪些信息真正得到了保留。",story:"通过数据保真对比保留转换证据；当无法确认等价时，明确报告不确定性。",focus:"文件格式、数值语义、转换误差与诚实的判断。",proof:"真实 LibreOffice 转换记录及测试。",note:"部分 XLSX 比较会有意返回无法确认。"},
      links:[{title:"Source",url:"https://github.com/KaiserIIII/importproof"},{title:"Acceptance",url:"https://github.com/KaiserIIII/importproof/blob/main/PUBLICATION_READINESS.md"}]
    },
    {
      id:"tta", name:"Return-to-Source", field:"09", group:"research", domains:["research","verification"],
      tech:["PyTorch","Test-time adaptation","Experiments"],
      en:{tag:"ML / EXPERIMENT",short:"Empirical investigation of test-time adaptation, including results that did not support the hypothesis.",story:"A test-time adaptation study that retains negative mechanism findings and conditional evaluation rather than smoothing them away.",focus:"Experimental controls, negative results and a reproducible artifact.",proof:"Public experimental source and manuscript draft.",note:"A research artifact, not a peer-reviewed publication."},
      zh:{tag:"机器学习 / 实验",short:"测试时自适应研究，包括不支持原假设的实验结果。",story:"保留负面机制结果与条件性评估，不为叙事美观而隐藏实验失败。",focus:"实验对照、负面结果及可复现工件。",proof:"公开实验源码与论文草稿。",note:"这是研究工件，并非已发表的同行评审论文。"},
      links:[{title:"Research source",url:"https://github.com/KaiserIIII/return-to-source-hysteresis"}]
    },
    {
      id:"paperskill", name:"CS Nature Paper Skill", field:"10", group:"research", domains:["research","systems"],
      tech:["Python","Research workflow","Agents"],
      en:{tag:"AI / SCIENTIFIC WORKFLOW",short:"A research workflow built around evidence trails, review gates and inspectable decisions.",story:"Orchestrates research processes, protocol checkpoints and evidence accounting with explicit boundaries about scientific validation.",focus:"Automation design, provenance and reviewable research workflows.",proof:"Open workflow source, tests and documented readiness limits.",note:"A research assistant workflow; not a shortcut to an accepted paper."},
      zh:{tag:"AI / 科研流程",short:"围绕证据链、审查关卡和可检查决策设计的科研工作流。",story:"组织科研流程、实验协议与证据账本，并明确区分软件通过测试和科学结论经过验证。",focus:"自动化设计、来源溯源及可审核科研流程。",proof:"公开工作流代码、测试和适用范围说明。",note:"这是科研辅助流程，不代表自动获得论文录用。"},
      links:[{title:"Source",url:"https://github.com/KaiserIIII/cs-nature-paper-skill"}]
    },
    {"id":"videosave","name":"VideoSave","field":"11","group":"product","domains":["systems","data","verification"],"tech":["JavaScript","HTTP Range","OPFS","SHA-256","MCP"],"en":{"tag":"MEDIA / PRODUCT","short":"Local-first media downloader with interruption recovery and verified chunks.","story":"v1.3.3 adds concurrent Range requests, strict resource validators, persisted checkpoints and adaptive reconnect.","focus":"Resumable transfers, resource integrity, failure handling and cross-platform packaging.","proof":"All four controlled fault-injection tests passed SHA-256 checks across 4.27 GiB of data.","note":"Controlled files do not establish universal website compatibility; Android is beta and access restrictions apply."},"zh":{"tag":"媒体 / 产品","short":"本地优先媒体下载工具，支持中断恢复和分片校验。","story":"v1.3.3 加入有界并发 Range 请求、严格资源验证器、持久化检查点与自适应重连。","focus":"断点续传、资源完整性、故障恢复及跨平台打包。","proof":"4 次受控故障注入测试共校验 4.27 GiB 数据，SHA-256 均匹配。","note":"受控文件测试不代表所有网站均兼容；Android 为 Beta，并遵守访问限制。"},"links":[{"title":"Release v1.3.3","url":"https://github.com/KaiserIIII/videosave/releases/tag/v1.3.3"},{"title":"Integrity evidence","url":"https://github.com/KaiserIIII/videosave/blob/v1.3.3/docs/compatibility-data/v1.3.3-large-file-integrity.json"},{"title":"Product website","url":"https://kaiseriiii.github.io/videosave/"},{"title":"Source","url":"https://github.com/KaiserIIII/videosave"}]},
    {"id":"langbot","name":"LangBot Pipeline","field":"12","group":"systems","domains":["systems","data","verification"],"tech":["Python","SHA-256","SQLite","LangBot"],"en":{"tag":"AI / ATTACHMENT SYSTEM","short":"Version-aware chat attachment ingestion with immutable receipts and durable facts.","story":"Archives bytes, parses bounded formats, binds text to a digest and selects the latest receipt before exposing context.","focus":"File provenance, stale-version prevention, parser fallback and memory boundaries.","proof":"Public Python library and installable LangBot Parser plugin with documented data flow.","note":"Image semantics require a configured vision callback; legacy Office formats need local conversion support."},"zh":{"tag":"AI / 附件系统","short":"面向聊天附件的版本感知导入，保留不可变收据和持久事实。","story":"归档原始字节、有界解析、将文本绑定摘要，并在提供上下文前选择最新收据。","focus":"文件溯源、旧版本隔离、解析回退和记忆边界。","proof":"公开 Python 库、可安装 LangBot Parser 插件及数据流说明。","note":"图片理解依赖已配置的视觉回调；旧版 Office 文件需要本地转换支持。"},"links":[{"title":"Source & data flow","url":"https://github.com/KaiserIIII/langbot-unified-attachment-pipeline"},{"title":"Plugin documentation","url":"https://github.com/KaiserIIII/langbot-unified-attachment-pipeline/tree/main/langbot_plugin"}]}
  ],
  text: {
    en: {
      shotvideosave:"Desktop console",shotzhixu:"Workflow editor",shotcost:"Estimating workspace",cardScreenshot:"Product screenshot",cardProof:"Evidence",cardScope:"Scope",cardEvidence:"Inspect evidence",cardDiagram:"Conceptual flow",cardSource:"Source",cardStatus11:"Released v1.3.3",flow110:"HTTP Range",flow111:"OPFS",flow112:"SHA-256",cardStatus01:"Playable demo",flow010:"Lobby",flow011:"Match state",flow012:"Workshop",cardStatus02:"Open-source system",flow020:"Ingest",flow021:"Retrieve",flow022:"Cite",cardStatus05:"Open-source toolkit",flow050:"Measure",flow051:"Price",flow052:"Appraise",cardStatus03:"Published desktop build",flow030:"Observe",flow031:"Inspect",flow032:"Report",cardStatus12:"Installable plugin",flow120:"Archive",flow121:"Parse",flow122:"Remember",cardStatus04:"Reproduced failure",flow040:"Migrate",flow041:"Check",flow042:"Compare",releaseTest:"fault-injected test files",releaseReceipt:"version-bound receipts",skip:"Skip to content",navWork:"Work",navMap:"Connections",navAbout:"About",navReach:"Get in touch",search:"Search",menu:"Menu",
      eyebrow:"YUE YU  /  GITHUB ENGINEERING LAB",
      heroA:"I like making things.",heroB:"And understanding them.",heroLead:"I'm Yue Yu (于越), an Engineering Management undergraduate at Northeast Forestry University, minoring in Computer Science & Technology.",
      heroSecond:"Try my Python tools for device testing, a JavaScript download manager and a multiplayer card game built with Godot.",discover:"Try the projects",mainSite:"Main site · kaiseriii.tech",
      scroll:"SCROLL TO EXPLORE",edition:"SELECTED WORK · 2026",
      proofKicker:"DOWNLOADS AND DEMOS",proofTitle:"Try my projects.",
      proof1:"Download VideoSave",proof1Description:"Resume a download after a network drop.",proof2:"Play CardCraft",proof2Description:"Build a card and battle the AI in the free solo demo.",proof3:"Try QLDeviceCheck",proof3Description:"Simulate a PLC timeout and retest without hardware.",
      workKicker:"01 / SELECTED WORK",workTitle:"How the projects work.",workSubtitle:"Follow a transfer after a disconnect, trace a citation or check what happens to database permissions after a migration.",
      exploreProject:"Explore case",allProjects:"All projects",product:"Products",systems:"Systems",research:"Research",
      mapKicker:"02 / AN EXPERIMENT",mapTitle:"Follow the connections.",mapSubtitle:"Drag a project, change the lens, or select a node. Different fields often share the same engineering questions.",
      connections:"Connections",mapDrag:"DRAG TO REARRANGE",all:"All",mapHint:"Select or drag a node · use arrow keys to explore",reset:"Reset layout",show:"Inspect project",
      inspectorDefault:"Select a project to see its details.",focus:"THE QUESTION",decision:"WHAT I WORKED ON",evidence:"EVIDENCE YOU CAN OPEN",limitations:"WHAT IT DOESN'T CLAIM",
      next:"Next project",prev:"Previous project",openSource:"Open the project",provenance:"Public project links only. Scope matters.",
      archiveKicker:"03 / THE ARCHIVE",archiveTitle:"More than the highlights.",archiveSubtitle:"A compact index of projects, experiments and open questions.",
      searchPlaceholder:"Find a project, language, or topic",noMatches:"No projects match. Try a broader term.",count:"PROJECTS IN VIEW",
      aboutKicker:"04 / A LITTLE ABOUT ME",aboutTitle:"Between disciplines.",aboutA:"Engineering management taught me to care about constraints, quantities and real environments. Computer science gave me new ways to turn those problems into systems.",
      aboutB:"I learn by shipping tools, studying failures and preserving the evidence — even when it contradicts the original idea.",
      aboutLabel1:"STUDY",aboutVal1:"Northeast Forestry University",aboutLabel2:"FOCUS",aboutVal2:"Systems · Data · Applied Research",
      contactTitle:"Interested in working together?",contactCopy:"Email me about software engineering roles, project details or collaboration.",resumeButton:"One-page résumé",
      contactButton:"Email Yue",sourceButton:"Browse GitHub",footerNote:"Built with HTML, CSS and JavaScript.",commandTitle:"Search the work & evidence",commandHint:"Ask about projects, engineering or experiments",commandHelp:"↑ ↓ Select · Enter Inspect · Esc Close",
      shortcut:"Press ⌘K / Ctrl K to search",opening:"OPEN IN NEW TAB",copied:"Email copied",
      themeLabel:"Light, always.",menuClose:"Close",tagDownload:"GITHUB RELEASES",tagSteam:"STEAM DEMO",tagDevice:"LOCAL DEMO GUIDE",
      metaDescription:"Yue Yu / 于越 — software, game systems, construction computing and reproducible research. Interactive portfolio.",
      mapProject:"Project",mapDomain:"Domain",mapStatus:"Interactive SVG with animated connections",resetDone:"Layout restored"
    },
    zh: {
      shotvideosave:"桌面控制台",shotzhixu:"工作流编辑器",shotcost:"造价工作台",cardScreenshot:"产品实拍",cardProof:"公开证据",cardScope:"适用边界",cardEvidence:"查看证据",cardDiagram:"概念流程",cardSource:"查看源码",cardStatus11:"已发布 v1.3.3",flow110:"分段请求",flow111:"本地检查点",flow112:"完整性校验",cardStatus01:"可玩 Demo",flow010:"房间",flow011:"对局状态",flow012:"创意工坊",cardStatus02:"开源系统",flow020:"导入",flow021:"检索",flow022:"引用",cardStatus05:"开源工具",flow050:"计量",flow051:"组价",flow052:"评价",cardStatus03:"已发布桌面版",flow030:"观测",flow031:"检查",flow032:"报告",cardStatus12:"可安装插件",flow120:"归档",flow121:"解析",flow122:"记忆",cardStatus04:"真实故障复现",flow040:"迁移",flow041:"检查",flow042:"对照",releaseTest:"故障注入测试文件",releaseReceipt:"版本绑定收据",skip:"跳转到正文",navWork:"作品",navMap:"关系图",navAbout:"关于",navReach:"联系我",search:"搜索",menu:"菜单",
      eyebrow:"于越  /  GITHUB 工程实验室",
      heroA:"喜欢做点东西。",heroB:"也想弄清它们。",heroLead:"我是于越，东北林业大学工程管理本科生，辅修计算机科学与技术。",
      heroSecond:"我用 Python 做设备验收工具，用 JavaScript 写下载管理器，也用 Godot 开发 Steam 联机卡牌游戏。",
      discover:"下载与试玩",mainSite:"个人主站 · kaiseriii.tech",
      scroll:"继续向下探索",edition:"精选作品 · 2026",
      proofKicker:"下载与演示",proofTitle:"动手试试。",
      proof1:"下载 VideoSave",proof1Description:"网络中断后，从上次进度继续下载。",proof2:"试玩《卡制工程》",proof2Description:"免费单人试玩，自己造卡，再和 AI 对战。",proof3:"体验 QLDeviceCheck",proof3Description:"无需硬件，模拟 PLC 超时并复测。",
      workKicker:"01 / 精选作品",workTitle:"项目是怎么实现的？",workSubtitle:"从断线后的续传，到回答的引用来源，再到数据库迁移后的权限变化。",
      exploreProject:"展开案例",allProjects:"全部项目",product:"产品",systems:"系统",research:"研究",
      mapKicker:"02 / 一个小实验",mapTitle:"看看它们如何联系。",mapSubtitle:"拖拽项目、切换方向或者点选节点。不同领域常常在解决类似的工程问题。",
      connections:"联系",mapDrag:"拖动节点试试",all:"全部",mapHint:"点击或拖动节点 · 方向键切换项目",reset:"恢复布局",show:"查看项目",
      inspectorDefault:"选择一个项目，看看里面有什么。",focus:"核心问题",decision:"做过什么",evidence:"可打开的证据",limitations:"适用边界",
      next:"下一个项目",prev:"上一个项目",openSource:"打开项目",provenance:"仅链接公开项目，结果应结合其边界阅读。",
      archiveKicker:"03 / 项目索引",archiveTitle:"不只有这些作品。",archiveSubtitle:"还有更多工具、实验和未解的问题。",
      searchPlaceholder:"搜索项目、语言或主题",noMatches:"没找到匹配项目，可以换个关键词。",count:"当前项目数",
      aboutKicker:"04 / 关于我",aboutTitle:"在学科之间探索。",aboutA:"工程管理让我在意现实约束、工程数量与实际环境；计算机科学则提供了把问题转化为系统的新方法。",
      aboutB:"我喜欢做出能使用的工具、研究系统的失败原因，并保存实验依据——即使结果和最初想的不一样。",
      aboutLabel1:"学校",aboutVal1:"东北林业大学",aboutLabel2:"方向",aboutVal2:"软件系统 · 数据 · 应用研究",
      contactTitle:"想进一步聊聊？",contactCopy:"欢迎通过邮件交流软件开发岗位、项目细节或合作机会。",resumeButton:"一页简历",
      contactButton:"邮件联系",sourceButton:"浏览 GitHub",footerNote:"使用 HTML、CSS 和 JavaScript 构建。",commandTitle:"探索项目与公开证据",commandHint:"可以直接问：做过哪些数据库可靠性研究？",commandHelp:"↑ ↓ 选择 · Enter 查看 · Esc 关闭",
      shortcut:"按 ⌘K / Ctrl K 搜索",opening:"在新标签页打开",copied:"邮箱已复制",
      themeLabel:"暖白色，刚刚好。",menuClose:"关闭",tagDownload:"下载发行版",tagSteam:"STEAM 试玩版",tagDevice:"本地演示指南",
      metaDescription:"于越的个人作品集：软件、游戏系统、工程计算与可复现实验。支持交互探索与中英双语。",
      mapProject:"项目",mapDomain:"方向",mapStatus:"带动态连线的交互式 SVG",resetDone:"布局已恢复"
    }
  }
});
