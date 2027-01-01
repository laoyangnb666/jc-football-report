# V14 六路独立预测与动态融合（2027-01-02 起，内核 V14.6）

> 本分册是 V14 的主口径。`SKILL.md` 的铁律 19/20 与 §V14 是摘要，详细实现、提示词、命令、公式、报告版式以本文为准。旧的 v9.2 两分区长报告与固定 62/38 两路融合只在 `row.sixRoutes` 缺失时作兼容分支。
>
> 约定：**内核版本号仍是 `V14`**（`analyze.js` 的 `VERSION='v14'`）；六路动态融合是 V14 内部的 v14.6 修订。

## 0. 文件与脚本清单

| 文件 | 用途 |
|---|---|
| `scripts/analyze.js` | 内核：`predictMatch`（v9.2 数字算法）、`infoLayer`、`formulaInfoRoute`、`ensembleRoutes`、`fuseSixRoutes`、`predictV14`（检测到 `row.sixRoutes` 自动走六路）、`fixScore` |
| `references/data-collection.md` | 数字/非数字数据采集口径与 V14 增量 |
| `references/model-and-calibration.md` | 数学模型与历史回测；第十三节为 V14 六路公式（待回测） |
| `references/analysis-framework.md` | 分析检查表；V14 增加信息层字段检查 |
| `references/report-template.md` | V14 默认简洁最终预测版式（5 页）；旧两分区版仅兼容 |
| 临时管线（不随 Skill 发布，按需重建） | `v14_fetch_numeric.py` / `v14_crown2.py` / `build_rows_v14_*.py` / `gen_prompts_v14.js` / `call_qianfan_cli_numeric.py` / `gen_info_prompts_20270102.py` / `call_qianfan_info_20270102.py` / `gen_trae_routes_20270102.py` / `run_v14_six.js` / `gen_report_v14_six_*.py` / `check_pdf_v14.py` |

## 1. 第一步：数据收集（先数字，后非数字；全落盘才预测）

### 1.1 纯数字层（优先捷报比分、竞彩官网，拿不到才联网搜索）

- 竞彩官网：`https://webapi.sporttery.cn/gateway/jc/football/getMatchCalculatorV1.qry?poolCode=hhad,had,crs,ttg,hafu&channel=c`（需 `Referer: https://www.lottery.gov.cn/jc/jsq/zqspf/`）。记录 `matchNumStr / leagueAbbName / homeTeamAbbName / awayTeamAbbName / matchDate+matchTime / hc / spf / rq / zjq / bettingSingle`；`bettingSingle` 不在 `had` 内。
- 欧赔（机构数尽量多）：`https://1x2d.titan007.com/{fid}.js`，`var game=Array("...")` 每项 `|` 分割：`f[2]` 公司名、`f[3..5]` 初盘主平客、`f[10..12]` 即时主平客；校验 `min>1.01` 且倒数和 1.00–1.35。当前白名单 35 家 `MAJOR`；原始文件可能含数百条公司记录，V14 要求尽可能扩大清洗范围而非只用 35 家（2027-01-02 实际只用 35 家，需继续改进）。
- Crown 亚盘/大小球：`https://live.nowscore.com/analysis/odds/{fid}.htm` 的 `Crown全指数` 表「全场」行：独赢 3 项 + 主水/让球盘/客水 + 大球水/大小盘/小球水。旧 `odds/match/{fid}.htm` 已变 JS 骨架，不能再用旧 `parse_crown`。
- 主客统计：`https://live.nowscore.com/analysisJs/data{fid}.js` 的 `h_data/a_data`（按球队 ID 过滤主客场、半衰期加权、休息天数）；`teamstats` 34/34 应成功。
- 裁判纪律：`https://live.nowscore.com/info/referee/{fid}.htm`；无数据时页面仅约 7KB，返回「本场暂无裁判分析数据」。
- fid 映射：`https://live.nowscore.com/schedule.aspx?f=sc1/sc2`（Chrome MCP 打开读 `td[id^="mt_"]`）或 `livestatic.titan007.com/vbsxml/bfdata_ut.js`（`^` 分割，`p[0]=fid, p[2]=联赛, p[5]=主队, p[8]=客队, p[11]=时间, p[57]=竞彩编号`）。
- 数字层核对（Chrome MCP 必做）：打开竞彩官网 `https://www.lottery.gov.cn/jc/jsq/zqspf/` 解析行 DOM 逐项对比落盘 `spf/rq/让球盘`；抽检 Crown 页与 `1x2d` 页；**必须核对 `now > kickoff` 或官网已不显示该场 → 强制「停售不买」**（2027-01-02 实测 周五008 01:30 开赛，01:41 官网已隐藏）。
- 数字层**没有**使用多模态输入（未喂图/视频）；若要做，应补首发图/伤停图等，属未完成改进项。

