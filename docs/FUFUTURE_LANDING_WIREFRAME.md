# FUFUTURE 经济模型｜投资人展示落地页文稿本（Wireframe + Copy Deck）
> 目标：把“公司结构与融资逻辑”讲清楚，并让手续费→分配→回购销毁的链路一眼可核算。  
> Goal: Explain the dual-entity structure & financing logic, and make the fee → allocation → buyback/burn flow auditable at a glance.

---

## 0. 范围与原则｜Scope & Principles
- **只读展示交互**：允许滚动叙事、锚点跳转、折叠/展开、tooltip/脚注、联动高亮；**不允许**滑杆、输入框、切换情景导致内容口径变化。
- **内容不“藏”**：关键数字默认可见；解释性内容用 tooltip/脚注承载，但不把核心结论塞进折叠里。
- **专业 + 克制的科技感**：交易所/区块链语境；背景可有“原始科技”元素（网格、噪点、低对比渐变），但不炫技、不花哨。
- **亮色优先**：默认亮色；暗色模式作为可切换主题。
- **主题色**：`#C6FE61` 用于强调与状态，不做大面积浅底铺色，避免亮色模式可读性问题。

---

## 0.1 技术实现建议｜Implementation Stack (Recommended)
> 定位：独立展示落地页（像“华丽但专业的可交互 PPT”），内容为主、交互为辅、需要优秀首屏性能与可维护性。

### A. 推荐方案（内容优先、静态导出、性能最好）
- **框架/构建**：Astro（静态站点导出）
  - 原因：内容型页面 + scrollytelling 非常适合 Astro 的“静态为主 + 局部岛屿交互（Islands）”，首屏更轻、更快。
- **交互实现**：优先 Vanilla JS/TS（scrollspy、折叠/弹层、主题/语言切换、轻 3D）
  - 原因：本项目交互是“展示型”，用最少的前端运行时代码即可达到专业效果，性能与维护都更稳。
- **内容组织**：Astro 组件 + 结构化数据（例如 `data/*.json`），需要更强编辑体验时再引入 MDX
- **样式**：Tailwind CSS + CSS Variables（做 Light/Dark 与主题色体系）
- **动效**（克制、服务理解）：
  - CSS transition / 少量 requestAnimationFrame（用于 hover、数字轻动效、logo 轻 3D）
  - 若需要更强滚动驱动：再引入 GSAP + ScrollTrigger（仅用于一两处重点）
- **图表/可视化**：
  - 首选：SVG/CSS（资金流向、比例对比、标注联动，最轻量且风格可控）
  - 需要更复杂图表时：再引入 ECharts（移动端稳定、效率高）
- **国际化（中英双语）**：
  - 默认中文；英文作为并行文案字段（例如 `copy.zh` / `copy.en`），用前端轻量 toggle 切换
  - 不强依赖路由级 i18n（避免复杂度），除非未来需要 SEO 的 `/en` 路径
- **部署**：Cloudflare Pages / Vercel / Netlify（纯静态，无后端）

### B. 备选方案（生态最成熟、i18n/图片优化更强）
- **框架/构建**：Next.js（App Router）+ 静态导出（或 Vercel SSR）
- **适用场景**：后续要做更完整的 i18n 路由、图片/字体优化策略更精细、或要接入 CMS 预览流

### 关键工程约束（与“只读展示”一致）
- 页面不提供任何“改变测算口径”的控件；交互仅限：锚点导航、折叠说明、tooltip/脚注、联动高亮、主题/语言切换。
- “VC-only”内容默认做**受限说明弹层**（不展示细则）。如未来需要门槛访问，可加构建期开关（环境变量控制展示层级），但不作为当前版本必需。

---

## 1. 视觉语言建议｜Visual Direction
### 1.1 参考图可借鉴点（抽象成可复用语言）
- **大圆角信息卡 + 低对比底色**（参考 dashboard 图）：适合 KPI 数字、事实面板、情景测算表格容器。
- **极简线性图形 + 局部高亮**：用灰阶承载结构，用主题绿做“当前焦点/关键路径”。
- **轻趣味但克制**：用“微小动效 + 细节纹理”带一点趣味（hover 浮起、数字轻微滚动、路径高亮流动），不要插画式夸张。
- **暗色玻璃感卡片**（参考深色图）：暗色模式可用微弱玻璃/阴影与噪点，强化科技感。

