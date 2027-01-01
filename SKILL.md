---
name: jc-football-report
description: Build institutional-grade China sports lottery football analysis reports with de-vig pricing, an independent Dixon-Coles strength model, backtest calibration, and a per-match forecast (score / total goals / 1X2). Use when the user asks for 竞彩分析, 足球预测报告, 盘口分析, or a PDF football odds report.
---

# 竞彩足球机构级分析报告

> **版本：v10.0（2026-12-26，全免费）**｜模型内核 v9.2｜变更记录见 [README.md](https://github.com/laoyangnb666/jc-football-report#更新说明changelog)，模型校准见 `references/model-and-calibration.md` 第十二节。

产出一份可复算的 PDF 报告：把赔率还原成概率，用**盘口之外的独立信息**做出自己的概率，再把两者与公众资金流三方对照，并对**每一场**写出综合预测与判断。

## 铁律

1. **每一场必须有综合预测。** 在售 N 场就写 N 行，顺序固定为 **比分（top-5 分布）→ 总进球（区间 + 大/小）→ 胜平负**。不允许只写焦点场。
2. **每一场必须有判断。** 判断落到具体选项（主胜/平/客胜/让球一侧/总进球某桶/回避），理由里至少含一个数字。
3. **比分永不给单值。** 三轮回测 top1 命中 0/34，top5 26.5%。只给带概率的排名分布和累计覆盖率。
4. **模型必须有盘口之外的输入。** 只用盘口反解 λ 再回推概率，是复述盘口而不是预测（偏差恒 <3pp）。必须接入捷报的主客分离得失球。
5. 报告只做定价与情报分析，不承诺收益。概率是模型与盘口的推算值。
6. 所有数字必须来自脚本输出，不得手写估算。
7. 每个进入模型的数字都要能追到源；不能追源的进文字并标「待验证」。
8. **回测先于结论。** 每轮必须把上一轮已完赛场次跑一遍 `backtest()`，把「实际命中率 vs 盘口隐含概率」写进报告，再据此调整阈值。
9. 本 skill 只沉淀方法与版式，不保存任何一轮的具体赔率、场次或结论。
10. **先报「可下注场次数」，再谈具体场次。** 竞彩单场抽水 13–15%，跟市场走的模型几乎必然全部负 EV。正常日子的正确答案是「0–2 场可小注，其余不推荐」，不要为了凑内容把负 EV 场次包装成推荐。
11. **定性修正必须可查源、量化到 λ。** 伤停/动机/首发/赛程等软信息只允许改成明确的 λ 增减（如「客队 λ −0.30」），并在报告中写出依据（直播吧/懂球帝/官方首发等可访问链接）。不接受「感觉他会赢」这类无出处的判断。
12. **真实实力优先于积分排名。** 球队强弱要参考阵容质量、伤停结构、近期 xG 走势与赛程强度，不能只按联排名次换算赔率——积分榜受运气影响，阵容残缺才是当周的真实强度。
13. **不用模型猜胜负，用价差找错价。** 五轮累计模型方向 60.9% vs 去水 60.2%，差异在噪声内。买入理由只能是「竞彩价格 vs 海外共识」的价差，不能是「模型看好」。
14. **EV 必须过 ρ 敏感性闸门。** 同一组 λ 在 ρ ∈ {0, −0.05, −0.10, −0.15} 下复算，凡 EV 符号随 ρ 翻转的选项一律列为禁买（例：0 球档 EV 在 ρ=0 时由 +24.5% 跌至 +0.1%，即模型伪影）。
15. **数据先行，取齐再生产。** 必须先把当期全部数据落盘（竞彩官方全玩法、捷报三层、联网核查的伤停双源、传足共识概率、上一轮全部比分）并逐项校验，才允许开始写报告。禁止「边抓边生成」「先用占位数字再回填」。确实取不到的项，在数据卫生层列明原因并降级该维度，不得用估算值补位。
16. **报告分区固定为「先建议、后分析」。** 第一分区只给投注建议（简单明了、可一眼决策），第二分区才是数据分析（回测、定价、情报、逐场预测）。详见 [references/report-template.md](references/report-template.md) 〇 节。
17. **联赛特调必须过验证闸门（v9.1 新增）。** 联赛/赛事习惯只允许两种形式进模型：①可溯源的赛事情境修正（轮换/动机/新帅/空场/疲劳/告别战等，量化到 λ、双源、设否决）；②联赛先验披露（场均进球/主客进球/平局率/大2.5率，双源）用于判定 caution。**纯联赛进球环境缩放（经验 LOO 因子或外部赛季先验乘 λ）必须在回测池上显示稳定改善（1X2 logloss/Brier 改善且进球 MAE 不升）才允许启用**；2026-12-09 的 26 场池验证中五方案全部未过（1X2 Δ≤0.0003、MAE 反升 0.02–0.03），故默认不启用。验证表必须进报告（联赛特调节）。
18. **平局校准 + 方向闸门 + 强热门保护（v9.2 新增，2026-12-18）。** ①44 场池（11-29 20 + 11-30 6 + 12-09 18）实际平局 31.8% vs 模型 25.0%：ρ 默认 −0.10→−0.15；**基准平局概率 ≥22% 的均衡场**对角元 ×1.15（强弱悬殊场不加压，否则会把曼城 1.12 这类强热门的平局赔率 6.75 错估成 +EV）；44 场池 LL 1.0881→1.0753、Brier 0.6619→0.6530。②方向闸门：模型方向与去水方向不一致且概率差 <4pp → `forecast.spf` 采信去水方向并写 `spfSrc`。③强热门保护：去水热门 ≥65% 时禁止推荐平局/冷门侧（独立层对强队收缩偏差造成假 EV，例 周六013 曼城平局@6.75 被拦）。④ρ 闸门 EV 复算必须带同一条件平局放大口径（`probAt` 传 `DRAW_BOOST`）。

## 流程

按顺序执行，不要跳步。

1. **回测上一轮**：拿到已完赛比分，用 `backtest(preds, results)` 跑出逐市场命中率，与 [references/model-and-calibration.md](references/model-and-calibration.md) 的待验证清单核对。**这一步在采集新数据之前做。**
2. **采集（全量落盘后才可进入下一步）**：竞彩官网在售场次（胜平负/让球/总进球/比分/半全场 + 支持率 + 官方概率），捷报逐场（主客分离得失球、盘路、18 家初盘与即时亚盘/水位、大小球、天气、**裁判页纪律数据**），直播吧与搜索补齐伤停/动机/裁判，传足当期 14 场的多家平均概率。口径见 [references/data-collection.md](references/data-collection.md)。**v5 起必须取捷报 16+ 家即时欧赔，用来构造海外共识 λ。**
   采集完成判据（缺一条就继续补，不许开工）：每场都有 `spf/rq/zjq`、`consEU(nBooks≥16)`、`ouLine/ouOver/ouUnder`、`ahLine`、`team.home.home` 与 `team.away.away`、`discipline`、`injuryAdj` 且有源链接；传足 14 场都有 `p[3]`；上一轮已完赛场次有双源比分。
   **源故障备用路径（2026-12-09 实测）**：`live.nowscore.com/data/*.js` 与首页被 WAF 重置连接时，改用 ① 逐场路径（analysisJs/analysis/odds/referee 仍可用）；② `cp.nowscore.com/buy/jingcai.aspx?typeID=105&oddstype=2[&date=YYYY-MM-DD]` 服务端渲染页拿 fid 映射与历史完场比分；③ 回测比分双源 = 500 开奖页（trade.500.com/sfc/?expect=期号，含 data-pjgl 与开奖比分）+ cp 历史页/懂球帝/央视/官网。官方单关开关字段为 `bettingSingle`（不在 had 内）；`getMatchResultV1.qry` 开奖接口 403 时勿重试，走 ③。SPF 未开售场（spf=null）市场映像用 consEU 均赔代入 fit2D 并披露，方案只留让球盘。
   **欧赔/亚盘备用路径（2026-12-18 实测）**：捷报 `odds/match/{fid}.htm` 已加登录墙（页面只剩 10KB 骨架）时：① 35 家欧赔 = `https://1x2d.titan007.com/{fid}.js`（`var game=Array("公司ID|..|公司名|初盘主平客|..|即时主平客|..")`，按 35 家白名单过滤取均值/离散度，`Matchname_cn`、`hometeam_cn` 也在同文件）；② 亚盘/大小球 = `https://live.nowscore.com/analysis/odds/{fid}.htm`（Crown 全指数「全场」段：独赢3 + 主水/盘/客水 + 大球水/盘/小球水），单家替代须在数据卫生披露；③ 历史比赛同 fid 亦可用于"线性回溯"。
3. **建模（v5 五层）**：`scripts/analyze.js` 的 `predictMatch(row)` 一次产出 λ（共识 + 独立 + 融合）、比分分布、总进球桶与区间、胜平负、让球、双方进球、半全场、判定。数据以对象传入，字段见脚本文档头。
   - **L1 共识 λ**：16–17 家即时欧赔取均值去水，拟合 λ 与偏斜；竞彩只做价格与 EV 基准。
   - **L2 独立 λ**：捷报主客分离得失球 + `shrink(K=8)` + 近 6 场状态（0.15）。
   - **L3 盘口位移**：≥4 家且初盘→即时均值位移 ≥0.20 才触发 ±0.10 球。
   - **L4 裁判层**：捷报 `/info/referee/{id}.htm` 与 api-sports `referee`；未公布即标「未公布」，不进模型。
   - **L5 纪律层（v5.1 新增）**：红牌风险自动修正 λ——裁判场均红牌与球队近 10 场场均红牌各取 0.5 权重合成 λ_red，P(吃红)=1−exp(−λ_red)，按「10 人作战 λ −40%/对方 +30%、期望作用时长 0.35」折算，封顶 ±0.12 球。黄牌/犯规只做「高摩擦场次」披露。累积黄牌停赛走 injuryAdj 通道。
   - **L6 联赛特调（v9.1 新增，铁律 17）**：赛季习惯先验表（双源）+ 赛事情境修正进 injuryAdj；环境缩放因子默认 1，除非回测池验证通过。中立场杯赛主客分离统计降级披露。
   - 融合：`λ = (1−k)·λ_共识 + k·λ_独立`，联赛 k=0.35，杯赛 k=0.25；ρ = −0.10。
4. **判定与方案**：`verdict` 字段给简明判定，`rec` 字段（`buildRecommendation`）给完整购买方案——级别（主推/小注/观察/回避）+ 玩法 + 选项 + 赔率 + 概率/隐含 + EV + 仓位 + 否决条件。**不要手改阈值**；规则与理由见下文与 [references/model-and-calibration.md](references/model-and-calibration.md)。
5. **补齐逻辑**：按 [references/analysis-framework.md](references/analysis-framework.md) 八节检查表逐项过，标出进模型 / 进文字 / 因缺数据降级。
6. **组装**：严格按 [references/report-template.md](references/report-template.md) 的两分区结构写 HTML——第一分区（01 逐场建议总表 → 02 传足建议）简短在前，第二分区（03 回测 → 04 定价引擎 → 05 基本面 → 06 市场与纪律 → 07/08 逐场预测 → 09 数据卫生）在后。**版式直接复用上一版报告的 `<style>` 段**，不要每次重写 CSS（见 template 第七节）。
7. **渲染（已验证管线，按此执行）**：
   ```powershell
   Start-Process -FilePath "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" `
     -ArgumentList '--headless=new','--disable-gpu','--no-pdf-header-footer',
       '--print-to-pdf=<绝对路径>.pdf','file:///<HTML 绝对路径>' -Wait
   ```
   页面须 `@page{size:A4;margin:0}`、封面 `.cover` 高 297mm（不要 296，实际渲染 296 会留白）、内容页 `.sec` 宽 210mm 高 274mm、`padding:13mm 14mm 10mm`、`page-break-after:always`、最后一节 `.last` 取消分页。
   **验收必须程序化，不能只看页数**：用 PyMuPDF 逐页读 text blocks，检查 `maxY ≤ 842`、`maxX ≤ 595`（越界即表格列宽或字号超了），并打印页数（6 场 + 传足 14 场基准为 10 页）：
   ```python
   import pymupdf
   d = pymupdf.open(pdf)
   for i, p in enumerate(d):
       b = p.get_text('blocks')
       print(i+1, max(x[3] for x in b), max(x[2] for x in b))  # 842 / 595 为上限
   ```
   若 `mcp_qieman_RenderHtmlToPdf` 可用也可用，但版式必须过上面同一套边界自检。
   **渲染坑（2026-12-10 实测）**：① `Start-Process -ArgumentList` 传参可能静默不打印，改为 shell 直接 `& msedge.exe --headless=new ... --user-data-dir=<独立临时profile> --print-to-pdf=...`（复用用户正在运行的 Edge profile 会委托失败）；② 目标 PDF 被阅读器占用时 Edge 报 0x20 拒绝写入——改交付 `_v2` 文件名，勿反复重试；③ 卡片 meta 行左右两段超宽会挤叠：`.fc-meta` 用 `display:block` 两行块级 span（行1 赛事·时间·单关，行2 λ/共识/独立/k/ρ/λ主客），不要单行 flex。
8. **交付**：`computer://` 链接 + 3 个核心结论。

## 逐场判定规则（v2，已按回测修正）

先算四个量：

- `dev[i]` 去水概率；`Δ[i] = 支持率 − 去水`（pp）
- `md[i] = 模型概率 − 去水`（pp）
- `ev[i] = p × odds − 1`

| 条件 | 级别 | 理由模板 |
|---|---|---|
| SPF 未开售，仅让球盘，且模型让球最高侧 EV > 2% | 关注 | `模型 61.2% vs 隐含 47.0%，EV +12.8%` |
| 支持率第一方向 ≠ 去水第一方向 | 关注 | `资金在平局（Δ+5pp）与定价相反，回测中此类场次定价方 3/3 命中，采信定价` |
| Δ ≥ +15pp 且模型不支持该侧 | 回避 | `人气 +20pp，模型仅 15.3% 低于去水 22.0%，价格不含补偿` |
| Δ ≤ −8pp **且** 模型同向 **且** max\|md\| ≥ 2pp | 关注 | `缺口 −8pp 且模型同向（33.2% vs 28.3%），EV +5.1%` |
| max\|md\| ≤ 3pp | 观望 | `模型与去水偏差 1.5pp，定价有效；人气最大偏离 +10pp` |
| 其余 | 中性 | `模型偏差 3.1pp（客胜方向），人气 Δ 5pp，无结构性错价` |

**与 v2 的关键差异（v3，依第二轮回测）：**

1. **新增超短赔主推规则**：去水第一方向概率 ≥66% + 模型同向 + 该侧伤停修正 ≥−0.15 + 资金方向无分歧 → 主推单关（三轮 14/16=87.5% 对隐含 67%）。方案概率用回测经验值 87.5%（16 样本）并加星号注明，任何一条不满足即降级为观察。**伤停评估必须双源确认**：热门侧伤停仅有单一来源且判断为「替补级」时，按修正不足处理（第三轮利物浦 1.33 翻车教训）。
2. **新增 injuryAdj 伤停修正**：λ 叠加人工裁定修正值（披露制 + 否决条件）。亚特兰大 10 人伤 0-3 爆冷是直接教训；**新帅执教 ≤2 场的球队 λ +0.1~+0.15（新帅效应，v4 新增）**。修正幅度须考虑替补质量——阵容深度足够的球队伤停影响可能失效（科莫 6 人伤 4 前锋却 9-1 狂胜）。
3. **新增购买方案层**：每场必须给完整方案（买什么/买多少/何时放弃），不允许只写「关注/观望」结束。战绩口径：**只有主推/小注计入**，观察级不计。
4. **总进球区间降级**（三轮 36–44%）：只给方向 + 8 桶分布。

**判定必须绑定综合预测。** 例如不能写「主胜 2.10 关注」却不写总进球区间——两个市场的判断要互相自洽。

**v5 价差规则（2026-11-09 起，低级别杯赛无支持率时为主规则）：**

| 条件 | 级别 | 说明 |
|---|---|---|
| 竞彩某侧赔率 − 共识均赔 ≥ +0.20，模型同侧，且该侧 EV 过 ρ 闸门 | 小注 | 例：布罗姆利主胜 4.11 vs 共识 3.48（+0.63） |
| 竞彩某侧赔率 − 共识均赔 ≥ +0.35 且 EV ≥ +5% | 主推 | 需同时给出否决条件 |
| 竞彩赔率低于共识 ≥ 0.15 | 该侧回避 | 价格不含补偿，不追热门 |
| 单关关闭（single=0） | 只能串关 | 必须计算串关 EV；3 腿以上标注风险 |

## 数据源

四级 + 扩展，完整口径见 [references/data-collection.md](references/data-collection.md)。

| 层 | 源 | 取什么 | 边界 |
|---|---|---|---|
| A | 竞彩官网 `lottery.gov.cn/jc/jsq/zqspf/` | 在售场次、全部玩法赔率、支持率、官方去水概率 | 唯一法定价，定价基准 |
| B | 捷报 `cp.nowscore.com` + `live.nowscore.com` | **主客分离得失球、盘路（让球胜率/大小球率，主客分开）、18 家初盘与即时欧赔/亚盘水位/大小球、天气场地、裁判分析页（场均红黄牌/犯规，主客与近况分开）** | 独立模型与纪律层的唯一输入来源 |
| B2 | 捷报 16+ 家即时欧赔均值（v5 新增） | **海外共识 1X2 概率**：去水后拟合 L1 共识 λ | 比竞彩少约 8pp 抽水，是价差基准 |
| C | 直播吧 `zhibo8.com` | 伤停、首发、赛程、动机线索 | 定性，需第二来源确认 |
| D | 联网搜索 | xG/xGA、官方公告、裁判、联赛形势 | 每个数字能点回原页 |

扩展源（按缺口启用）：球探 `zq.titan007.com`（盘路与标准盘/亚盘对照）、捷报资料库、500 彩票网、OddsPortal / Oddspedia（跨庄变价方向）、Betfair / Smarkets（真实成交）、FBref / Understat（xG）、Sofascore / FotMob（首发）、Transfermarkt（伤停与身价）、中国天气网。

**B 层是 v2 的命脉。** 没有主客分离得失球，独立模型无法建立，报告退回 v1 的复述状态——此时必须在数据卫生层写明「独立模型缺失，本报告仅为盘口分析」。

## 报告骨架

**两分区式**（当前版本，2026-11-30 起）：**第一分区只给投注建议（简明，1 页逐场表 + 1 页传足），第二分区才是数据分析（回测 → 定价 → 基本面 → 市场纪律 → 逐场预测 → 数据卫生）。** 顺序不能反。结构详见 [references/report-template.md](references/report-template.md) 〇 节。

第一分区：01 逐场建议总表（编号｜对阵｜级别｜选项@赔率｜一句话数字理由）→ 02 传足 26176 类胆材与复式档位
第二分区：03 回测校准 → 04 定价引擎（含竞彩 vs 共识价差）→ 05 基本面情报 → 06 市场与纪律 → 07/08 逐场综合预测卡 → 09 数据卫生与源

全量表必须含「综合预测」与「判断」两列。表后另附逐场清单，每场一行，格式：

```
周一004 亚特兰大 vs 帕尔马｜主胜 66.8%｜2-3 球 44.6%｜2-0 10.9% / 2-1 9.8% / 1-1 9.6%｜观望
```

## 官网「线性回溯」数据管线（2026-12-18 新增，会员数据中心）

会员页 app.html 的 `#lbPanel` 展示本期每支球队近 10 场赛前 12 家核心海外机构欧赔 K 线（红涨绿跌=赔率升/降）：
1. `jcjs_<date>/{no}_js`（捷报 analysisJs）→ 每队近况 `h_data/a_data` + `sclassNames`（联赛名）+ `teamNames`；行字段：date, leagueId, 主队id, 客队id, 比分(8,9), 半场, 1X2(11-13), 亚盘文字(15), **历史 fid=row[20]**；`h2h_home/h2h_away` 从 `{no}_analysis.html` 解析。
2. 过滤异常悬殊（写进图例与数据卫生）：杯赛（联赛名含「杯」）且 |让球|≥1.5 或热门赔率≤1.30 → 剔；任意赛事 |让球|≥2 或热门赔率≤1.15 → 剔；**保留**顶级联赛 vs 次级联赛、让球≤1 的杯赛。排序取最近 10 场。
3. 对每场历史 fid 抓 `1x2d.titan007.com/{fid}.js`（有缓存可跳过），按 12 家白名单（Bet365/William Hill/Ladbrokes/Bwin/Pinnacle/Crown/Macauslot/HK Jockey Club/Interwetten/10BET/Sbobet/IBCBET）算每场：op=初盘均值、cl=即时均值、ohlc[m]=[open, max live, min live, close]；books=逐家 [name,oH,oD,oA,lH,lD,lA]。
4. 产物 `tmp/lineback_<date>.json` 嵌入 `server/private/data.js` 的 `lineback` 字段（`orders[{no,home,away,hid,aid}]` + `teams{teamId:{name,no,side,matches[]}}`）；前端 `public/assets/lineback.js`（纯 SVG 自绘，CSP 无外部库），`app.html` 的 renderData 调 `window.Lineback.init(D.lineback)`。
5. 部署：data.js 约 0.6MB 无法单次云助手 SendFile（≤24.5KB），需分块 base64 上传后服务端按字节拼接（见部署约定）。

## 串关的结构性事实

每腿 `p × odds` 恒等于 `1/(1+margin)`。margin 13.9% 时单腿 0.878，两串 0.771，三串 0.677。串关 EV 必然为负，倍率越高越负。报告必须列至少三组实测串关并给 EV，结论固定为「单关优先」。

## 全免费官网与数据中心（v10.0，2026-12-26 起）

**付费功能全部关闭：不收款、不下单、无会员订阅、无下载额度。整站现已迁回 GitHub Pages 静态托管**（`docs/index.html` 首页、`docs/app.html` 数据中心、`docs/assets/data.js` 当期快照、`docs/files/` PDF 报告），不再依赖阿里云服务器。

- 发布当期数据：把 `server/private/data.js`（`window.JC_DATA={...}`，含 `lineback` 字段）复制到 `docs/assets/data.js`；把当期报告 PDF 复制到 `docs/files/jc-football-report-<date>.pdf` 并更新 `docs/app.html` 下载链接；`docs/app.html` 直接读取 `assets/data.js` 渲染比赛表、比赛详情、传足方案与线性回溯 K 线。
- **更新中状态（必须遵守）**：每次上传/更新比赛资料前，先运行 `node scripts/site-status.js on "自定义提示"`（写入 `docs/assets/status.js` 的 `window.JC_STATUS.updating=true`）并推送，此时数据中心整页只显示「正在更新」、不加载也不展示任何具体内容；替换完 `docs/assets/data.js`、PDF 等文件后运行 `node scripts/site-status.js off` 并推送恢复正常。`app.html` 在更新中不加载 `data.js`，加载失败也会进入更新中状态。
- 404 页面：`docs/404.html`（GitHub Pages 自动使用；用 `<base href="/jc-football-report/">` 适配子路径）；`scripts/site-status.js` 为零依赖开关脚本。
- 静态资源（随 `docs/assets/`）：`app.js`（工具函数/格式化）、`match-detail.js`（详情弹层与图表）、`lineback.js`（纯 SVG K 线）。页面所有资源用相对路径，适配 GitHub Pages 子路径 `/jc-football-report/`。
- `server/` 仅保留为可选自托管服务（Node 零依赖；`FREE_MODE` 默认开启，`FREE_MODE=0` 才恢复旧付费墙；`/api/data`、`/api/pdf/ticket` 免登录限流开放，`/api/order`、`/api/alipay/notify`、`/pay*` 返回 410 或跳到 `/app.html`；`/admin` 仅管理员登录）。
- 本地 Skill 始终免费开源，只负责用自有数据生成预测 PDF，不提供实时数据与 K 线。

## 交付前自检

- [ ] 回测层已完成，且每个命中率都配了「盘口隐含」对照
- [ ] 场次数 = 综合预测行数 = 判断行数
- [ ] 每场都有 比分分布 / 总进球 / 胜平负 三段，无「待定」
- [ ] **没有任何一处出现单一比分预测**
- [ ] λ 注明了市场值与独立值与融合权重 k
- [ ] 表格数字与 `predictMatch` 输出逐字一致
- [ ] 串关全部标注 EV，结论为单关优先
- [ ] 第一分区在第二分区之前，且第一分区不含 λ / ρ / σ / Shin 等术语
- [ ] 数据在开写前已全部落盘（含伤停双源链接、传足 14 场概率、上一轮双源比分），缺口已在数据卫生层列明
- [ ] PDF 用 Edge headless 渲染，并用 PyMuPDF 校验过 `maxY ≤ 842`、`maxX ≤ 595` 与页数
- [ ] 样式沿用上一版报告 `<style>` 段，未重写整份 CSS
- [ ] 数据卫生八条逐项有状态，缺项写明原因
- [ ] 尾页含源清单、访问时间（分钟级）、缺失字段、风险披露
- [ ] PDF 已落到工作区，链接可用