### 1.2 非数字信息层（原要求：浏览器打开直播吧、懂球帝抓取，收不到再联网搜索）

**正确执行顺序**：
1. 用 Chrome MCP 真正打开直播吧 `https://www.zhibo8.com/` / `https://news.zhibo8.com/zuqiu/` 与懂球帝 `https://www.dongqiudi.com/` / `m.dongqiudi.com`，逐场进入赛前新闻/伤停/首发/发布会页面，保存 URL + 原文片段 + 抓取时间；
2. 直播吧/懂球帝页面确实没有时，才使用 WebSearch/WebFetch 补；
3. 可多开 agent 并行，但每个字段必须能溯源到具体 URL 与时间；禁止把 WebSearch 摘要说成浏览器抓取。
4. **2027-01-02 的缺口（必须诚实披露）**：当日实际只用了 WebSearch/WebFetch（5 组 agent），170 条证据中懂球帝 47 条、直播吧仅 3 条，105 条 gaps；`social/style/background/rest/competition` 数值不少是 agent 推断。不得把“字段已填满”当成“信息已核实”。

**`qual` 字段 schema（全部可选但需填）**：
```jsonc
{
  "standings": {"homePos": 0, "awayPos": 0, "homePts": 0, "awayPts": 0, "note": ""},
  "social": {"home": -1..1, "away": -1..1, "note": "社媒/发布会兴奋度与原文"},
  "referee": {"name": "", "region": "", "familyNote": "", "bias": -1..1, "strictness": 0..1, "note": ""},
  "style": {"homeEdge": -1..1, "note": "踢法/阵型/对位"},
  "background": {"mustWin": -1..1, "importance": 0..1, "titleRace": false, "relegation": false, "note": "赛事地位/赛前形势/重视度"},
  "rest": {"home": {"fatigue": 0..1, "injuryLoad": 0..1, "recurrence": 0..1, "positionImpact": 0..1, "reserve": 0..1, "note": "伤病名单/部位/位置影响/复发/上一场体能"},
           "away": {"...": "..."}},
  "competition": {"priority": 0..1, "rotationRisk": 0..1, "note": "赛事重视度/轮换"},
  "negativeNews": {"home": 0..1, "away": 0..1, "note": "只填场外负面：更衣室/欠薪/球迷抗议/转会/处罚，不要把连败和伤病混入"},
  "leagueTarget": {"home": 0..1, "away": 0..1, "note": "只填是否被联盟/裁判针对；不是联赛目标"},
  "fixSignals": {"newsAnomaly": 0..1, "notes": "只填真实假球/盘外异常；正常盘口变动、基本面背离、伤停一致填 0"},
  "notes": [], "evidence": [{"fact": "", "url": ""}], "gaps": []
}
```

**情报层必须覆盖的内容**（按原需求）：赛前球员/球队社媒表态与兴奋度；裁判地区/家庭关系/执法风格；踢球方法与对位；比赛背景与重要性；球员休息/体能/伤病部位与位置影响/复发概率/上一场体能；球队赛事地位与赛前形势（保级/夺冠/被联盟针对）；赛事重视度；近期负面新闻影响；是否遭联盟针对；假球风险信号。查不到就如实写 `gaps`，不要编造数值。

**语义清理（强制，`clean_qual_*.py`）**：
- `leagueTarget`：只认“被联盟/裁判针对/官方处罚/扣分/禁赛/调查”的明确原文；否定句（未见/无纪律处罚/非针对）一律 0。2027-01-02 原 34/34 全被误填为争冠/保级目标，已全部归零。
- `fixSignals.newsAnomaly`：只认真实异常新闻/传闻与资金同向；备注写“非假球/常规/与信息一致/盘口与基本面背离”一律 0（或 ≤0.1）。2027-01-02 原 34/34>0（最高 0.6）属污染，清理后仅 5 场 ≤0.1，fixScore 最高 31→24。
- 裁判：捷报裁判页有数据的 9 场要从 `disc` 回填姓名（2027-01-02 原 qual 13 场空名，回填 9、仍 4 场无公开裁判：周日003/013/014/017）。
- 缺口 `gaps` 数量进入信息可靠度；每场保留 `evidence` 与 `gaps`。

## 2. 第二步：六路独立预测（数字 3 路 + 信息 3 路）

