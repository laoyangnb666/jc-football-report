<p align="center">
  <img src="docs/assets/logo.png" width="96" alt="jc-football-report logo">
</p>

<h1 align="center">竞彩足球机构级分析报告</h1>

> 一个把中国体育彩票「竞彩足球」还原成概率的 V14 开源分析 Skill：**纯数字层 + 非数字情报层 → 数字/信息各三路独立预测 → 逐场动态融合 → 5 页简洁最终预测 PDF**。
> 每场在售比赛都给出明确判断：最终预测、参与度 1–100、假球嫌疑评分 1–100，以及「要买（仅串关腿）/ 不买 / 停售」小框。
>
> **当前版本：V14（v14.6 六路独立预测 + 动态融合）** —— 已同步官网 [index.html](docs/index.html) / [algorithm.html](docs/algorithm.html) / [skill.html](docs/skill.html) 与中英双语。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Node](https://img.shields.io/badge/Node.js-%3E%3D14-brightgreen)
![Skill](https://img.shields.io/badge/type-Agent%20Skill-blue)
[![官网](https://img.shields.io/badge/%E5%AE%98%E7%BD%91-live-2F7A4F)](https://laoyangnb666.github.io/jc-football-report/)

**项目官网：[laoyangnb666.github.io/jc-football-report](https://laoyangnb666.github.io/jc-football-report/)**　（源码见 [docs/](docs/)）

---

## V14 全新工作流程

![V14 六路独立预测与动态融合工作流程](docs/assets/v14-workflow-zh.svg)

**三步，从两类数据到六路预测，再到一张简洁最终预测报告：**

1. **数据收集（先数字，后非数字，全部落盘再预测）**
   - 纯数字层：竞彩官方全部玩法/赔率/单关、球探 1x2d 33–35 家欧赔、捷报 Crown 全指数亚盘/大小球、主客分离统计、裁判红黄牌、休息天数与伤停数字；拿不到才联网搜索。
   - 非数字层：**Chrome 打开直播吧、懂球帝逐场抓取**（页面没有才搜索）——社媒/发布会兴奋度、裁判地区/家庭/执法、踢法对位、比赛背景与赛事地位、体能与伤病复发/位置影响、赛事重视度、负面新闻、是否被联盟针对、假球信号；每场带 `evidence` URL 与 `gaps`，字段语义清理（`leagueTarget` 只表示被针对、`newsAnomaly` 只认真实异常）。
2. **六路独立预测 + 动态融合**
   - 数字场景 3 路：本地算法 `predictMatch` / DeepSeek V4.1 flash 1214 数字版（qianfan CLI）/ TRAE 本地数字版。
   - 信息场景 3 路：本地 `infoLayer` 公式 / DeepSeek 信息版（只喂清理后的 qual）/ TRAE 本地信息版。
   - 输入严格隔离（数字路不读 qual、信息路不看赔率）；层内按置信度合成并计算一致性；层间 `w_info = 信息一致性×情报可靠度 ÷ (数字一致性×1.45 + …)`，逐场动态 **8%–48%**（不再固定 62/38），再拟合回 λ 复算比分/总进球/让球。
3. **最终报告（5 页简洁版）**
   - 参与度 1–100，**>30 必须写购买策略**；每场小框写「要买（仅串关腿）/ 不买 / 停售」；假球嫌疑评分 1–100（≥40 扣分、≥60 禁投）；深色封面列可买串关腿，末页披露方法、数据卫生与串关提示。

> 2027-01-02 首跑：qianfan CLI 34/34 + arkcli Agent Plan 34/34（同模型两通道方向一致 33/34）；34 场中 **12 场要买（全仅串关腿）、22 场不买**（含已开赛停售的周五008）；假球最高 24/100（关注级）。六路方案尚无赛后回测，先验系数待 30–50 场校准，不宣称优于旧版。

---

## 更新说明（Changelog）

| 日期 | 版本 | 更新内容 |
|---|---|---|
| 2027-01-02 | **V14 内核（v14.6）** | **数据层 + 六路独立预测 + 动态融合 + 假球评分**：① 数字层 33–35 家欧赔 + Crown 全指数 34/34 + 主客统计 + 裁判 + 竞彩官方，Chrome 核对官网 31/33 完全一致、2 场仅让球，并修正周五008 已开赛停售；② 非数字层（社媒、裁判背景、踢法、体能伤病、战意与形势、赛事重视度、负面新闻、联盟针对、假球信号）要求浏览器优先直播吧/懂球帝，2027-01-02 实况以 WebSearch 摘要为主已在数据卫生披露并降权；③ 三步工作流：先数字后非数字全部落盘 → 数字场景 3 路（本地算法 / qianfan CLI DeepSeek V4.1 flash 1214 数字版 / TRAE 本地数字版）× 信息场景 3 路（infoLayer 公式 / DeepSeek 信息版 / TRAE 信息版）独立预测，层内置信度合成、层间 `w_info` 8%–48% 逐场动态（本期 28.5%–35.5%，不再固定 62/38）→ 5 页简洁最终预测 PDF；④ 参与度 1–100（>30 必写策略）、每场要买（仅串关腿）/不买/停售小框、假球评分 1–100（清理 `leagueTarget` 34/34 误填与 `newsAnomaly` 污染，最高分 31→24，回填 9 场裁判）；⑤ 本期 12 场要买、22 场不买；**Skill 全包（SKILL.md / references / scripts / README）同步 V14**。 |
| 2026-12-26 | **v10.0 全免费** | **关闭全部付费功能，转为全免费软件**：支付、下单、会员订阅、单次报告购买与下载额度全部下线；官网数据中心（当期竞彩/传足数据、伤停核查、复式方案、**线性回溯 K 线**）与 PDF 报告下载**无需登录、无需付费**直接使用；**整站迁回 GitHub Pages 静态托管**（`docs/app.html` + `docs/assets/data.js` + `docs/files/` PDF），不再依赖阿里云服务器；本地 Skill 继续免费开源，仅本地生成预测 PDF。 |
| 2026-12-18 | **v9.2** | **平局校准**：12-09 轮 18 场出现 7 场平局（38.9%），模型仅给 25%。ρ 默认 −0.10→−0.15，且仅对基准平局 ≥22% 的均衡场放大对角元 ×1.15（强弱悬殊场不加压）；44 场池 1X2 logloss 1.0881→1.0753、Brier 0.6619→0.6530。**方向闸门**：模型与去水方向不一致且差 <4pp 时采信去水。**强热门保护**：去水热门 ≥65% 时禁止推荐平局/冷门侧。报告改为「投注建议 / 数据分析」两分区；联赛特调须过验证闸门；欧赔源切换为球探 1x2d（35 家）+ Crown 全指数（亚盘/大小球）。**Skill 包（SKILL.md / references / scripts）同步至 v9.2**，克隆或本机安装即为最新版。 |
| 2026-12-18 | **线性回溯** | 会员数据中心新增板块：本期每支球队近 10 场正式比赛的赛前欧赔（12 家核心海外机构），以股票 K 线展示（实体=初盘均值→即时均值，影线=机构间最低~最高，红涨绿跌；可切换主胜/平局/客胜，点击查看逐家初盘与即时赔率）。自动剔除杯赛跨级别（让球 ≥1.5 或热门 ≤1.30）与极端悬殊场（让球 ≥2 或热门 ≤1.15），保留顶级联赛 vs 次级联赛、让球 ≤1 的杯赛。 |
| 2026-12-07 | **v9.1** | 深色玻璃管理后台 `/admin`：总览 KPI 与图表、用户管理（建号/订阅/积分/改密/封禁）、订单处理（未支付可「通过」）、数据快照、审计日志；管理员登录直达 `/admin`。服务端 `run.cmd` 守护循环（5 秒内拉起）+ 崩溃堆栈日志。 |
| 2026-12-02 | **v9.0** | 会员页深色玻璃改版；收银台「纸收据 + 清晰支付区」；数据中心比赛行点击展开详情弹层与图表（1X2 / 让球 / 总进球 8 桶 / 比分 top-6 / λ 标尺）；服务数据从 C 盘迁至 D 盘。 |

---

## 这是什么

这不是「预测谁会赢」的工具，而是 V14 的**双数据层 + 六路独立预测 + 动态融合**流程：

- **纯数字层**：33–35 家欧赔（球探 1x2d）、Crown 全指数亚盘/大小球、主客分离统计、裁判红黄牌、休息与伤停数字、竞彩官方全部玩法；拿不到才联网搜索
- **非数字情报层**：社媒/发布会兴奋度、裁判地区与家庭背景、踢法对位、体能/伤病复发与位置影响、赛事地位与赛前形势、赛事重视度、负面新闻、是否被联盟针对、假球信号；要求用浏览器打开直播吧、懂球帝逐场抓取，每项带 `evidence` URL 与 `gaps`
- **六路独立预测**：数字场景 3 路（本地算法 `predictMatch` / DeepSeek V4.1 flash 1214 数字版 / TRAE 本地数字版）× 信息场景 3 路（`infoLayer` 公式 / DeepSeek 信息版 / TRAE 本地信息版），输入严格隔离
- **动态融合 + 双评分**：层内按置信度合成并计算一致性；层间 `w_info` 8%–48% 由信息一致性与情报可靠度逐场决定（不再固定 62/38）；参与度 1–100（>30 必写购买策略）、假球嫌疑 1–100（≥40 扣分、≥60 禁投）、每场小框「要买（仅串关腿）/ 不买 / 停售」

核心立场：**目标是校准，不是预测。** 预测对错不重要，长期概率估准、把情报与缺口诚实标出来、看清抽水在哪里，才有意义。

## 全免费软件（2026-12-26 起）

> **更新官网数据时**：先 `node scripts/site-status.js on` 并推送（数据中心只显示「正在更新」，不展示具体内容），替换 `docs/assets/data.js` 与 PDF 后再 `node scripts/site-status.js off` 并推送恢复正常。

| | 官网数据中心（免费） | 本地 Skill（免费开源） |
|---|---|---|
| 费用 | **¥0，永久免费** | **¥0，MIT 开源** |
| 登录 / 支付 | **无需登录、无需付费**；支付、下单、订阅与单次购买接口已全部关闭 | 本地运行，不需要任何账号 |
| 能做什么 | 当期全部竞彩与传足概率、伤停核查与纪律层、传足复式/任九方案、**线性回溯 K 线**（各队近 10 场 12 家机构欧赔）、比赛详情图表、免费水印 PDF 下载 | 按本仓库的方法论、脚本与报告模板，用自己抓到的数据跑模型，在本地生成当期预测 PDF 报告 |
| 不包含 | 管理后台仅管理员登录使用 | 不提供实时数据，也不会自动连上官网数据 |

仓库里的 `server/` 是全免费官网服务源码（`FREE_MODE` 默认开启，`server/private/` 数据不进仓库），如需恢复旧的付费墙可设 `FREE_MODE=0`；默认对外完全免费。

## 核心特征

| 特征 | 说明 |
|---|---|
| **V14 非数字情报层** | 社媒/发布会兴奋度、裁判地区/家庭背景、踢法对位、体能/伤病复发/位置影响、赛事重视度、负面新闻、是否被联盟针对、假球信号；语义清理（leagueTarget 只表示被针对、newsAnomaly 只认真实异常）+ evidence URL/gaps |
| **V14 六路独立预测 + 动态融合** | 数字 3 路（本地算法 / DeepSeek V4.1 flash 1214 数字版 / TRAE 数字版）× 信息 3 路（公式 / DeepSeek 信息版 / TRAE 信息版）；层内置信度合成，层间 w_info 8%–48% 逐场动态 |
| **双评分与购买小框** | 参与度 1–100（>30 必须写策略）；假球嫌疑 1–100（≥40 扣分、≥60 禁投）；每场「要买（仅串关腿）/不买/停售」；已开赛/官网隐藏停售不买 |
| **逐场综合预测** | 每场按可靠度从高到低给出：胜平负 → 总进球（区间 + 8 桶）→ 比分 top-5 分布 |
| **独立强度模型** | 用主客分离的得失球（比率法 + 样本量收缩）建立与盘口无关的概率，不再复述盘口 |
| **市场映像融合** | 市场 λ 与独立 λ 按 k=0.35 融合，λ 三个来源全部披露 |
| **回测驱动** | 每轮先用已完赛场次跑 `backtest()`，把「实际命中率 vs 盘口隐含概率」写进报告，再据此改阈值 |
| **去水定价** | 把 13%+ 的抽水还原，得到可比的市场真实概率 |
| **锐利盘口基准** | 做 value 判断时以低 margin 的锐利庄去水价为基准，不用竞彩价当基准 |
| **数据可溯源** | 每个进入模型的数字都要能追到源；追不到的不进模型，只进文字并标「待验证」 |
| **多源交叉校验** | 赔率三源对齐、伤停双源确认、xG 单一口径 |
| **只沉淀方法** | Skill 本身不含任何具体赔率、场次或结论，那些属于当次报告产出，用完即弃 |
| **会员数据中心（全免费）** | `/app.html`：竞彩 37 场逐场概率、传足复式方案、比赛点击展开详情图表、**线性回溯**（本期各队近 10 场 12 家机构欧赔 K 线，剔除悬殊杯赛）与 PDF 免费下载；**无需登录、无需付费** |
| **管理后台（仅管理员）** | `/admin`：KPI 与图表、用户/封禁、数据快照、审计日志；历史订单只读，支付/下单/审批在 `FREE_MODE` 下已关闭 |

## 快速开始

### 1. 安装 Skill

把本仓库复制到你的 agent skills 目录：

```bash
# Trae / Claude Code 全局 skill 目录
git clone https://github.com/laoyangnb666/jc-football-report.git \
  ~/.trae-cn/skills/jc-football-report
```

目录名必须是 `jc-football-report`，与 `SKILL.md` 的 frontmatter `name` 一致。

### 2. 运行核心脚本

脚本零依赖，只要有 Node.js：

```bash
node scripts/analyze.js
```

输出内置自检样例（虚构对阵，仅验证函数可运行）：

```
示例A｜关注｜主胜 2.10｜缺口 -16pp，需基本面无反向佐证
  λ= 2.73 w= 0.570 model= 45.0/27.5/27.5 bias= 0.73pp
  top5= 1-1 13.1% 2-1 9.3% 1-0 9.0% 2-0 7.9% 0-0 7.7%
  rqEV= -1.6/-18.2/-11.9
示例B｜回避｜客胜 5.50｜人气溢价 +28pp，价格不含补偿
```

### 3. 作为库调用

```js
const { predictMatch, backtest } = require('./scripts/analyze.js');

const row = {
  no: '周一004', lg: '意甲', home: '亚特兰大', away: '帕尔马',
  kickoff: '2026-11-03 03:45', hc: -1,
  spf: [1.30, 4.65, 6.45], rq: [2.07, 3.40, 2.76],
  supSPF: [78, 13, 9], zjq: [17, 7, 4.25, 3.10, 4.20, 7.20, 15, 20],
  team: {
    home: { home: {gf: 15, ga: 6, p: 5}, away: {gf: 8, ga: 9, p: 5} },
    away: { home: {gf: 7, ga: 10, p: 5}, away: {gf: 5, ga: 13, p: 5} },
    form: { home: {gf: 9, ga: 6, p: 5}, away: {gf: 4, ga: 12, p: 5} },
  },
};

const p = predictMatch(row);
console.log(p.lambdaTotal, p.w);          // 融合 λ 与主队份额
console.log(p.forecast.spf, p.forecast.goals, p.forecast.scores);
console.log(p.verdict.level, p.verdict.reason);

// 回测：把预测与实际比分对照
const bt = backtest([p], { '周一004': [3, 1] });
console.log(bt.hit);                       // 逐市场命中率
```

## 目录结构

```
jc-football-report/
├── SKILL.md                        # Skill 主入口：铁律 1–20（V14 数据层/六路预测/简洁报告）、流程、判定规则
├── references/
│   ├── v14-six-route.md            # V14 主口径：采集顺序、qual schema/清理、六路提示词与命令、动态融合公式、v3 报告版式
│   ├── model-and-calibration.md    # 模型数学定义 + 历史回测 + v9.2 校准 + 第十三节 V14 六路动态融合（未回测）
│   ├── analysis-framework.md       # 分析检查表（含第九节 V14 信息层专项清单）
│   ├── data-collection.md          # 数据源与采集口径（顶部 V14 版本覆盖旧口径）
│   └── report-template.md          # V14 默认简洁最终预测版式 + 旧两分区结构（兼容）
├── scripts/
│   ├── analyze.js                  # 去水 / Dixon-Coles / 独立强度 / 回测 / v9.2 / V14 predictV14 + 六路动态融合
│   └── site-status.js              # 官网数据中心「正在更新」开关：on / off / status
├── server/                         # 可选自托管服务（Node 零依赖，FREE_MODE 默认开启）；官网现由 GitHub Pages 静态托管，不再依赖它
│   ├── server.js                   # 免登录数据/报告接口、管理接口 /api/admin/*、崩溃守护；支付接口已关闭
│   └── public/
│       ├── app.html                # 免费数据中心（含「线性回溯」面板与免费报告下载）
│       └── assets/lineback.js      # 纯 SVG 机构欧赔 K 线
├── docs/                           # GitHub Pages 整站（首页 + 数据中心 + Skill 文档 + 模拟投注）
│   ├── app.html                    # 静态数据中心（读取 assets/data.js，显示线性回溯 K 线与方案；更新中只显示「正在更新」）
│   ├── 404.html                    # GitHub Pages 404 页面
│   ├── assets/data.js              # 当期数据快照（window.JC_DATA）
│   ├── assets/status.js            # 更新中开关（window.JC_STATUS，由 scripts/site-status.js 写入）
│   ├── assets/leagues/             # 12 个联赛 logo
│   ├── assets/lineback.js          # 线性回溯 K 线前端
│   └── files/*.pdf                 # 当期完整 PDF 报告（免费下载）
├── LICENSE
└── README.md
```

## 分析方法论（七层）

| 层 | 内容 |
|---|---|
| 1 回测校准 | 上一轮逐市场命中率、实际 vs 盘口隐含、待验证项状态 |
| 2 核心定价引擎 | margin、去水、λ 三来源（市场/独立/融合）、比分矩阵、总进球逐桶 EV |
| 3 基本面情报 | 官方伤停、历史交锋、盘路、天气场地 |
| 4 市场情报 | 初盘到现价（欧赔+亚盘+大小球）、竞彩 vs 国际定价偏离、人气税 |
| 5 细分市场 | 让球盘 EV、大小球、比分与半全场原则 |
| 6 逐场综合预测 | 每场：比分 top-5 → 总进球区间与桶 → 胜平负 → 让球 → 判定 |
| 7 数据卫生 | 八条检查项逐条给状态、源清单、缺失字段、模型变更说明 |

完整字段清单见 [references/analysis-framework.md](references/analysis-framework.md)，每条都标注了 `[源]`（去哪取）与 `[用]`（进模型 / 进报告 / 仅作背景）。模型的数学定义与校准阈值见 [references/model-and-calibration.md](references/model-and-calibration.md)。

## 回测校准（33 场实测）

上一轮 42 场中已完赛的 33 场，用来量化模型有多不准：

| 口径 | 命中 | 命中率 |
|---|---|---|
| 去水概率第一方向 | 20 / 32 | **62.5%** |
| 支持率第一方向 | 17 / 32 | **53.1%** |
| 模型第一方向（焦点 7 场） | 5 / 7 | 71.4% |
| 大/小 2.5 方向 | 6 / 7 | 85.7% |
| 正确比分 top1 / top3 / top5 | 0 / 3 / 5 (共 7) | 0% / 42.9% / **71.4%** |

三条直接改变了模型设计的结论：

1. **跟随定价优于跟随人气**，相差 9.4pp；定价与资金方向相反的分歧场次中，定价方 3/3、资金方 0/3。
2. **「冷端价值小注」被证伪。** 冷端选项（Δ ≤ −8pp）实际兑现 30.0%、盘口隐含 26.3%，只高 3.7pp；30 样本标准误约 8pp。热端同样落在噪声内。Δ 不是定价信号。
3. **单一比分预测完全失效。** top1 命中 0/7。因此本 Skill 只输出带概率的 top-5 排名分布。

## 逐场判定规则

对每一场先算四个量：去水概率 `dev[i]`、缺口 `Δ[i] = 支持率 − 去水`、模型偏差 `md[i] = 模型概率 − 去水`、`ev[i] = p × odds − 1`。

| 条件 | 级别 | 输出示例 |
|---|---|---|
| SPF 未开售，仅让球盘，模型最高侧 EV > 2% | 关注 | `让球盘 客胜 3.05｜模型 29.4% vs 隐含 27.2%，EV +7.1%` |
| 支持率第一方向 ≠ 去水第一方向 | 关注 | `主胜 2.10｜资金在客胜（Δ+38pp）与定价相反，回测中此类场次定价方 3/3 命中，采信定价` |
| Δ ≥ +15pp 且模型不支持该侧 | 回避 | `主胜 1.44｜人气 +10pp，模型仅 66.8% 低于去水 67.5%，价格不含补偿` |
| Δ ≤ −8pp **且** 模型同向 **且** max\|md\| ≥ 2pp | 关注 | `客胜 3.61｜缺口 −20pp 且模型同向，EV +5.1%` |
| max\|md\| ≤ 3pp | 观望 | `观望｜模型与去水偏差 1.5pp，定价有效` |
| 其余 | 中性 | `中性｜模型偏差 3.1pp，人气 Δ 5pp，无结构性错价` |

与上一版的三处关键差异：**取消「Δ ≤ −8pp 即小注」**、**热端不是卖出理由**（只标价格不含补偿）、**新增分歧规则**。

**串关的结构性事实**：每腿 `p × odds` 恒等于 `1/(1+margin)`，margin 为 13.9% 时单腿 0.878、两串 0.771、三串 0.677。串关 EV 必然为负，倍率越高越负。报告结论固定为**单关优先**。

## 数据源与情报源（V14）

V14 分为**纯数字层**与**非数字情报层**，先收齐数字、再用浏览器抓非数字，全部落盘后才进入预测；拿不到才联网搜索，每项都保留来源、证据 URL 与缺口披露。

### 一、纯数字层（默认必抓，拿不到才联网搜索）

| 层 | 源 | 用途 |
|---|---|---|
| A | 中国竞彩网 `www.lottery.gov.cn/jc/jsq/zqspf/` + 官方接口 `getMatchCalculatorV1.qry` | 在售场次、全部玩法赔率（胜平负/让球/总进球/半全场/比分）、单关开关、支持率、官方去水概率；**已开赛/隐藏场次判定停售** |
| A | 中国竞彩网 `www.sporttery.cn/jc/zqdz/` | 官方伤停与停赛一览、历史交锋近 5 次（官方数据接口） |
| B | 球探 `1x2d.titan007.com/{fid}.js` | **33–35 家博彩公司初盘/即时欧赔**（白名单机构；原始文件含数百条记录待扩），用于三市场共识 λ、机构离散度/异常报价、锐利庄与大众庄背离 |
| B | 捷报 `live.nowscore.com/analysis/odds/{fid}.htm` | Crown 全指数：亚盘让球/水位/大小球初盘与即时盘（34/34 实抓） |
| B | 捷报 `analysisJs` + `data{fid}.js` | 主客分离得失球、联赛盘路、休息天数、天气场地、历史 fid |
| B | 捷报 `info/referee/{fid}.htm` | 裁判红黄牌、执法风格与纪律数据 |
| C | 直播吧 `www.zhibo8.com`（Chrome 逐场打开） | 伤停、首发、赛程、动机线索、发布会与社媒 |
| C | 懂球帝（Chrome 逐场打开） | 伤停、首发、战术前瞻、发布会与球队动态 |
| D | 联网搜索（仅浏览器页面拿不到时兜底） | 官方公告、换帅、伤停复发、预计首发、裁判背景、联赛形势与赛前动机 |
| 校验 | Chrome MCP 直接打开竞彩官网与捷报官网 | 核对在售场次、赔率/让球一致性与停售（2027-01-02：在售 33 场中 31 场完全一致、2 场仅让球确认，发现周五008 已开赛停售） |

### 二、非数字情报层（每场 `qual` 字段，带 `evidence` URL 与 `gaps`）

| 字段类别 | 具体内容 |
|---|---|
| 社媒与发布会兴奋度 | 球迷/媒体热度、球员与主帅发布会情绪、客场氛围是否过热的反向指标 |
| 裁判地区/家庭/执法 | 裁判籍贯与主客场地区关系、家庭背景、执法风格、红黄牌/点球倾向、与球队历史关系（语义清理：`leagueTarget` 只表示裁判/联盟是否针对球队，不再误填成联赛目标） |
| 踢法与对位 | 双方阵型、压迫/反击/定位球风格克制、关键位置对位优劣 |
| 体能与伤病复发 | 休息天数、连续客场/旅途、伤病部位与位置影响、复发概率、预计缺阵对 λ 的修正 |
| 比赛背景与赛事地位 | 争冠/保级/欧战资格/德比/杯赛轮次、球队当前赛季地位与赛前形势 |
| 赛事重视度 | 轮换倾向、是否战略放弃次级赛事、主帅表态 |
| 负面新闻 | 更衣室矛盾、欠薪、转会风波、停赛/纪律问题（语义清理：`newsAnomaly` 只认真实异常，不再污染） |
| 是否被联盟针对 | 判罚争议、赛程安排、纪律调查等外部敌意/针对信号 |
| 假球信号 | 单一机构离群、跨机构离散/异常报价、盘口与实力/战意不符、锐利庄与大众庄背离、清理后的异常新闻、成交量异动（无公开成交量则 0 并披露） |

### 三、模型与工具层

| 角色 | 模型/工具 | 输入边界 |
|---|---|---|
| 数字场景 N1 | 本地算法 `predictMatch`（v9.2 数字核） | 竞彩赔率 + 33–35 家欧赔共识 + Crown + 主客统计 + 裁判纪律 + 数字伤停/休息 |
| 数字场景 N2 | DeepSeek V4.1 flash 1214 数字版（qianfan CLI；arkcli Agent Plan 同模型仅做一致性复核） | 只喂数字层 + 算法输出，不读 `qual` |
| 数字场景 N3 | TRAE 本地数字版 | 市场去水锚 + 主客得失球/状态/休息/红牌风险/位移 |
| 信息场景 I1 | 本地 `infoLayer` 公式 | 只读清理后的 `qual` 与 `gaps`，不看赔率 |
| 信息场景 I2 | DeepSeek V4.1 flash 1214 信息版 | 只喂清理后的 `qual`，不给赔率与数字模型输出 |
| 信息场景 I3 | TRAE 本地信息版 | 仅基于情报层独立判断 |
| 融合 | `ensembleRoutes` / `fuseSixRoutes` | 层内按置信度合成并计算一致性；层间 `w_info` 8%–48% 逐场动态，拟合回 λ 复算全部衍生盘 |

### 四、扩展源（按缺口启用）

OddsPortal / Oddspedia（跨庄变价方向）、Betfair / Smarkets（真实成交）、FBref / Understat（xG/xGA）、Sofascore / FotMob（首发）、Transfermarkt（伤停与身价）、500 彩票网（赔率二次校验）、中国天气网（开赛地天气）。

**B 层是独立模型的命脉。** 没有主客分离得失球，模型退化为盘口复述——此时必须在数据卫生层写明「独立模型缺失，本报告仅为盘口分析」。完整口径与关键词模板见 [references/data-collection.md](references/data-collection.md)，V14 六路与 `qual` 结构见 [references/v14-six-route.md](references/v14-six-route.md)。

## 核心 API

`scripts/analyze.js` 导出的函数：

| 函数 | 作用 |
|---|---|
| `devig(odds)` | 去水，返回 `{p, m, overround}` |
| `grid(lambdaTotal, w, rho)` | 12×12 泊松 + Dixon-Coles 比分网格 |
| `summarize(g)` / `topScores(g, n)` | 从网格汇总胜平负/大小球/双方进球；最高概率比分 |
| `goalBuckets(g)` / `goalIntervals(g)` | 总进球 8 桶与 4 区间 |
| `rqProb(g, hc)` | 让球盘三项概率 |
| `hafu(g)` | 半全场 9 项分布 |
| `fitFromZJQ(zjq, spf)` / `fit2D(spf)` | 市场映像：由盘口反解 λ 与 w |
| `teamStrength(home, away, form)` | **独立强度模型**：比率法 + 样本量收缩（K=8）+ 近 6 场状态（权重 0.15） |
| `blendModels(market, team, k)` | 融合，默认 k=0.35 |
| `predictMatch(row)` | **一次产出全部**：λ 三来源、比分分布、总进球桶与区间、胜平负、让球、双方进球、半全场、综合预测、判定 |
| `backtest(preds, results)` | 回测校准：逐市场命中率与盘口隐含对比 |
| `ev(p, odds)` / `combo(legs)` | 期望值 / 串关联乘 |

## 免责声明

- 本项目是**统计与定价方法论**的开源实现，仅供研究与学习使用。
- **不构成任何投注建议，不承诺任何收益。** 报告中的所有概率均为盘口与模型的推算值。
- 博彩具有极高风险，参与即可能损失全部本金。请遵守所在地区的法律法规，未满 18 周岁禁止参与。
- 数据来源为公开网站的实时快照，可能有时点误差、缺失或错误；使用者需自行复核。
- 作者不对因使用本项目产生的任何后果承担责任。

## 贡献

欢迎提交 Issue / PR：新增数据源、修正模型、补充联赛样本清洗规则、改进报告版式。

## 许可

[MIT](LICENSE)

---

## English

### V14 workflow

![V14 six-route independent forecasts and dynamic fusion](docs/assets/v14-workflow-en.svg)

1. **Collect (numeric first, non-numeric second)** — numeric: official JC pools/odds/single flags, Titan007 1x2d 33–35 bookmaker odds, Crown full-index Asian handicap &amp; totals, home/away split stats, referee cards, numeric rest/injury inputs; web search only as fallback. Non-numeric: open Zhibo8 and Dongqiudi in a real browser per match (search only when pages do not exist) for social/press excitement, referee background, style match-ups, context, fitness/injury recurrence, competition priority, negative news and league targeting — evidence URLs and gaps disclosed, semantics cleaned.
2. **Six independent forecasts + dynamic fusion** — numeric scenario ×3: local `predictMatch` / DeepSeek V4.1 flash 1214 numeric via qianfan CLI / TRAE local numeric. Info scenario ×3: local `infoLayer` formula / DeepSeek info-only / TRAE local info. Strict input isolation; confidence-weighted within layers + consensus; between layers `w_info = info consensus × info reliability ÷ (numeric consensus × 1.45 + …)` dynamic per match at 8%–48% (no longer fixed 62/38), then refit λ for scorelines/totals/handicap.
3. **Concise final report (5 pages)** — participation 1–100 (>30 requires a written buying strategy), a Buy (parlay leg only) / No buy / Closed box per match, fix-suspicion 1–100 (≥40 penalty, ≥60 no bet), dark cover with buyable parlay legs and a final page for method, data hygiene and parlay maths.

### Changelog

- **2027-01-02 · V14 (v14.6 six-route)** — Kernel V14 adds a non-numeric information layer (social/press excitement, referee region & family/disciplinary profile, style match-ups, match context & importance, fitness/injury recurrence & positional impact, competition priority/rotation, negative news, league targeting, match-fixing suspicion score 1–100) and a three-step workflow: numeric data first (Titan007 1x2d 33–35 books + Crown full index via `analysis/odds/{fid}.htm` + team stats + referee + official JC), then non-numeric data via browser-first collection from Zhibo8/Dongqiudi (WebSearch fallback, evidence URL + gaps per match), then six independent predictions: numeric scene = local algorithm + DeepSeek V4.1 flash 1214 (qianfan CLI) + TRAE local numeric; info scene = local formula `infoLayer` + DeepSeek info-only + TRAE local info. Inside each layer probabilities are confidence-weighted with a route-consensus score; between layers `w_info = scoreI/(scoreN×1.45+scoreI)` capped 8%–48% (dynamic per match, replacing fixed 62/38). Participation 1–100 (>30 requires a written purchase strategy; 34 matches all single-bet closed → parlay legs only); fixScore 1–100 with cleaned `newsAnomaly`; concise 5-page final-prediction PDF with per-match buy-box. Added `references/v14-six-route.md`; all references and the local `.trae` Skill copy synced. 2027-01-02 run: 34/34 qianfan CLI, 34/34 arkcli cross-check (33/34 direction agreement), 12 buy legs, 22 no-buy incl. 周五008 sale-closed.
- **2026-12-26 · v10.0 — Free for all** — All paid features are disabled: payment, orders, subscriptions, per-report purchase and download credits are removed. The website data centre (current JC/SFC data, injury checks, SFC system plans, **Lineage Backtrack candlestick K-line**, match detail charts) and PDF report download are now **free with no login and no payment**. Local Skill stays free and open source.
- **2026-12-18 · v9.2** — Draw calibration (ρ −0.10 → −0.15; diagonal cells ×1.15 only when the base draw probability ≥22%, i.e. balanced matches; 44-match pool logloss 1.0881→1.0753, Brier 0.6619→0.6530); direction gate (when model and de-vigged top directions differ and the gap is <4pp, the de-vigged direction is adopted); strong-favourite guard (no draw/underdog recommendation when the de-vigged favourite ≥65%). Two-part report (bets / analysis); league-specific tuning must pass a backtest gate; odds source switched to Titan007 1x2d (35 books) + Crown full index. The Skill package (SKILL.md / references / scripts) is synced to v9.2, so cloning or installing from this repo gives the latest version.
- **2026-12-18 · Lineage Backtrack (线性回溯)** — Member data centre panel: for every team in the current issue, its last 10 official matches' pre-match odds from 12 core overseas bookmakers, drawn as a stock-style candlestick chart (body = mean opening → mean live; wick = min–max across books; red = odds up, green = odds down). Click a candle to see each bookmaker's opening/live prices. Automatically excludes mismatched cup ties (handicap ≥1.5 or favourite ≤1.30) and extreme mismatches (handicap ≥2 or favourite ≤1.15), while keeping top-flight vs second-tier cup games.
- **2026-12-07 · v9.1** — Glassmorphism admin console `/admin` (KPI & charts, user/subscription/credit management, manual order approval, data snapshot, audit log; admins land on `/admin` after login); `run.cmd` watchdog loop (restarts within 5s) + crash-stack logging.
- **2026-12-02 · v9.0** — Dark-glass member page restyle, paper-receipt checkout, clickable match detail modal with charts, server data migrated to drive D.

### What this is

**jc-football-report** is an open-source Agent Skill for China Sports Lottery football (竞彩足球). As of **V14** it is not a "pick the winner" tool but a **dual-layer intelligence + six-route independent forecasting + dynamic fusion** pipeline:

- **Numeric layer** — 33–35 bookmaker 1X2 odds (Titan007 1x2d), Crown full-index Asian handicap &amp; totals, home/away split stats, referee cards, rest days and injury numbers, all official JC pools; web search only as fallback.
- **Non-numeric information layer** — social/press excitement, referee region &amp; family background, style match-ups, fitness/injury recurrence and positional impact, match context and competition importance, competition priority, negative news, league targeting and match-fixing signals; collected browser-first from Zhibo8 and Dongqiudi per match, with `evidence` URLs and `gaps`, plus semantic cleanup (`leagueTarget` only means targeting, `newsAnomaly` only real anomalies).
- **Six independent routes** — numeric scene ×3 (local `predictMatch` / DeepSeek V4.1 flash 1214 numeric via qianfan CLI / TRAE local numeric) and info scene ×3 (`infoLayer` formula / DeepSeek info-only / TRAE local info), with strict input isolation.
- **Dynamic fusion + dual scores** — confidence-weighted within layers plus route consensus; between layers `w_info` is set per match between 8% and 48% from info consensus and info reliability (no longer fixed 62/38); participation 1–100 (>30 requires a written buying strategy), match-fixing suspicion 1–100 (≥40 penalty, ≥60 no bet), and a per-match Buy (parlay leg only) / No buy / Closed box.

Core stance: **calibration over prediction.** Being right on one match means nothing; estimating probabilities well over many matches, honestly disclosing intelligence and gaps, and knowing exactly where the margin is taken is the whole point.

### Key ideas

- **Two data layers, then two scoreboards.** Numeric market/team/referee facts and non-numeric context (social mood, referee background, style match-up, fitness/injury recurrence, importance, negative news, league targeting) are collected separately, all before any prediction; each match carries `evidence` URLs and disclosed `gaps`.
- **Six routes, isolated inputs.** Numeric routes never read the qualitative layer; info routes never see odds or model outputs. Inside each scene the three routes are confidence-weighted with a consensus score; across scenes the weight of the information layer is dynamic per match (8%–48%).
- **Dual scores decide action.** Participation 1–100 (above 30 must state a buying strategy) and fix-suspicion 1–100 (≥40 penalty, ≥60 banned) drive a per-match Buy / No buy / Closed verdict; a match already started or hidden by the official site is closed, never bought.
- **De-vig everything.** Strip the 13%+ overround before comparing anything.
- **Price against sharp books.** Use low-margin sharp lines as the probability benchmark, not the high-margin local book.
- **Build an independent model.** Re-deriving probabilities from the odds is just restating the book. The numeric core fits a Dixon-Coles strength model from home/away split goal data, then blends it with the market at k=0.35.
- **Injuries are a disclosed manual override.** Explicit λ adjustments for confirmed absences must be stated in the report, never silently baked in.
- **Concise 5-page final report.** Cover with buyable parlay legs, per-match final forecast + participation + fix score + Buy/No buy box with strategy when participation >30, and a last page for method, data hygiene and parlay maths.
- **Forecast in reliability order.** Every match gets 1X2 → total-goals band → top-5 correct-score distribution. **Never a single score** — top1 hit 0/7 in backtest, top5 hit 71.4%.
- **Backtest first.** Every round starts by scoring the previous round and comparing hit rates against the book's implied probabilities before any new analysis.
- **Δ is not a signal.** "Back the cold side" was falsified: cold options landed 30.0% vs 26.3% implied — inside an 8pp standard error.
- **Traceable data.** Every number in the model must trace back to a source. Untraceable numbers stay in prose, marked "unverified".
- **Parleys are structurally −EV.** Each leg's `p × odds` equals `1/(1+margin)`: with a 13.9% margin a single leg returns 0.878, a two-leg parley 0.771, a three-leg 0.677. The report therefore always concludes **singles first**; when all single bets are closed, only parlay legs are eligible and are labelled as such.
- **Skill stores method only.** No specific odds, fixtures or conclusions are committed to this repo — those belong to a single report run.

### How a report is built (seven layers)

| Layer | Content |
|---|---|
| 1 Backtest calibration | Previous round's per-market hit rate, actual vs. implied, status of open "to verify" items |
| 2 Pricing engine | Margin, de-vig, three λ sources (market / independent / blended), score matrix, per-bucket total-goals EV |
| 3 Fundamentals | Official injuries and suspensions, head-to-head, recent form, weather and pitch |
| 4 Market intelligence | Opening → current line (1X2 + Asian handicap + O/U), local vs. international pricing gap, popularity tax |
| 5 Sub-markets | Handicap EV, over/under, score and half-time/full-time principles |
| 6 Per-match forecast | For each fixture: top-5 scores → total-goals band and buckets → 1X2 → handicap → verdict |
| 7 Data hygiene | Eight checks with per-item status, source list, missing fields, model-change log |

### Quick start

Zero runtime dependencies; requires Node.js only (>= 14).

```bash
# install as an agent skill (Trae / Claude Code global skills dir)
git clone https://github.com/laoyangnb666/jc-football-report.git \
  ~/.trae-cn/skills/jc-football-report

# or just run the built-in self-check
node jc-football-report/scripts/analyze.js
```

The directory name must be `jc-football-report`, matching the `name` field in the `SKILL.md` frontmatter.

Use it as a library:

```js
const { predictMatch, backtest } = require('./scripts/analyze.js');

const p = predictMatch({
  no: 'Mon004', lg: 'Serie A', home: 'Atalanta', away: 'Parma',
  kickoff: '2026-11-03 03:45', hc: -1,          // handicap line
  spf: [1.30, 4.65, 6.45], rq: [2.07, 3.40, 2.76],
  supSPF: [78, 13, 9],                          // public support (%)
  zjq: [17, 7, 4.25, 3.10, 4.20, 7.20, 15, 20], // total-goals odds
  team: {                                       // home/away split goals
    home: { home: { gf: 15, ga: 6, p: 5 }, away: { gf: 8, ga: 9, p: 5 } },
    away: { home: { gf: 7, ga: 10, p: 5 }, away: { gf: 5, ga: 13, p: 5 } },
    form: { home: { gf: 9, ga: 6, p: 5 }, away: { gf: 4, ga: 12, p: 5 } },
  },
});

console.log(p.lambdaTotal, p.w);        // blended λ and home share
console.log(p.probs.H, p.probs.D, p.probs.A);
console.log(p.forecast.spf, p.forecast.spfP);   // 1X2 pick + probability
console.log(p.forecast.goals, p.forecast.goalsP); // total-goals band
console.log(p.forecast.scores);         // top-5 scoreline distribution
console.log(p.verdict.level, p.verdict.reason);

// backtest: score predictions against actual scores
const bt = backtest([p], { Mon004: [3, 1] });
console.log(bt.hit);                    // per-market hit rate
```

### Repo layout

```
jc-football-report/
├── SKILL.md                        # Skill entry: hard rules, workflow, verdict rules
├── references/
│   ├── model-and-calibration.md    # Model math + 33-match backtest (tune thresholds here)
│   ├── analysis-framework.md       # Full analysis checklist (eight sections)
│   ├── data-collection.md          # Source list, collection conventions, cross-checks
│   └── report-template.md          # Seven-layer report structure and typography tokens
├── scripts/
│   └── analyze.js                  # de-vig / Dixon-Coles / strength model / blend / forecast / backtest
├── LICENSE
└── README.md
```

### Core API (`scripts/analyze.js`)

| Function | Purpose |
|---|---|
| `devig(odds)` | Remove the margin; returns `{p, m, overround}` |
| `grid(lambdaTotal, w, rho)` | 12×12 Poisson + Dixon-Coles score grid |
| `summarize(g)` / `topScores(g, n)` | 1X2 / O-U / BTTS from the grid; highest-probability scorelines |
| `goalBuckets(g)` / `goalIntervals(g)` | Total goals in 8 buckets and 4 bands |
| `rqProb(g, hc)` | Three-way Asian-handicap probabilities |
| `hafu(g)` | Half-time/full-time 9-way distribution |
| `fitFromZJQ(zjq, spf)` / `fit2D(spf)` | Market mirror: back out λ and w from the prices |
| `teamStrength(home, away, form)` | **Independent model**: ratio method + sample-size shrinkage (K=8) + last-6 form (weight 0.15) |
| `blendModels(market, team, k)` | Blend, default k=0.35 |
| `predictMatch(row)` | **Everything in one call**: three λ sources, score distribution, goal buckets and bands, 1X2, handicap, BTTS, HT/FT, forecast, verdict |
| `backtest(preds, results)` | Calibration: per-market hit rate vs. implied probability |
| `ev(p, odds)` / `combo(legs)` | Expected value / parley multiplication |

### Backtest: 33 settled matches

Of 42 matches in the previous round, 33 had settled — enough to quantify how wrong the model is:

| Measure | Hits | Hit rate |
|---|---|---|
| De-vigged top direction | 20 / 32 | **62.5%** |
| Public-support top direction | 17 / 32 | **53.1%** |
| Model top direction (7 focus matches) | 5 / 7 | 71.4% |
| Over/under 2.5 direction | 6 / 7 | 85.7% |
| Correct score top1 / top3 / top5 | 0 / 3 / 5 (of 7) | 0% / 42.9% / **71.4%** |

Three findings changed the design: (1) following the price beats following the crowd by 9.4pp — in matches where price and money disagreed the pricing side went 3/3; (2) "small stake on the cold side" was falsified — cold options realised 30.0% vs. 26.3% implied, a 3.7pp gap inside an ~8pp standard error at n=30; (3) single-scoreline forecasts are useless (0/7), hence only a probability-ranked top-5 distribution is published.

### Data sources & intelligence (V14)

V14 has two separate collection layers: **numeric** first, **non-numeric** second (browser-first from Zhibo8 and Dongqiudi, web search only as fallback), both stored completely before any prediction, each match carrying source, `evidence` URLs and disclosed `gaps`.

**1 · Numeric layer (always collected)**

| Layer | Source | What it provides |
|---|---|---|
| A | China Sports Lottery `www.lottery.gov.cn/jc/jsq/zqspf/` + official `getMatchCalculatorV1.qry` | On-sale fixtures, all pools (1X2 / handicap / totals / HT-FT / correct score), single-bet flags, public support, official de-vigged probabilities; started or hidden matches are marked **Closed** |
| A | `www.sporttery.cn/jc/zqdz/` | Official injury/suspension list and last-5 head-to-head feed |
| B | Titan007 `1x2d.titan007.com/{fid}.js` | **33–35 bookmakers' opening and live 1X2 odds** (whitelisted books; raw payload has hundreds of records to expand) for three-market consensus λ, cross-book dispersion/outlier detection and sharp-vs-public divergence |
| B | Nowscore `live.nowscore.com/analysis/odds/{fid}.htm` | Crown full index: Asian handicap, water levels and totals, opening and live (34/34 collected) |
| B | Nowscore `analysisJs` + `data{fid}.js` | Home/away split goals, league cover trends, rest days, weather/venue, historical fids |
| B | Nowscore `info/referee/{fid}.htm` | Referee cards, disciplinary record and style |
| C | Zhibo8 `www.zhibo8.com` (opened in Chrome per match) | Injuries, line-ups, fixture congestion, motivation clues, pressers and social mood |
| C | Dongqiudi (opened in Chrome per match) | Injuries, line-ups, tactical previews, press conferences and team news |
| D | Web search (fallback only when pages are unavailable) | Official statements, managerial changes, injury recurrence, projected line-ups, referee background, table situation and motivation |
| Check | Chrome MCP against the official JC site and Nowscore | Verifies on-sale list, odds/handicap agreement and sale closures (2027-01-02: 31/33 exact match, 2 handicap-only confirmations, 周五008 found already started and closed) |

**2 · Non-numeric intelligence layer (per-match `qual`, with `evidence` URLs and `gaps`)**

| Category | Content |
|---|---|
| Social & press excitement | Fan/media heat, player and manager presser mood, over-excited away atmosphere as a contrarian signal |
| Referee region / family / discipline | Referee hometown vs. club region, family background, card/penalty tendencies, history with the clubs (`leagueTarget` means referee/league targeting only, never a league objective) |
| Style match-up | Formations, pressing/counter/set-piece interactions, key positional duels |
| Fitness & injury recurrence | Rest days, travel/away runs, injury site and positional impact, recurrence probability, λ adjustment for confirmed absences |
| Context & competition status | Title race, relegation, European places, derby, cup round; season status and table situation |
| Competition priority | Rotation tendency, strategic abandonment of secondary competitions, manager statements |
| Negative news | Dressing-room conflict, unpaid wages, transfer turmoil, bans/discipline (`newsAnomaly` only records real anomalies) |
| League targeting | Referee controversies, scheduling, disciplinary investigations and external hostility signals |
| Match-fixing signals | Single-book outlier, cross-book dispersion/abnormal prices, line vs. strength/motivation mismatch, sharp-vs-public divergence, cleaned abnormal news, volume anomaly (0 and disclosed when no public volume) |

**3 · Models & tools**

| Role | Model / tool | Input boundary |
|---|---|---|
| Numeric N1 | Local `predictMatch` (v9.2 numeric core) | JC odds + 33–35 book consensus + Crown + team stats + referee + numeric rest/injury inputs |
| Numeric N2 | DeepSeek V4.1 flash 1214 numeric (qianfan CLI; arkcli Agent Plan same model for consistency check only) | Numeric inputs + algorithm output only; never reads `qual` |
| Numeric N3 | TRAE local numeric | Market de-vig anchor + home/away goals, form, rest, card risk, line movement |
| Info I1 | Local `infoLayer` formula | Cleaned `qual` and `gaps` only; never sees odds |
| Info I2 | DeepSeek V4.1 flash 1214 info-only | Cleaned `qual` only; no odds or numeric model outputs |
| Info I3 | TRAE local info | Independent judgement from the intelligence layer only |
| Fusion | `ensembleRoutes` / `fuseSixRoutes` | Confidence-weighted within layers + consensus; dynamic per-match `w_info` 8%–48% between layers, refit to λ and derived markets |

**4 · Extended sources (per gap)** — OddsPortal / Oddspedia (cross-book moves), Betfair / Smarkets (real exchange fills), FBref / Understat (xG/xGA), Sofascore / FotMob (line-ups), Transfermarkt (injuries and values), 500.com (secondary odds check), China Weather (kick-off conditions).

Nowscore is the lifeline of the independent model: without home/away split goal data the model degrades into restating the book, and layer 7 must then state "independent model unavailable — market analysis only". Full collection conventions are in [references/data-collection.md](references/data-collection.md); V14 six routes and the `qual` schema are in [references/v14-six-route.md](references/v14-six-route.md).

### Disclaimer

**For research and educational purposes only. Not betting advice. No guaranteed returns.** All probabilities are estimates derived from prices and models. Gambling carries a high risk of losing all capital. Comply with local laws; 18+ only. Data are live snapshots of public sites and may be stale, missing or wrong — verify before use. The author accepts no liability for any consequence of using this project.

Licensed under [MIT](LICENSE).

See [SKILL.md](SKILL.md) for the workflow, [references/model-and-calibration.md](references/model-and-calibration.md) for the model math and the 33-match backtest, and [references/data-collection.md](references/data-collection.md) for the source list.