### 1.2 颜色（建议，不是定稿）
- **Light**
  - 背景：近白/雾白（避免纯白刺眼）
  - 文字：深灰（优先可读性）
  - 分割/边框：浅灰线
  - 强调：`#C6FE61`（用于徽标、关键数字底条、选中态描边、少量强调块）
- **Dark**
  - 背景：深灰黑 + 低对比渐变
  - 文字：近白
  - 强调：`#C6FE61`（更适合作为主要强调色）

### 1.3 背景（“原始科技”但不抢戏）
- 低对比网格（1px 线，透明度极低）
- 角落渐变光晕（轻微绿色/青色偏移）
- 轻噪点（grain）提升质感
- 背景元素永远服务于“内容可读”，在正文区域压到极弱

---

## 2. 页面结构｜Page Structure (Scrollytelling + Anchors)
### 2.1 顶部固定区（Header）
- 左：FUFUTURE / Tradestone 标识（或简化 wordmark）
- 中：锚点导航（滚动高亮当前章节）
- 右：主题切换（Light/Dark）、语言切换（ZH/EN，默认 ZH）

### 2.2 全局粘性摘要条（Sticky Summary）
用于跨屏保持“全局感”，但不引入可变参数。
- 摘要条内容（固定口径）：
  - 手续费 = 全部营收
  - 分配：20% Tradestone / 80% fufuture
  - 对标代币：1 亿（股权代币）/ 50 亿（FU 映射代币）
- 在不同章节可轻微切换强调（例如进入“融资事实”时突出“1亿股权代币 + 两轮融资”）

### 2.3 章节顺序（建议）
1) Hero：一句话总览（Dual-Entity + Fee→Buyback/Burn）
2) 公司结构（Tradestone vs fufuture）
3) 营收结构（手续费与费率口径）
4) 分配与应用（20/80 → 100% 回购销毁）
5) 融资与代币化事实（重点）
6) 关键对比（1:4 vs 1:50）
7) 两组情景测算（10亿/天 & 100亿/天）
8) DAO 组织设想（作为解释性结论）
9) 风险与合规说明（克制收尾）

---

## 3. 逐屏文稿与线框｜Screen-by-Screen Script
> 说明：每屏遵循 “1 句话结论 + 3 个关键数字/事实 + 1 个主图（或主结构）”。

### 屏 1｜开场总览（Hero）
**主标题（ZH）**：FUFUTURE 经济模型：双主体结构 + 手续费驱动的回购销毁  
**Title (EN)**: FUFUTURE Token Economics: Dual-Entity Structure & Fee-Driven Buyback/Burn

**一句话结论（ZH）**：产品营收仅来自手续费，按 20%/80% 分配并 100% 用于回购销毁，结构清晰、可核算。  
**One-liner (EN)**: Fees are the only revenue source, allocated 20%/80% and fully used for buyback & burn—clean and auditable.

**关键徽章（默认可见）**
- 仅手续费营收 / Fees-only revenue
- 20% Tradestone / 80% fufuture
- 100% 回购销毁 / 100% Buyback & Burn

**主图**：极简“手续费 → 两条分支 → Buyback & Burn”流向示意（灰阶为结构，主题绿标注关键路径）

交互：
- 向下滚动提示（微动效）
- 主图在进入可视区时做一次轻微路径高亮动画（克制）

---

### 屏 2｜公司结构（双主体）
**标题（ZH）**：公司结构：技术与协议 vs 产品与运营  
**Title (EN)**: Company Structure: Protocol/Tech vs Product/Operations

**一句话结论（ZH）**：Tradestone 提供技术与融资能力；fufuture 负责产品运营与增长。  
**One-liner (EN)**: Tradestone drives protocol/tech and fundraising; fufuture runs product operations and growth.

**主结构（左右对照卡）**
- Tradestone（协议提供方）
  - 技术交付 / Tech delivery
  - 融资与股权代币 / Fundraising & equity token
- fufuture（产品运行方）
  - 产品运营 / Product operations
  - 市场与增长 / Market & growth