定义：**三个预测执行方 × 两个场景 = 6 份互不参考的预测**（不是 6 个模型；DeepSeek 只有 V4.1 flash 1214 一个模型）。arkcli 与 qianfan 都是同一 DeepSeek，arkcli 只做一致性复核、不重复计权。

### 2.1 数字场景 3 路（输入只允许数字 + 算法输出）

| 路 | 执行方 | 输入/规则 | 输出 |
|---|---|---|---|
| N1 | 本地算法 | `predictMatch(row)` v9.2：三市场共识 λ + 独立强度 + 纪律 + ρ/DRAW_BOOST + 闸门 | `probs[H,D,A]`，置信 `clip(0.82−σ×1.0,0.45,0.78)` |
| N2 | DeepSeek 数字版 | 仅喂 `buildNumericPrompt(row, base)`：竞彩赔率、33–35 家共识、Crown、主客统计、裁判纪律、伤停数字；不给 qual | JSON `direction/probs/confidence/score/evPick/notes` |
| N3 | TRAE 本地数字版 | 市场去水概率为锚，独立叠加主客分离得失球差、休息天数、裁判+球队红牌风险、初盘→即时位移（`gen_trae_routes_20270102.py`） | 同上；不调用外部模型 |

DeepSeek 数字版调用：
- **qianfan CLI（首选，充值后 platform profile 可用）**：`qianfan +chat --model deepseek-v4.1-flash-1214 --format json --max-tokens 4000 --temperature 0.25 --system "只输出合法 JSON" --file prompt.txt`。`--file` 避免 Windows 长中文/引号转义；`max_tokens ≥ 3000`（推理 token 先扣，500 会空；个别场 6000 仍空可重试 9000）。34 场 3 并发约 2 分钟，单场 2–7.5k tokens。
- **arkcli 复核通道（Agent Plan，无需新 Endpoint）**：`arkcli +chat --model deepseek-v4.1-flash-1214 --instructions ... --temperature 0.25 --max-output-tokens 4000 --no-progress --format json "<prompt>"`，前置 `ARKCLI_NO_UPDATE_NOTIFIER=1 ARKCLI_CALLER_TYPE=ai_agent ARKCLI_CALLER_NAME=trae ARKCLI_SKILL_NAME=arkcli-chat`。当前 profile `agent-plan_cn-beijing_personal` 的文本资源含该模型（内部映射 `deepseek-v4-1-flash-261214`）。2027-01-02：34/34 成功，与 qianfan 方向一致 33/34、概率均差 1.05pp。
- **Token Plan 个人版 Key 应急直连**：`https://qianfan.baidubce.com/v2/tokenplan/personal/chat/completions`（Bearer 使用专属 Key，仅环境变量读取，不落盘）；普通 `https://qianfan.baidubce.com/v2/chat/completions` 会报 `token_plan_person_api_key_not_allowed`。CLI 1.0.1 尚未支持 TokenPlan profile。
- 2027-01-02 运行结果（供对照）：qianfan 34/34、arkcli 34/34；qianfan 34 场 `llm_numeric_qianfan_20270102.json`，ark 34 场 `llm_numeric_ark_20270102.json`。

数字场景提示词（`buildNumericPrompt` 摘要）：
```
你是足球量化定价分析师。只根据以下纯数字盘口数据与算法输出，给出独立预测。
只输出严格 JSON：{"direction":"主胜|平局|客胜","probs":[主,平,客],"confidence":0-1,
"score":"1-5 字","evPick":{"market":"spf|rq","pick":"主胜|平局|客胜","odds":number},"notes":"30字内"}。
数据：{no,lg,home,away,kickoff,hc,spf,rq,zjq,single,consEU,consSD,nBooks,ouLine/ouOver/ouUnder,
ahLine/ahHome/ahAway,team,discipline,injuryAdj,model:{lambdaTotal,lamH,lamA,w,probs,forecast,rec,sigma,rho}}
```

### 2.2 信息场景 3 路（输入只允许核实后的非数字情报 + 背景积分；不给赔率/数字模型）

