# Yue Yu · 于越

**Engineering Management × Computer Science**  
Northeast Forestry University · 东北林业大学 · Computer Science & Technology minor

I build software for real engineering problems, then test what breaks.  
将真实的工程问题转化为软件，并通过实验验证系统的边界。

[**Explore interactive portfolio ↗**](https://kaiseriiii.github.io/KaiserIIII/) · [Steam demo](https://store.steampowered.com/app/4338300/) · [Personal website](https://kaiseriii.tech/) · [Repositories](https://github.com/KaiserIIII?tab=repositories)

---

### At a glance / 成果速览

| [**4.27 GiB**](https://github.com/KaiserIIII/videosave/blob/v1.3.3/docs/compatibility-data/v1.3.3-large-file-integrity.json) | [**153**](https://github.com/KaiserIIII/zhixu/blob/main/docs/verification.md) | [**1,500**](https://github.com/KaiserIIII/construction-cost-analyzer/blob/main/docs/data-sources.md) | [**12**](https://github.com/KaiserIIII/migrationwitness/blob/main/PG_OSC_197_RESULTS.md) | [**Steam ↗**](https://store.steampowered.com/app/4338300/) |
| :--- | :--- | :--- | :--- | :--- |
| VideoSave fault-injected test files<br>下载故障注入测试 | Zhixu backend + frontend tests<br>知识库验证 | ONS construction index observations<br>官方建筑价格指数 | PostgreSQL migration & control runs<br>迁移与对照实验 | Playable demo<br>可试玩产品 |

[![VideoSave verification](https://github.com/KaiserIIII/videosave/actions/workflows/verify.yml/badge.svg?branch=main)](https://github.com/KaiserIIII/videosave/actions/workflows/verify.yml) [![Portfolio workflow](https://github.com/KaiserIIII/KaiserIIII/actions/workflows/experience.yml/badge.svg?branch=main)](https://github.com/KaiserIIII/KaiserIIII/actions/workflows/experience.yml) [![Cost analyzer workflow](https://github.com/KaiserIIII/construction-cost-analyzer/actions/workflows/test.yml/badge.svg?branch=main)](https://github.com/KaiserIIII/construction-cost-analyzer/actions/workflows/test.yml) [![Zhixu workflow](https://github.com/KaiserIIII/zhixu/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/KaiserIIII/zhixu/actions/workflows/ci.yml) [![WiFiScope workflow](https://github.com/KaiserIIII/WiFiScope/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/KaiserIIII/WiFiScope/actions/workflows/ci.yml) [![MigrationWitness workflow](https://github.com/KaiserIIII/migrationwitness/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/KaiserIIII/migrationwitness/actions/workflows/ci.yml)

<sub>Workflow badges report hosted checks, not production readiness. Figures link to their documented scope; index observations are not completed projects.</sub>

<p align="center">
  <a href="https://kaiseriiii.github.io/KaiserIIII/" title="Open the interactive portfolio">
    <img src="./assets/portrait-motion.gif" width="76%" alt="Yue Yu / 于越 — editorial motion portrait. Click to explore the interactive portfolio."/>
  </a>
</p>

**Explore by interest / 按兴趣探索:** [Built environment](https://kaiseriiii.github.io/KaiserIIII/?case=cost) · [Knowledge systems](https://kaiseriiii.github.io/KaiserIIII/?case=zhixu) · [Network evidence](https://kaiseriiii.github.io/KaiserIIII/?case=wifiscope) · [Reliability lab](https://kaiseriiii.github.io/KaiserIIII/?lab=permission#lab)

### 01 / Selected work · 代表作品

**[VideoSave / 视频快存](https://github.com/KaiserIIII/videosave)** · [Product site / 产品官网](https://kaiseriiii.github.io/videosave/)

**Released v1.3.3 · 29 Nov 2026** — MIT-licensed local-first media downloader with resumable HTTP Range transfers, SHA-256 checkpoints, adaptive reconnect and a local MCP server. The release provides 11 assets; its controlled fault-injection report covers 4.27 GiB of files.

**2026-11-29 发布 v1.3.3**：本地优先媒体下载工具，支持断点续传、分片校验、自适应重连与 MCP。11 项发布资产，公开测试记录覆盖 4.27 GiB 故障注入文件。Android 为 Beta；受控测试不代表全站兼容。

[Release / 版本下载](https://github.com/KaiserIIII/videosave/releases/tag/v1.3.3) · [Integrity report / 完整性记录](https://github.com/KaiserIIII/videosave/blob/v1.3.3/docs/compatibility-data/v1.3.3-large-file-integrity.json) · [Interactive architecture / 系统拆解](https://kaiseriiii.github.io/KaiserIIII/?case=videosave)

**[LangBot Unified Attachment Pipeline](https://github.com/KaiserIIII/langbot-unified-attachment-pipeline)** — Python library and installable parser plugin for immutable file receipts, digest-bound parsing and newest-version memory. / 面向 AI 聊天附件的版本感知解析、文件溯源与记忆隔离。

[Plugin / 插件说明](https://github.com/KaiserIIII/langbot-unified-attachment-pipeline/tree/main/langbot_plugin) · [Interactive architecture / 系统拆解](https://kaiseriiii.github.io/KaiserIIII/?case=langbot)

<table>
  <tr>
    <td width="50%" valign="top">
      <b><a href="https://github.com/KaiserIIII/cardcraft-engineering-portfolio">CardCraft Engineering</a></b><br/>
      <sub>Game development · Godot · Steam</sub><br/><br/>
      Steam demo, multiplayer state validation, Workshop integration, save migration and release workflows.<br/>
      卡牌游戏、Steam 联机、创意工坊及发布工程。<br/><br/>
      <a href="https://store.steampowered.com/app/4338300/">Playable Steam demo ↗</a>
    </td>
    <td width="50%" valign="top">
      <b><a href="https://github.com/KaiserIIII/zhixu">Zhixu / 知序</a></b><br/>
      <sub>Backend · FastAPI · RAG</sub><br/><br/>
      Self-hosted knowledge system with tenant isolation, hybrid retrieval, citations and versioned workflows. 120 backend + 33 frontend tests documented.<br/>
      多租户知识系统、检索溯源和可视化流程。<br/><br/>
      <a href="https://github.com/KaiserIIII/zhixu/blob/main/docs/verification.md">Verification notes ↗</a>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <b><a href="https://github.com/KaiserIIII/WiFiScope">WiFiScope</a></b><br/>
      <sub>Network protocols · Python · Desktop</sub><br/><br/>
      Local-first network investigation built around bounded checks, PCAP evidence, and privacy-aware reporting.<br/>
      网络调查、数据取证和本地优先工具设计。<br/><br/>
      <a href="https://github.com/KaiserIIII/WiFiScope/releases/latest">Windows release ↗</a>
    </td>
    <td valign="top">
      <b><a href="https://github.com/KaiserIIII/construction-cost-analyzer">Construction Cost Analyzer</a></b><br/>
      <sub>Built environment · Quantification · Python</sub><br/><br/>
      Auditable quantity takeoff, unit rates, BOQs and appraisal. 1,500 official ONS index observations; bilingual Excel and report exports.<br/>
      从工程计量到组价和开发评价的计算工具。<br/><br/>
      <a href="https://github.com/KaiserIIII/construction-cost-analyzer/blob/main/docs/course-methods.md">Methods & assumptions ↗</a>
    </td>
  </tr>
</table>

Take a closer look / 交互式系统拆解：[CardCraft](https://kaiseriiii.github.io/KaiserIIII/?case=cardcraft) · [Zhixu](https://kaiseriiii.github.io/KaiserIIII/?case=zhixu) · [WiFiScope](https://kaiseriiii.github.io/KaiserIIII/?case=wifiscope) · [Cost Analyzer](https://kaiseriiii.github.io/KaiserIIII/?case=cost)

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