交互：
- hover/点按卡片：高亮该主体在后续章节中相关的路径与数据（联动高亮，不改变内容）

---

### 屏 3｜营收结构（手续费即全部营收）
**标题（ZH）**：营收结构：手续费 = 产品全部营收  
**Title (EN)**: Revenue Model: Trading Fees = Total Revenue

**一句话结论（ZH）**：所有营收均来自交易手续费，费率按行业惯例收取。  
**One-liner (EN)**: All revenue comes from trading fees, charged per market convention.

**费率（默认直接展示，不折叠）**
- 期权：`1‰`（千分之一 = 0.1%） / Options: `1‰` (= 0.1%)
- 合约：`5‱`（万分之五 = 0.05%） / Perps/Futures: `5‱` (= 0.05%)

交互：
- tooltip/脚注：解释符号（‰/‱）的换算，避免歧义（注意：`5‱ = 万分之五 = 0.05%`）

---

### 屏 4｜营收分配与应用（20/80 → 100% 回购销毁）
**标题（ZH）**：分配与应用：手续费的每一美元都有去向  
**Title (EN)**: Allocation & Use: Every Dollar of Fees Has a Destination

**一句话结论（ZH）**：20% 分配给 Tradestone 用于回购销毁其股权代币；80% 分配给 fufuture 用于回购销毁 FU（积分与代币 1:1 映射）。  
**One-liner (EN)**: 20% goes to Tradestone to buyback/burn its equity token; 80% goes to fufuture to buyback/burn FU (points map 1:1 to the token).

**主图（资金流向图 / Sankey-like Flow）**
- Fee Revenue（100%）
  - 20% → Tradestone → 100% Buyback & Burn（Equity Token）
  - 80% → fufuture → 100% Buyback & Burn（FU / Token）

交互：
- hover 路径：高亮对应说明文本与“对标代币数量”标签

---

### 屏 5｜融资与代币化事实（重点屏）
**标题（ZH）**：Tradestone 融资与股权代币：事实面板  
**Title (EN)**: Tradestone Fundraising & Equity Token: Facts Panel

**一句话结论（ZH）**：技术与融资闭环已建立：1 亿枚股权代币，两轮估值与出让比例清晰。  
**One-liner (EN)**: A clear tech + fundraising loop: 100M equity tokens with two valuation rounds and defined sell-down.

**事实卡（全部默认可见）**
- 发行规模：`1 亿枚` Tradestone 股权代币 / Supply: `100M` Tradestone equity tokens
- 首轮：估值 `4000 万美金`，出让 `10%`，融资 `400 万美金` / Round 1: $40M valuation, 10% sold, $4M raised
- 再轮：估值 `1 亿美金`，出让 `20%`，融资 `2000 万美金`（进行中） / Round 2: $100M valuation, 20% sold, $20M raised (ongoing)
- 解锁机制：仅 VC 可见 / Unlocking: VC-only visibility

交互：
- “VC-only”用简短说明弹层：说明“受限披露”而不是“缺失信息”（不展开细节）

---

### 屏 6｜关键对比（模型张力）
**标题（ZH）**：关键对比：分配比例 vs 对标代币比例  
**Title (EN)**: Key Contrast: Allocation Ratio vs Token Benchmark Ratio

**一句话结论（ZH）**：手续费分配是 `1:4`，但对标代币数量是 `1:50`（1 亿 vs 50 亿）。  
**One-liner (EN)**: Fees are allocated `1:4`, while token supply benchmarks are `1:50` (100M vs 5B).

**主图（对照条形/比率图）**
- 分配比例：Tradestone 20% vs fufuture 80%
- 对标代币：Tradestone 1 亿 vs fufuture 50 亿

交互：
- hover 任一条：同步高亮另一组对照，强调“比例错位”就是核心信息

---

### 屏 7｜情景测算（固定展示，不可变）
**标题（ZH）**：情景测算：10 亿/天 与 100 亿/天  
**Title (EN)**: Scenario Walkthrough: $1B/day vs $10B/day

**原则**
- 两个情景并列展示（避免切换导致“藏内容”）
- 数字链路清晰：交易量 → 手续费 → 20/80 → 成本/反佣 → 剩余 → 对标代币
- 所有数字来自你提供的文本口径（仅修正“fufuture 对标 50 亿”）