| 路 | 执行方 | 输入/规则 | 输出 |
|---|---|---|---|
| I1 | 本地公式 | `formulaInfoRoute(info)`：`adj = infoLayer(qual).adjH`（±0.28）→ `probs = norm([0.38·e^{1.8adj}, 0.30, 0.32·e^{−1.8adj}])`，置信 `clip(0.50+0.30·|adj|/0.28,0.45,0.72)` | `probs` |
| I2 | DeepSeek 信息版 | 只喂 `prompts_info_*.json`：身份/联赛/排名 + qual 的 social/referee 定性/style/background/rest/competition/negativeNews/leagueTarget/notes/gaps；**不含 spf/rq/consEU/team/λ/预测** | JSON `direction/probs/confidence/score/key/notes` |
| I3 | TRAE 本地信息版 | 中性主场先验 38/30/32 为锚，独立加权：积分差 `0.12×(homePts−awayPts)/30`、social 差 0.10、style.homeEdge 0.20、mustWin 0.06、伤停负荷差 0.22、疲劳差 0.10、reserve 差 0.06、负面新闻差 0.12、leagueTarget 差 0.05（`gen_trae_routes_20270102.py`） | 同上，置信随 gaps/裁判名/信号强度 |

信息层提示词（`prompts_info_20270102.json`）：
```
你是足球赛前情报定性分析师。只依据下面这场比赛的赛前非数字情报（伤停与体能、发布会/社媒氛围、
裁判背景、踢法对位、战意与赛程、负面新闻等），不要使用任何赔率/盘口数字，也不要假设你看到了盘口。
请独立给出这场比赛的胜平负判断。必须输出严格 JSON：
{"direction":"主胜|平局|客胜","probs":[主,平,客],"confidence":0-1,"score":"1-5字",
"key":"20字内核心依据","notes":"30字内"}。
情报：{no,lg,home,away,kickoff,standings,social,referee{name,region,familyNote,note},
style,background,rest,competition,negativeNews,leagueTarget,notes,gaps}
```
2027-01-02：DeepSeek 信息版 34/34 成功（`llm_info_qianfan_20270102.json`，单场 1.4–3.6k tokens）。

## 3. 动态融合公式（`ensembleRoutes` / `fuseSixRoutes`）

- 层内：
  - 各路概率按 `confidence` 加权平均（缺失/非法路由剔除并回退 `[0.4,0.3,0.3]` / 跳过）；
  - 一致性 `consensus = clamp(1 − 1.6 × avgPairwiseTV, 0, 1)`，`TV=0.5·(|pH−qH|+|pD−qD|+|pA−qA|)`；
  - 输出每路的方向/概率/置信用于审计。
- 层间：
  - `infoReliability = clamp(0.88 − 0.075×gaps数 + (裁判名非空?0.06:0) + (evidence≥5?0.04:0), 0.30, 0.90)`；
  - `scoreN = consensus_num`；`scoreI = consensus_info × infoReliability × (0.55 + 0.45×infoCoverage)`（`infoCoverage` 为 infoLayer 填充字段比例）；
  - `w_info = clamp(scoreI / (scoreN×1.45 + scoreI + 1e−9), 0.08, 0.48)`；
  - `P_final = (1−w_info)×P_num_ensemble + w_info×P_info_ensemble`；
  - `_fitLambdasToProbs(P_final, base.lamH, base.lamA)` 在 ±0.6 球局部搜索拟合 λH/λA，保持比分/总进球/让球/双方进球全部从同矩阵复算；
  - 假球 fixScore≥60 不调整权重，直接 cap 参与度 ≤15、禁推；≥40 扣 22；≥20 扣 10。
- 2027-01-02 实测：34 场 `w_info` 28.5%–35.5%（旧固定 38% 不再使用）；数字三路一致度普遍高于信息三路，信息权被自动压低。

## 4. 参与度 1–100、要不要购买与假球评分

- 参与度（六路版）：
  `score = 5 + clip(EV%×2.6,0,40) + clip(边际pp×1.6,0,20) + clip((0.26−σ)/0.26,0,1)×12 + infoReliability×8 + 单关4 + 数字方向同候选+4否则−2 + 信息方向同候选+4否则−2 + 位移2 − 方向不一致8 − clip((赔率−2.5)×5,0,15)`
  - 无候选时 `score = 6 + round(infoCoverage×6)` 且封顶 30；
  - fixScore 20–39 −10、40–59 −22、≥60 封顶 15；无候选封顶 30；
  - `buy = 有候选 && score > 30`；`buyBox.decision = buy ? (single ? '购买' : '购买（仅串关腿）') : '不购买'`；
  - **>30 必须写出购买策略**（单关可投=主推/小注；单关关闭=串关腿，标注 EV/边际与≥3腿复利抽水警告）。
