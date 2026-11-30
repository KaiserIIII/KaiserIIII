# Yue Yu · 于越

**Engineering Management × Computer Science**  
Northeast Forestry University · 东北林业大学 · Computer Science & Technology minor

I build software for real engineering problems, then test what breaks.  
将真实的工程问题转化为软件，并通过实验验证系统的边界。

[**Explore interactive portfolio ↗**](https://kaiseriiii.github.io/KaiserIIII/) · [Steam demo](https://store.steampowered.com/app/4338300/) · [Personal website](https://kaiseriii.tech/) · [Repositories](https://github.com/KaiserIIII?tab=repositories)

---

<p align="center"><a href="https://kaiseriiii.github.io/KaiserIIII/"><img src="./assets/profile-hero.svg" width="100%" alt="Yue Yu — personal engineering notebook. Open the interactive portfolio."/></a></p>

### 01 / Selected work · 代表作品

Seven representative projects, each with inspectable evidence and a stated scope. / 七项代表作品，每项提供公开证据与适用边界。

| Project / 项目 | Evidence & scope / 证据与边界 |
| :--- | :--- |
| **[VideoSave](https://github.com/KaiserIIII/videosave)**<br>JavaScript · HTTP Range · MCP<br>Released v1.3.3 / 已发布<br>Resumable local media transfer / 本地媒体续传 | [11 assets; 4.27 GiB fault-injection tests / 11 个发布资产；4.27 GiB 故障注入文件](https://github.com/KaiserIIII/videosave/blob/v1.3.3/docs/compatibility-data/v1.3.3-large-file-integrity.json) · [Case / 拆解](https://kaiseriiii.github.io/KaiserIIII/?case=videosave)<br><sub>Android beta; controlled tests ≠ universal compatibility. / Android 为 Beta；测试不代表全站兼容。</sub> |
| **[CardCraft Engineering](https://github.com/KaiserIIII/cardcraft-engineering-portfolio)**<br>Godot · Steamworks · P2P<br>Playable demo / 可玩 Demo<br>Multiplayer card game and Workshop / 联机卡牌游戏与创意工坊 | [Steam demo / 公开试玩](https://store.steampowered.com/app/4338300/) · [Case / 拆解](https://kaiseriiii.github.io/KaiserIIII/?case=cardcraft)<br><sub>Full game source is private. / 完整游戏源码未公开。</sub> |
| **[Zhixu / 知序](https://github.com/KaiserIIII/zhixu)**<br>FastAPI · RAG · SQLAlchemy<br>Open-source system / 开源系统<br>Tenant-scoped knowledge workflows / 多租户知识工作流 | [120 backend + 33 frontend tests / 153 项测试记录](https://github.com/KaiserIIII/zhixu/blob/main/docs/verification.md) · [Case / 拆解](https://kaiseriiii.github.io/KaiserIIII/?case=zhixu)<br><sub>Dated fixtures, not production-scale validation. / 受控测试，不等于生产验收。</sub> |
| **[Construction Cost Analyzer](https://github.com/KaiserIIII/construction-cost-analyzer)**<br>Python · Decimal · BOQ<br>Open-source toolkit / 开源工具<br>Auditable measurement, rates and appraisal / 计量、组价与开发评价 | [1,500 official ONS index observations / 1,500 条官方指数观测值](https://github.com/KaiserIIII/construction-cost-analyzer/blob/main/docs/data-sources.md) · [Case / 拆解](https://kaiseriiii.github.io/KaiserIIII/?case=cost)<br><sub>Educational and analytical; no universal regulatory compliance. / 学习分析用途，不代表普遍合规。</sub> |
| **[WiFiScope](https://github.com/KaiserIIII/WiFiScope)**<br>Python · TCP/TLS · PCAP<br>Published desktop build / 已发布桌面版<br>Local network evidence / 本地网络证据 | [Windows portable release / Windows 便携版](https://github.com/KaiserIIII/WiFiScope/releases/latest) · [Case / 拆解](https://kaiseriiii.github.io/KaiserIIII/?case=wifiscope)<br><sub>Physical network coverage is bounded. / 实际网络覆盖有限。</sub> |
| **[LangBot Pipeline](https://github.com/KaiserIIII/langbot-unified-attachment-pipeline)**<br>Python · SQLite · SHA-256<br>Installable plugin / 可安装插件<br>Version-aware attachment ingestion / 版本感知附件解析 | [Library + parser plugin / 公开库与解析插件](https://github.com/KaiserIIII/langbot-unified-attachment-pipeline/tree/main/langbot_plugin) · [Case / 拆解](https://kaiseriiii.github.io/KaiserIIII/?case=langbot)<br><sub>Vision needs a configured callback. / 图片理解需要配置视觉回调。</sub> |
| **[MigrationWitness](https://github.com/KaiserIIII/migrationwitness)**<br>PostgreSQL · SQL · Python<br>Reproduced failure / 真实故障复现<br>Migration privilege regression / 迁移权限回归 | [PostgreSQL 16/17 experiments / 实验与对照](https://github.com/KaiserIIII/migrationwitness/blob/main/PG_OSC_197_RESULTS.md) · [Case / 拆解](https://kaiseriiii.github.io/KaiserIIII/?case=migrationwitness)<br><sub>Specific regression, not every migration tool. / 针对特定工具和问题。</sub> |

**Product views / 真实产品界面:** [VideoSave desktop](https://github.com/KaiserIIII/videosave/blob/v1.3.3/docs/screenshots/console-desktop.png) · [Zhixu workflow](https://github.com/KaiserIIII/zhixu/blob/main/docs/images/workflow.jpg) · [Cost Analyzer workspace](https://github.com/KaiserIIII/construction-cost-analyzer/blob/main/docs/images/workspace.jpg). Screenshots are source artifacts, not benchmark results.

<details>
<summary><b>Verification workflows / 持续集成</b></summary>

[![VideoSave verification](https://github.com/KaiserIIII/videosave/actions/workflows/verify.yml/badge.svg?branch=main)](https://github.com/KaiserIIII/videosave/actions/workflows/verify.yml) [![Portfolio workflow](https://github.com/KaiserIIII/KaiserIIII/actions/workflows/experience.yml/badge.svg?branch=main)](https://github.com/KaiserIIII/KaiserIIII/actions/workflows/experience.yml) [![Cost analyzer workflow](https://github.com/KaiserIIII/construction-cost-analyzer/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/KaiserIIII/construction-cost-analyzer/actions/workflows/test.yml) [![Zhixu workflow](https://github.com/KaiserIIII/zhixu/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/KaiserIIII/zhixu/actions/workflows/ci.yml) [![WiFiScope workflow](https://github.com/KaiserIIII/WiFiScope/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/KaiserIIII/WiFiScope/actions/workflows/ci.yml) [![MigrationWitness workflow](https://github.com/KaiserIIII/migrationwitness/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/KaiserIIII/migrationwitness/actions/workflows/ci.yml)

Workflow badges report hosted checks, not production readiness. / CI 通过不代表生产环境验收。

</details>

Want a quick introduction? / 想快速了解我的作品？[Follow a guided story / 双语互动导览 ↗](https://kaiseriiii.github.io/KaiserIIII/?trail=verify&note=1)

Curious how projects connect? / 想知道两个不同领域的项目有什么联系？[Explore a side-by-side comparison ↗](https://kaiseriiii.github.io/KaiserIIII/?compare=zhixu,migrationwitness#compare)

Try a real interaction / 亲手运行两个简化的工程故障实验：[Reliability Lab ↗](https://kaiseriiii.github.io/KaiserIIII/?lab=permission#lab) · [Tenant Boundary ↗](https://kaiseriiii.github.io/KaiserIIII/?lab=retrieval#lab)

<details>
<summary><b>Engineering evidence / 工程证据矩阵</b></summary>

<img src="./assets/evidence-board.svg" width="100%" alt="Documented engineering evidence, with public artifacts and verification scope." />

</details>

### 02 / Research & reproducibility · 实验与研究

I like experiments that reveal *why* something fails or behaves unexpectedly. I try to keep the methods and limitations alongside the code. 我会保留实验方法、真实环境记录和不符合预期的结果，而不是只留下漂亮的结论。

- **[MigrationWitness](https://github.com/KaiserIIII/migrationwitness)** — a real PostgreSQL 16/17 migration-permission regression and independent application-contract checks. / 数据库迁移权限问题的实证复现。
- **[ReproShift](https://github.com/KaiserIIII/reproshift-artifact)** — reproducibility and dependency compatibility across historical Python environments. / 历史依赖环境与可复现性。
- **[Return-to-Source Hysteresis](https://github.com/KaiserIIII/return-to-source-hysteresis)** — test-time adaptation experiments, including negative findings. / 测试时自适应实验。
- **[CS Nature Paper Skill](https://github.com/KaiserIIII/cs-nature-paper-skill)** — research workflows, evidence tracking and experimental review. / 科研流程与证据管理。

### 03 / Explore the system · 交互作品集

<p align="center">
  <img src="./assets/project-atlas.svg" width="100%" alt="An editorial map connecting software architecture, data, verification and research to representative public repositories."/>
</p>

**Search the work, not a skill score:** press Ctrl/⌘ K in the portfolio and ask about database reliability, published products, or construction computing. The local bilingual retrieval engine links each result to its source and limits.

There's also an [interactive portfolio ↗](https://kaiseriiii.github.io/KaiserIIII/) with original motion graphics, draggable relationships, a searchable archive, **side-by-side project comparisons**, and source-linked system blueprints. [Source ↗](https://github.com/KaiserIIII/KaiserIIII/tree/main/experience)

也可以打开[在线交互作品集 ↗](https://kaiseriiii.github.io/KaiserIIII/)看看动态设计、可比较的项目关系、快捷搜索、中英双语和可以逐步探索的系统剖面；[完整源码](https://github.com/KaiserIIII/KaiserIIII/tree/main/experience)可以直接查看。

<details>
<summary><b>More projects / 更多项目</b></summary>

**Earlier prototypes / 早期原型:** [General Simulator](https://github.com/KaiserIIII/jiangjun) · [Campus UAV Inspection Manager](https://github.com/KaiserIIII/-UAV-inspection-task-management-system-in-college-parks) · [Claude ↔ Codex Bridge](https://github.com/KaiserIIII/claude-codex-bridge). Aseprite Builder is a fork and is not presented as an original product.

**Software & tools:** [QLDeviceCheck](https://github.com/KaiserIIII/QLDeviceCheck_Generic_WebUI_Linux) · [ImportProof](https://github.com/KaiserIIII/importproof) · [DeskTrace](https://github.com/KaiserIIII/desktrace) · [CancelProof](https://github.com/KaiserIIII/cancelproof) · [LangBot Attachment Pipeline](https://github.com/KaiserIIII/langbot-unified-attachment-pipeline)

**Research & workflows:** [Research Discovery](https://github.com/KaiserIIII/research-discovery) · [Calendar Migration Auditor](https://github.com/KaiserIIII/calendar-migration-auditor) · [RelayDesk](https://github.com/KaiserIIII/relaydesk) · [CourseRelay](https://github.com/KaiserIIII/courserelay)

**Public GitHub metadata:** The following image is generated from public-repository data only, not a score of ability.

<img src="./assets/live-dashboard.svg" width="100%" alt="Public GitHub repositories and source language distribution."/>

</details>

<p align="center"><sub>Curiosity across disciplines · Build / Test / Learn</sub></p>

<sub>[Editorial & engineering standard / 展示与工程规范](./docs/PORTFOLIO_STANDARD.md) · [Verification / 验证记录](https://github.com/KaiserIIII/KaiserIIII/actions)</sub>