**情景 A：交易量 10 亿美金/天**
- 手续费营收：`50 万美金/天`
- Tradestone（20%）：`10 万美金/天`，月 `300 万美金`；人工成本 `4 万美金`；剩余 `294 万美金` 对标 `1 亿枚`
- fufuture（按文本口径展示 80% 的拆解）：月营收 `1500 万美金`；人工成本（100人）约 `34 万美金`；手续费反佣 `60%`；剩余 `566 万美金` 对标 `50 亿枚`

**情景 B：交易量 100 亿美金/天**
- 手续费营收：`500 万美金/天`
- Tradestone（20%）：`100 万美金/天`，月 `3000 万美金`；人工成本 `4 万美金`；剩余 `2996 万美金` 对标 `1 亿枚`
- fufuture（按文本口径展示 80% 的拆解）：月营收 `1.5 亿美金`；人工成本（1万人）约 `3000 万美金`；手续费反佣 `60%` 约 `9000 万美金`；剩余 `3000 万美金` 对标 `50 亿枚`

交互：
- 表格行 hover：高亮对应“链路节点”（例如 hover 反佣 60% 时，高亮“反佣”节点与说明）
- 进入视口时，数字做一次轻微“计数上升”动效（可关，避免浮夸）

---

### 屏 8｜解析（支出结构与对标）
**标题（ZH）**：解析：支出结构差异与对标代币规模  
**Title (EN)**: Interpretation: Cost Profiles & Token Benchmarks

**要点（ZH）**
1. Tradestone 收取 20% 手续费：支出少（十几人薪资），对标 1 亿枚代币  
2. fufuture 收取 80% 手续费：支出多（全部运营成本），对标 50 亿枚代币  

**主图（两列对照 + 小结卡）**
- 左：Tradestone（成本轻/代币少）
- 右：fufuture（成本重/代币多）

---

### 屏 9｜DAO 设想（解释性结论，不展开治理细节）
**标题（ZH）**：补充：80% 手续费 + DAO 组织可覆盖运营成本  
**Title (EN)**: Addendum: 80% Fees + DAO Can Cover Operating Costs

**一句话结论（ZH）**：若 80% 手续费以 DAO 组织发行 50 亿枚代币，运营成本可被机制性覆盖。  
**One-liner (EN)**: With a DAO structure and a 5B token supply, the 80% fee stream can structurally support operating costs.

交互：
- 仅做“提示卡”式呈现，避免治理细节分散主线

---

### 屏 10｜风险与合规（克制收尾）
**标题（ZH）**：说明与风险提示  
**Title (EN)**: Notes & Disclaimers

**建议文案（ZH）**
- 费率、反佣、成本为模型展示口径，可能随市场与运营阶段变化。  
- 不同司法辖区对代币、DAO、交易业务的监管要求不同，需进行合规评估。  
- VC 解锁机制为受限披露信息，具体以合规文件与双方约定为准。  

---

## 4. 组件清单（便于后续设计/开发对齐）｜Component Inventory
- 顶部锚点导航（scrollspy）
- 粘性摘要条（sticky summary）
- KPI 数字卡（含徽章）
- 双主体对照卡（Tradestone / fufuture）
- 费率说明块（‰/‱ tooltip）
- 资金流向图（简化 Sankey）
- 融资事实面板（Facts grid）
- 关键对比图（Ratio comparison）
- 情景测算并列表（两列）
- 脚注/tooltip/弹层（VC-only）
- Footer 风险说明

---

## 5. 交互与动效边界（克制但有趣）｜Motion Guidelines
- 只在“进入视口/hover/锚点切换”触发短动效（200–400ms），避免长动画。
- 所有动效服务于“聚焦与理解”：高亮路径、浮起卡片、数字轻计数。
- 提供“减少动效”兼容（respect prefers-reduced-motion）。

---

## 6. 文案口径校对清单｜Copy/Number Checklist
- `5‱ = 万分之五 = 0.05%`（确认无误，避免写成万分之 0.5）
- fufuture 对标代币统一为：`50 亿枚`
- “手续费是全部营收”在至少 2 个位置重复出现（Hero + 营收结构）
- “20%/80% + 100% 回购销毁”在分配屏与摘要条同时可见