- 假球嫌疑评分 `fixScore` 1–100：`late_single_book_drop +24`（逐家初盘→即时最大位移 − 全市场均值后的超额）、`cross_book_outlier +18`（机构分歧 σ / 异常报价家数）、`line_mismatch +16`、`sharp_soft_split +14`（Pinnacle/Betfair/Sbobet vs 大众庄）、`news_anomaly +12`（只用清理后的真实异常）、`volume_spike +12`（无公开成交量=0 并披露）。≥60 禁推；≥40 可疑；≥20 关注。参考：CAS 2015/A/4351、学术异常成交量研究、中国足协 2026-01-29 处罚通报。2027-01-02 清洗后最高 24（周六016，关注），无 40+。
- V14.6 2027-01-02 结果：12 场要买（全部仅串关腿）、22 场不买（含周五008 停售）；前五：周日012 68、周六017 64、周日007 62、周六022 58、周六002 57。与旧固定两路对比：方向变 2 场、购买变 7 场（周六019/周六020 从买变不买；周六022/周日002/周日009/周日016 新进）。

## 5. 报告版式（V14 默认：简洁最终预测版，2027-01-02 v3 为 5 页）

1. **封面（深色 `.cover`）**：品牌行 + 日期/场次/单关关闭说明 + 一句方法论（六路、动态 w_info 8–48%）+ KPI 表（数字/信息数据、要不要购买场次、假球最高分、关注场）+ 12 个串关腿清单 + 数据源与免责声明。
2. **逐场卡片**（每页 10 场、2 列；`.pg{width:210mm;height:274mm;padding:9mm 11mm 6mm;overflow:hidden}`，`.mc` 边框，要买卡绿色描边）：
   - 头部：`编号 · 联赛 · 开赛时间` + `假球评分 X/100 · 等级`
   - 对阵：`主 vs 客`
   - 预测：`最可能方向与概率（主/平/客）` + 仅让球在售提示 + `总进球区间 · 大/小 2.5 · 让球(x) 主/平/客`
   - 六路摘要：`6路 数{pn}(合%) · 信{pi}(合%) · DS数方向/信方向 · 动态信息权 w% · 终{pf}`
   - 小框：`要买（仅串关腿）` 或 `不买` 或 `停售` + 策略/原因（停售：开赛已过官网下架；不买：参与度≤30 门槛）
3. **末页方法与数据卫生**：六路公式与权重、假球评分与清理、数据卫生（leagueTarget/newsAnomaly 修复、裁判回填、WebSearch vs 浏览器缺口、Chrome 核对数字、停售修正）、串关提示（只给 2 串 1 低腿数示例 + ≥3 腿警告）、免责声明。
4. **样式**：复用上一版 `<style>` 段 + 追加 `.pg/.cards/.mc/.box/.strat/.meth`。实测坑：每页超过 10 张卡（6 行）或 6 路摘要过长会把底部策略裁掉；每页 10 张、`.mc-f` 6.15pt、`.mc-b margin-top:1mm` 可容纳 5 行。**验收必须**: PyMuPDF 检查 34 个编号全部出现、每个 buy 卡 `pickLabel` 在 PDF 文本中出现（防裁切）、`maxY≤842`、`maxX≤595`、页数 5。
5. **交付**：PDF 落 `D:\足球数据\竞彩足球V14最终预测报告_<date>_v3.pdf` + HTML；未获用户明确要求不要 git push。

## 6. 常见错误清单（V14 新增）

1. `leagueTarget` 写成“争冠/保级目标”——语义错误，必须归 0（除真正被针对证据）。
2. `newsAnomaly` 把“盘口与基本面背离/换帅/伤停与盘口一致/非假球信号”计为异常——污染 fixScore。
3. 只抓 WebSearch 摘要就声称“打开直播吧/懂球帝抓取”——禁止，必须区分浏览器原文与搜索摘要，并在报告披露域名统计与 gaps。
4. qual 字段全填 non-zero 但无证据/推断——禁止把推断包装成事实；数值必须能追溯或标为估计并降权。
5. 没核对开赛时间/官网停售——周五008 案例。
6. 固定 62/38 或只让一个模型占一边——不是六路；`predictV14` 只有在 `row.sixRoutes` 存在时才走六路动态融合。
7. `arkcli` 与 `qianfan` 同一 DeepSeek 不重复计权；只作一致性复核。
8. DeepSeek 数字/信息提示词串味（数字版给 qual 或信息版给赔率）——破坏“独立预测”，必须隔离输入。
9. `max_tokens` 设太小（500）导致推理把输出额度耗尽、`content=''`；≥3000 并按 finish_reason 重试。
10. 报告末页/卡片 overflow hidden 裁切而不做程序化校验——用 PyMuPDF 检查全部编号 + 策略文本。