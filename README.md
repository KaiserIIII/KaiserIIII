<a href="https://kaiseriii.tech/"><picture><source media="(prefers-reduced-motion: no-preference)" srcset="./assets/workbench.gif"><img src="./assets/profile-hero.svg" width="100%" alt="于越 · Yue Yu — 工程工具、知识系统与联机游戏 · Open my main site at kaiseriii.tech"></picture></a>

**[个人主站 · kaiseriii.tech](https://kaiseriii.tech/)**　·　[一页简历 / Résumé](https://kaiseriii.tech/resume/)　·　[联系我 / Email](mailto:hello@kaiseriii.me)　·　[GitHub 实验室 / Lab](https://kaiseriiii.github.io/KaiserIIII/)

我是**于越**，东北林业大学工程管理本科生，辅修计算机科学与技术。我用 Python 做设备验收和知识检索，用 JavaScript 处理大文件下载，也用 Godot 做联机卡牌游戏。

I'm **Yue Yu**, an Engineering Management undergraduate at Northeast Forestry University with a minor in Computer Science and Technology. I build tools for device testing, document search and large downloads, and a multiplayer card game on Steam.

**[下载 VideoSave / Download](https://github.com/KaiserIIII/videosave/releases/latest)** · **[试玩《卡制工程》/ Steam demo](https://store.steampowered.com/app/5107690/)** · **[设备验收演示 / Device demo](https://github.com/KaiserIIII/QLDeviceCheck_Generic_WebUI_Linux/blob/main/docs/DEMO.md)**

## 代表作品 · Selected work

### [VideoSave · 视频快存](https://github.com/KaiserIIII/videosave)　<sub>JavaScript · HTTP Range · SHA-256</sub>

断网后，下载器核对远端文件版本，再从本地检查点续传。v1.3.3 的 4 次受控故障测试共校验 4.27 GiB 数据，文件哈希全部匹配。

After a disconnect, VideoSave checks the remote file version before resuming from a local checkpoint. All four controlled fault-injection tests in v1.3.3 matched the expected hashes across 4.27 GiB.

[桌面界面 / Screenshot](https://github.com/KaiserIIII/videosave/blob/v1.3.3/docs/screenshots/console-desktop.png) · [测试数据 / Test data](https://github.com/KaiserIIII/videosave/blob/v1.3.3/docs/compatibility-data/v1.3.3-large-file-integrity.json) · [续传设计 / Case study](https://kaiseriiii.github.io/KaiserIIII/?case=videosave)

### [CardCraft · 卡制工程](https://github.com/KaiserIIII/cardcraft-engineering-portfolio)　<sub>Godot · Steamworks · P2P</sub>

联机时，如果首个数据包丢失，对手就可能看不到自定义卡面。我用接收确认和重试补传卡面，并把房间管理和对局消息校验写进了工程笔记。

A dropped first packet could leave a player without their opponent’s card art. I added acknowledgements and retries for missing images. The public engineering notes also cover lobby cleanup and match message validation.

[免费单人试玩 / Solo demo](https://store.steampowered.com/app/5107690/) · [游戏本体 / Full game](https://store.steampowered.com/app/4338300/) · [项目介绍 / Overview](https://kaiseriii.tech/projects/cardcraft/) · [联机设计 / Networking](https://kaiseriiii.github.io/KaiserIIII/?case=cardcraft)

### [知序 · Zhixu](https://github.com/KaiserIIII/zhixu)　<sub>FastAPI · SQLAlchemy · RAG</sub>

团队可以搭建文档检索流程，从回答中的引用回到原文。使用临时数据库和模拟服务的测试覆盖租户隔离、引用和任务恢复，记录了 120 项后端和 33 项前端测试通过。

Teams can build retrieval workflows and trace answers back to source passages. Tests cover tenant isolation, citations and recovery. The recorded run passed 120 backend and 33 frontend tests using temporary databases and simulated services.

[流程编辑器 / Screenshot](https://github.com/KaiserIIII/zhixu/blob/main/docs/images/workflow.jpg) · [测试记录 / Tests](https://github.com/KaiserIIII/zhixu/blob/main/docs/verification.md) · [检索设计 / Retrieval](https://kaiseriiii.github.io/KaiserIIII/?case=zhixu)

### [QLDeviceCheck · 设备验收](https://github.com/KaiserIIII/QLDeviceCheck_Generic_WebUI_Linux)　<sub>Python · Modbus · Web</sub>

无需接入硬件。演示里有三台模拟设备，其中一台 PLC 超时。修复后只复测这一台，并在报告中保留原始结果和复测范围。

The demo simulates a PLC timeout on one of three devices. Retest just that device after the fix and compare both reports to see exactly which checks ran again.

[演示步骤 / Run the demo](https://github.com/KaiserIIII/QLDeviceCheck_Generic_WebUI_Linux/blob/main/docs/DEMO.md) · [工作台 / Screenshot](https://github.com/KaiserIIII/QLDeviceCheck_Generic_WebUI_Linux/blob/main/docs/screenshots/overview.png) · [项目介绍 / Overview](https://kaiseriii.tech/projects/qldevicecheck/)

## 更多工程项目 · More engineering work

- **[Construction Cost Analyzer](https://github.com/KaiserIIII/construction-cost-analyzer)** · Python<br>
  从工程量和单价生成工程量清单，导出时保留计价依据。Build a bill of quantities from measurements and unit rates, with pricing assumptions in the export. [工作台 / UI](https://github.com/KaiserIIII/construction-cost-analyzer/blob/main/docs/images/workspace.jpg) · [在线算例 / Interactive example](https://kaiseriii.tech/projects/construction-cost-analyzer/lab/) · [实现 / Case](https://kaiseriiii.github.io/KaiserIIII/?case=cost)
- **[WiFiScope](https://github.com/KaiserIIII/WiFiScope)** · Python / Tk<br>
  记录 Wi-Fi 信号，检查 TCP 和 TLS 连接，生成脱敏报告。Map Wi-Fi signal strength, check TCP and TLS connections and export redacted reports. [Windows 便携版 / Download](https://github.com/KaiserIIII/WiFiScope/releases/latest) · [实现 / Case](https://kaiseriiii.github.io/KaiserIIII/?case=wifiscope)
- **[LangBot Attachment Pipeline](https://github.com/KaiserIIII/langbot-unified-attachment-pipeline)** · SQLite / SHA-256<br>
  同名附件更新后，按内容哈希读取对应版本，避免混入旧文档。Match attachments by content hash so a revised document stays separate from older files with the same name. [插件 / Plugin](https://github.com/KaiserIIII/langbot-unified-attachment-pipeline/tree/main/langbot_plugin) · [实现 / Case](https://kaiseriiii.github.io/KaiserIIII/?case=langbot)
- **[MigrationWitness](https://github.com/KaiserIIII/migrationwitness)** · PostgreSQL / SQL<br>
  在 PostgreSQL 16 和 17 上复现了 pg-osc 迁移成功后业务账号丢失读写权限的问题。In six controlled runs, pg-osc exited successfully but the application role lost read and write access. [对照实验 / Controls](https://github.com/KaiserIIII/migrationwitness/blob/main/PG_OSC_197_RESULTS.md) · [实现 / Case](https://kaiseriiii.github.io/KaiserIIII/?case=migrationwitness)

<details>
<summary><b>研究与复现 · Research and reproducibility</b></summary>

- [ReproShift](https://github.com/KaiserIIII/reproshift-artifact) — 历史 Python 依赖的兼容性与约束修复。Dependency resolution and constraint repair in historical Python environments.
- [Return-to-Source Hysteresis](https://github.com/KaiserIIII/return-to-source-hysteresis) — 测试时自适应后，模型回到原分布时的行为。How adapted models behave when inputs return to the source distribution.
- [Research Discovery](https://github.com/KaiserIIII/research-discovery) · [CS Nature Paper](https://github.com/KaiserIIII/cs-nature-paper-skill) — 从选题到实验记录和结论溯源。Tools for research questions, protocols and tracing claims back to results.

</details>

<details>
<summary><b>工程实验室与项目索引 · Interactive lab and project index</b></summary>

[互动导览 / Guided tour](https://kaiseriiii.github.io/KaiserIIII/?trail=verify&note=1) · [权限实验 / Permissions](https://kaiseriiii.github.io/KaiserIIII/?lab=permission#lab) · [租户隔离 / Tenant isolation](https://kaiseriiii.github.io/KaiserIIII/?lab=retrieval#lab) · [项目对比 / Compare](https://kaiseriiii.github.io/KaiserIIII/?compare=zhixu,migrationwitness#compare)

**测试工具 / Testing** · [DeskTrace](https://github.com/KaiserIIII/desktrace) · [ImportProof](https://github.com/KaiserIIII/importproof) · [CancelProof](https://github.com/KaiserIIII/cancelproof) · [PatchVerdict](https://github.com/KaiserIIII/patchverdict-lab) · [Calendar Migration Auditor](https://github.com/KaiserIIII/calendar-migration-auditor)

**工作流 / Workflows** · [RelayDesk](https://github.com/KaiserIIII/relaydesk) · [CourseRelay](https://github.com/KaiserIIII/courserelay) · [Claude ↔ Codex](https://github.com/KaiserIIII/claude-codex-bridge)

**早期原型 / Prototypes** · [将军模拟器](https://github.com/KaiserIIII/jiangjun) · [校园无人机巡检 / UAV inspection](https://github.com/KaiserIIII/-UAV-inspection-task-management-system-in-college-parks)

<img src="./assets/project-atlas.svg" width="100%" alt="Project map connecting software, data and research">
<img src="./assets/live-dashboard.svg" width="100%" alt="Public repository and language statistics">

[实验室源码 / Lab source](https://github.com/KaiserIIII/KaiserIIII/tree/main/experience) · [自动检查 / Checks](https://github.com/KaiserIIII/KaiserIIII/actions) · [展示规范 / Design](./docs/PORTFOLIO_STANDARD.md)

</details>

**[kaiseriii.tech](https://kaiseriii.tech/)** · [项目集 / Projects](https://kaiseriii.tech/projects/) · [hello@kaiseriii.me](mailto:hello@kaiseriii.me)
