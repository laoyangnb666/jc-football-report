/* Skill 文档页词典 */
I18N.extend({
  dict: {
    'Skill 文档 · jc-football-report': 'Skill Docs · jc-football-report',
    'jc-football-report Skill 完整文档：铁律、七步流程、逐场判定规则、购买方案层、数据源口径、报告骨架与交付前自检。':
      'Full jc-football-report skill documentation: hard rules, seven-step workflow, per-match verdict rules, betting-plan layer, source conventions, report skeleton and pre-delivery checklist.',
    'Skill documentation': 'Skill documentation',

    /* 目录 / 标题 */
    '一、铁律': '1 · Hard rules',
    '二、七步流程': '2 · Seven-step workflow',
    '三、逐场判定规则': '3 · Per-match verdict rules',
    '四、购买方案层': '4 · Betting-plan layer',
    '五、数据源': '5 · Data sources',
    '六、报告骨架': '6 · Report skeleton',
    '七、串关的结构性事实': '7 · Parlay arithmetic',
    '八、核心 API': '8 · Core API',
    '九、交付前自检': '9 · Pre-delivery checklist',
    '参考文件': 'References',
    '目录': 'Contents',

    /* 正文短句 */
    '按顺序执行，不要跳步。': 'Run in order. Do not skip steps.',
    '先算四个量：': 'Compute four quantities first:',
    '产出一份可复算的报告：把赔率还原成概率，用': 'Produce a reproducible report: turn the odds back into probabilities, build your own probabilities from',
    '做出自己的概率，再把两者与公众资金流三方对照，并对每一场写出综合预测与购买方案。':
      'make your own probabilities, then triangulate both against public money flows, and write a combined forecast plus betting plan for every match.',
    '盘口之外的独立信息': 'information independent of the line',

    /* 表头 */
    '#': '#',
    '条件': 'Condition',
    '级别': 'Level',
    '理由模板': 'Reason template',
    '含义': 'Meaning',
    '仓位': 'Stake',
    '层': 'Layer',
    '源': 'Source',
    '取什么': 'What we take',
    '边界': 'Boundary',
    '篇': 'Part',
    '章节': 'Section',
    '内容': 'Contents',
    '串关': 'Parlay',
    '返还率': 'Return',
    '说明': 'Notes',
    '函数': 'Function',
    '作用': 'Purpose',
    '文件': 'File',
    '步骤': 'Step',
    '要点': 'Key points',

    /* 判定级别 */
    '主推': 'Strong pick',
    '小注': 'Small stake',
    '观察': 'Watch',
    '回避': 'Avoid',
    '关注': 'Watch',
    '观望': 'Hold',
    '中性': 'Neutral',

    /* 判定表 */
    'SPF 未开售，仅让球盘，模型最高侧 EV > 2%': 'No 1X2; handicap only, model’s best side EV &gt; 2%',
    '支持率第一方向 ≠ 去水第一方向': 'Public money top side ≠ de-vig top side',
    'Δ ≥ +15pp 且模型不支持该侧': 'Δ ≥ +15pp and the model does not support that side',
    'max|md| ≤ 3pp': 'max|md| ≤ 3pp',
    '其余': 'Everything else',
    '模型 61.2% vs 隐含 47.0%，EV +12.8%': 'Model 61.2% vs implied 47.0%, EV +12.8%',
    '人气 +20pp，模型仅 15.3% 低于去水 22.0%，价格不含补偿':
      'Public +20pp, model only 15.3% vs de-vig 22.0% — price carries no compensation',
    '模型与去水偏差 1.5pp，定价有效': 'Model vs de-vig gap 1.5pp; pricing is efficient',
    '模型偏差 3.1pp，人气 Δ 5pp，无结构性错价': 'Model gap 3.1pp, public Δ 5pp; no structural mispricing',

    /* 购买方案表 */
    '有跨轮回测支撑的结构性信号，模型与市场同向':
      'Structural signal backed by cross-round backtests, model and market aligned',
    '计划资金 1–2%': '1–2% of planned bankroll',
    '单一市场有正 EV（让球盘 EV>2%、大小球模型与盘路同向）':
      'A single market with positive EV (handicap EV &gt;2%, totals model aligned with cover trend)',
    '0.5–1%': '0.5–1%',
    '无边际或信号冲突；必须写明「等什么」（首发 / 临场价格）':
      'No edge or conflicting signals; must state what you are waiting for (lineups / live price)',
    '0': '0',
    '人气过热（Δ ≥ +15pp）且模型不支持': 'Overcrowded (Δ ≥ +15pp) and unsupported by the model',
    '0，并注明为什么': '0, with a stated reason',

    /* 数据源表 */
    '在售场次、全部玩法赔率、支持率、官方去水概率':
      'On-sale matches, all pool odds, public support rate, official de-vig probabilities',
    '唯一法定价，定价基准': 'The only legal price; pricing benchmark',
    '官方伤停停赛一览（含位置与首发场次）、历史交锋近 5 次':
      'Official injury/suspension list (position and starts) and last 5 head-to-heads',
    '官方数据，伤停首选': 'Official data; first choice for injuries',
    '主客分离得失球、联赛盘路、18 家初盘与即时欧赔/亚盘水位/大小球、天气场地':
      'Home/away split goals, league cover trends, 18 bookmakers’ open and live prices, weather and venue',
    '独立模型的唯一输入来源': 'The only input source for the independent model',
    '伤停、首发、赛程冲突、动机线索': 'Injuries, lineups, fixture congestion, motivation',
    '定性，需第二来源确认': 'Qualitative; needs a second source',
    'xG/xGA、官方公告、裁判、联赛形势、换帅与预计首发':
      'xG/xGA, official statements, referees, league context, managerial changes, projected lineups',
    '每个数字必须能点回原页': 'Every number must link back to its page',

    /* 报告骨架表 */
    '上一轮逐市场命中率 + 盘口隐含对照 + 待验证清单状态':
      'Last round’s hit rate per market + implied comparison + open-question status',
    'margin、去水、λ 三来源、比分矩阵、总进球逐桶 EV':
      'Margin, de-vig, three λ sources, scoreline matrix, per-bucket goals EV',
    '官方伤停表、历史交锋、盘路（主客分开）、天气场地':
      'Official injuries, head-to-heads, cover trends (home/away split), weather and venue',
    '初盘→即时、竞彩 vs 国际偏离、人气税热冷两端':
      'Open → live lines, China vs international divergence, public-money extremes',
    '八条检查项、源清单（含访问时间）、缺失字段、伤停修正披露':
      'Eight checks, source list (with visit time), missing fields, injury-adjustment disclosure',
    '每场：①胜平负 ②总进球（方向 + 8 桶）③比分 top-5 分布':
      'Each match: ① 1X2 ② goals (direction + 8 buckets) ③ scoreline top-5 distribution',
    '级别 + 玩法 + 选项 + 赔率 + 概率/隐含 + EV + 仓位 + 否决条件':
      'Level + market + selection + odds + probability/implied + EV + stake + kill criteria',
    '赔率/去水/支持率/λ/综合预测/级别/方案':
      'Odds / de-vig / public / λ / forecast / level / plan',
    '串关测算（全部标 EV，结论固定单关优先）、资金管理、复核时点':
      'Parlay maths (EV on all, conclusion always singles-first), bankroll, review timing',
    '免责、样本量、开赛前 60 分钟重跑提示':
      'Disclaimer, sample size, reminder to re-run 60 minutes before kick-off',

    /* 串关表 */
    '基准': 'Baseline',
    '单关': 'Single',
    '两串': '2-leg',
    '三串': '3-leg',
    '五串': '5-leg',

    /* 小标题 */
    '超短赔主推规则': 'Short-odds strong-pick rule',
    '焦点场加详': 'Extra detail for focus matches',
    '解析陷阱': 'Parsing traps',

    /* API 表 */
    '去水，返回 {p, m, overround}': 'De-vig; returns {p, m, overround}',
    '12×12 泊松 + Dixon-Coles 比分网格': '12×12 Poisson + Dixon-Coles scoreline grid',
    '汇总胜平负/大小球/双方进球；最高概率比分': 'Summarise 1X2 / over-under / BTTS; top scorelines',
    '总进球 8 桶与 4 区间': 'Goals in 8 buckets and 4 intervals',
    '让球盘三项概率（hc 为主队视角让球数）': 'Handicap three-way probabilities (hc from the home side)',
    '半全场 9 项分布': 'Half-time/full-time 9-way distribution',
    '市场映像：由盘口反解 λ 与 w': 'Market mapping: back-solve λ and w from the line',
    '独立强度模型：比率法 + 样本量收缩（K=8）+ 近 6 场状态（权重 0.15）':
      'Independent strength model: ratio method + sample shrinkage (K=8) + last-6 form (weight 0.15)',
    '融合，默认 k = 0.35': 'Blend, default k = 0.35',
    '一次产出全部：λ 三来源、比分分布、总进球桶与区间、胜平负、让球、双方进球、半全场、判定、购买方案':
      'Produces everything: three λ sources, scoreline distribution, goals buckets and intervals, 1X2, handicap, BTTS, HT/FT, verdict, betting plan',
    '购买方案层：级别 + 玩法 + 仓位 + 否决条件': 'Betting-plan layer: level + market + stake + kill criteria',
    '回测校准：逐市场命中率与盘口隐含对比': 'Backtest calibration: per-market hit rate vs implied',
    '期望值 / 串关联乘': 'Expected value / parlay multiplication',

    /* 参考文件 */
    'Skill 主入口：铁律、流程、判定规则': 'Skill entry point: hard rules, workflow, verdict rules',
    '模型数学定义 + 33 场回测校准结果（改阈值看这里）': 'Model maths + 33-match calibration (change thresholds here)',
    '八节完整分析检查表，每条标注数据源与用途': 'Eight-section analysis checklist with source and purpose per item',
    '核心四层 + 13 个扩展数据源、采集口径、交叉校验': 'Four core layers + 13 extended sources, collection conventions, cross-validation',
    '两篇式结构、购买方案层规范、排版 token': 'Two-part structure, betting-plan spec, layout tokens',
    '零依赖内核，可直接 node 运行自检': 'Zero-dependency core; run with node for a self-test',
    '独立强度模型（比率法 + 收缩）': 'Independent strength model (ratio + shrinkage)',
    '一': 'I',
    '二': 'II',

    /* 流程表步骤名 */
    '回测上一轮': 'Backtest last round',
    '采集': 'Collect',
    '建模': 'Model',
    '判定与方案': 'Verdict & plan',
    '补齐逻辑': 'Fill the logic',
    '组装': 'Assemble',
    '渲染与交付': 'Render & deliver',

    /* 判定表长句（片段已被部分替换，这里整句兜底） */
    '资金在平局（Δ+5pp）与定价相反，回测中此类场次定价方 3/3 命中，采信定价':
      'Money sits on the draw (Δ+5pp) against the price; such matches went 3/3 to the pricing side, so trust the price',
    'Δ ≤ −8pp 且 模型同向 且 max|md| ≥ 2pp': 'Δ ≤ −8pp and model aligned and max|md| ≥ 2pp',
    '缺口 −8pp 且模型同向（33.2% vs 28.3%），EV +5.1%':
      'Gap −8pp and model aligned (33.2% vs 28.3%), EV +5.1%',
    '缺口 −8pp 且模型同向': 'Gap −8pp and model aligned',

    /* 数据源表名称列 */
    '竞彩官网 lottery.gov.cn/jc/jsq/zqspf/': 'Official site lottery.gov.cn/jc/jsq/zqspf/',
    '竞彩官网 sporttery.cn/jc/zqdz/': 'Official site sporttery.cn/jc/zqdz/',
    '捷报 cp.nowscore.com + live.nowscore.com': 'Nowscore cp.nowscore.com + live.nowscore.com',
    '直播吧 zhibo8.com': 'Zhibo8 zhibo8.com',
    '联网搜索': 'Web search',

    /* 报告骨架章节 */
    '1 回测校准': '1 Backtest calibration',
    '2 定价引擎': '2 Pricing engine',
    '3 基本面': '3 Fundamentals',
    '4 市场情报': '4 Market intelligence',
    '5 数据卫生': '5 Data hygiene',
    '6 逐场综合预测': '6 Per-match forecast',
    '7 逐场购买方案': '7 Per-match betting plan',
    '8 全量总表': '8 Full summary table',
    '9 执行层': '9 Execution layer',
    '10 风险披露': '10 Risk disclosure',

    /* 代码旁注 */
    '去水，返回': 'De-vig; returns',
    '且': 'and',
    '模型同向': 'model aligned',
    '竞彩官网': 'Official site',
    '捷报': 'Nowscore',
    '直播吧': 'Zhibo8',
  },

  html: {
    'sk.lead': 'This document is the <b>generation spec</b> for reports, not a user manual. It fixes the order of steps, verdict thresholds, mandatory disclosure fields and the pre-delivery checklist. Every round of reports must be checked against it line by line.',
    'sk.title': 'Skill documentation: <span class="serif" style="color:var(--green)">method and discipline.</span>',
    'sk.intro': 'Produce a reproducible report: turn the odds back into probabilities, build your own probabilities from <b>information independent of the line</b>, triangulate both against public money flows, and write a combined forecast plus betting plan for every match.',

    'sk.r1': '<b>Every match needs a combined forecast.</b> With N matches on sale, write N rows, always in the order scoreline (top-5 distribution) → goals (interval + over/under) → 1X2. Never focus only on the headline games.',
    'sk.r2': '<b>Every match needs a betting plan.</b> Land on a concrete market and selection (home/draw/away/handicap side/a goals bucket/avoid), with stake and kill criteria. The reason must contain at least one number.',
    'sk.r3': '<b>Never a single scoreline.</b> Two-round backtest: top1 hit 0/23, top3 42.9%, top5 71.4%. Give only a ranked distribution with probabilities and cumulative coverage.',
    'sk.r4': '<b>The model needs inputs beyond the line.</b> Back-solving λ from the odds and pushing probabilities back out is just repeating the market (deviation always &lt;3pp). You must ingest Nowscore’s home/away split goals.',
    'sk.r5': 'The report does pricing and intelligence analysis only; it promises no returns. Probabilities are estimates from model and market.',
    'sk.r6': 'Every number must come from script output. No hand-written estimates.',
    'sk.r7': 'Every number entering the model must be traceable to a source; anything untraceable goes into the text marked “to verify”.',
    'sk.r8': '<b>Backtest before conclusions.</b> Each round must run <code>backtest()</code> on the previous round’s finished matches, write “actual hit rate vs implied probability” into the report, and only then adjust thresholds.',
    'sk.r9': 'This skill captures method and layout only. It stores no specific odds, matches or conclusions from any round.',

    'sk.flowP': 'Run in order. Do not skip steps.',
    'sk.f1': 'Take the finished scorelines, run <code>backtest(preds, results)</code> for per-market hit rates, and check the open-question list. <b>Do this before collecting new data.</b>',
    'sk.f2': 'Official on-sale matches (all pools + public support + official probabilities), Nowscore per match (home/away split goals, cover trends, 18 bookmakers’ open and live lines, weather), plus Zhibo8 and search to fill injuries and motivation.',
    'sk.f3': '<code>predictMatch(row)</code> produces λ (market + own + injury adjustment), scoreline distribution, goals buckets and intervals, 1X2, handicap, BTTS and half-time/full-time.',
    'sk.f4': '<code>verdict</code> gives the short verdict, <code>rec</code> gives the full betting plan. Do not hand-edit thresholds.',
    'sk.f5': 'Walk the eight-section analysis checklist and mark each item as in-model / in-text / downgraded for missing data.',
    'sk.f6': 'Write the HTML in the two-part structure: part one states facts, part two gives conclusions only.',
    'sk.f7': 'A4, printBackground, margin 0; drop the PDF into the workspace and deliver a link plus three core conclusions.',

    'sk.vCode': 'dev[i]  de-vig probability\nΔ[i]    = public support − de-vig  (pp)\nmd[i]   = model probability − de-vig  (pp)\nev[i]   = p × odds − 1',
    'sk.vCallout': '<b>Why “cold-side value small stake” was removed:</b> in the first backtest, cold-side selections (Δ ≤ −8pp) converted 30.0% against 26.3% implied — only 3.7pp above. The hot side converted 59.1% vs 49.2% implied. With ~8pp standard error on 30 samples, both sit inside the noise. <b>Δ is not a pricing signal; it is a risk flag only.</b>',

    'sk.recP': 'Every match must ship a complete plan — never stop at “watch/hold”.',
    'sk.recH4a': 'Short-odds strong-pick rule',
    'sk.recPa': 'De-vig top-side probability ≥ 66% <b>and</b> model aligned <b>and</b> injury adjustment on that side ≥ −0.15 <b>and</b> no conflict in money flow → strong single. If any condition fails, downgrade to watch and say why.',
    'sk.recPb': 'The plan probability uses the <b>cross-round empirical 91.7% (11/12, 12 samples, SE ≈ 8pp)</b>, not model output; it must be starred in the report.',
    'sk.recH4b': 'Extra detail for focus matches',
    'sk.recPc': 'Any of: public Δ ≥ 15pp, injury adjustment ≥ 0.2, price move ≥ 0.15 marks a focus match. The plan must then include a primary and alternative market, a scoreline entertainment stake (≤0.5% per bet, top-2 scorelines) and the live kill criteria.',
    'sk.recCode': 'Wed 004 Fenerbahçe vs Liverpool | Strong pick | Focus\n  Primary: 1X2 (single) Away @1.33 | de-vig 66.0% / implied 75.2% | stake 1–2%\n  Reason: short-odds zone cross-round 11/12 = 91.7%; model aligned; Fenerbahçe new manager + 5 injuries\n  Kill: if the lineup rests Salah/Van Dijk entirely → drop it\n  Scoreline entertainment: 1-2 (9.7%), 1-1 (9.3%) at 0.5% each',

    'sk.srcP': 'Extended sources (enable as gaps appear): Titan007 <code>zq.titan007.com</code> (cover trends vs standard lines), Nowscore archives, 500.com, OddsPortal / Oddspedia (cross-book moves), Betfair / Smarkets (real fills), FBref / Understat (xG), Sofascore / FotMob (lineups), Transfermarkt (injuries and values), China Weather.',
    'sk.srcCallout': '<b>Layer B is the lifeline.</b> Without home/away split goals the independent model cannot be built and the report falls back to “repeating the line” — in that case the data-hygiene section must state “independent model missing; this report is line analysis only”.',
    'sk.srcH4': 'Parsing traps',
    'sk.srcLi1': 'The Nowscore odds table uses <b>uppercase</b> <code>&lt;TR&gt;</code> <code>&lt;TD&gt;</code>; the regex must be case-insensitive (<code>re.I</code>).',
    'sk.srcLi2': 'Some bookmakers (e.g. Ladbrokes) do not offer Asian lines and return only 12 data columns. <b>Never delete empty cells to align columns</b> — that shifts everything and yields absurd values such as “home win 1.06”.',
    'sk.srcLi3': 'Validate after parsing: all three European odds ≥ 1.01 and the inverse sum within 1.00–1.30; drop rows that fail.',

    'sk.skelP': '<b>Two-part structure</b>: part one states facts only, part two gives conclusions only. Read part two to act, read part one to verify.',

    'sk.comboP': 'Each leg’s <code>p × odds</code> always equals <code>1/(1+margin)</code>. With a 13.9% margin:',
    'sk.comboQuote': 'Parlay EV is necessarily negative, and more legs make it worse. That is not a leg-selection problem but a structural one. The report must list at least three measured parlays with EV, and the conclusion is always “singles first”.',

    'sk.checkLi4': '<b>No single scoreline prediction anywhere</b>',
    'sk.checkLi1': 'Backtest layer done, with an implied-probability comparison next to every hit rate',
    'sk.checkLi2': 'Match count = forecast rows = plan rows',
    'sk.checkLi3': 'Every match has scoreline / goals / 1X2 sections, with no “TBD”',
    'sk.checkLi5': 'λ states market value, own value, injury adjustment and blend weight k',
    'sk.checkLi6': 'Table numbers match <code>predictMatch</code> output exactly',
    'sk.checkLi7': 'All parlays carry EV, conclusion is singles-first',
    'sk.checkLi8': 'Data-hygiene items all have a status; missing ones state why',
    'sk.checkLi9': 'Final page lists sources, visit time (minute-level), missing fields and risk disclosure',
    'sk.checkLi10': 'PDF is in the workspace and the link works',

    'sk.end': 'Want to try it? <a href="simulator.html" style="color:var(--green);font-weight:500">Open the simulator</a> and work out the edge yourself with live odds and model probabilities.',

    'sk.ratioCode': 'hg  = home goals per home game      hga = home conceded per home game\nag  = away goals per away game      aga = away conceded per away game\n\nlgHome = (hg + aga) / 2        // league baseline, two estimates cross-checked\nlgAway = (ag + hga) / 2\n\nshrink(x, p) = 1 + (x − 1) · p / (p + K)      // K = 8\nattH = shrink(hg / lgHome, home home-games)\ndefH = shrink(hga / lgAway, home home-games)\nattA = shrink(ag / lgAway, away away-games)\ndefA = shrink(aga / lgHome, away away-games)\n\nλ_home = lgHome · attH · defA\nλ_away = lgAway · attA · defH',
    'sk.ratioP': 'Why home/away must be split: home and away are effectively two different teams. Fitting on aggregate data flattens sides that are strong at home and weak away.',

    'sk.disclaimer': 'This project is an open-source implementation of statistical pricing methodology, for research and study only. All probabilities are model and market estimates. <b>Nothing here is betting advice, and no returns are promised.</b> Backtest samples are limited, with standard errors of 8–10pp; any deviation below 15pp is not statistically significant. Gambling carries extreme risk — you may lose your entire stake. Follow the laws of your jurisdiction; under-18s may not participate.',

    'sk.strongShort': '≥66% de-vig top side, model aligned, injury adj ≥ −0.15, no money-flow conflict',
    'sk.reasonDiv': 'Money sits on the draw (Δ+5pp) against the price; in backtests such matches went 3/3 to the pricing side, so trust the price',
    'sk.reasonCold': 'Gap −8pp and model aligned (33.2% vs 28.3%), EV +5.1%'
  },

  rules: [
    [/\u4e00\u3001\u94c1\u5f8b/, '1 · Hard rules'],
    [/\u4e8c\u3001\u4e03\u6b65\u6d41\u7a0b/, '2 · Seven-step workflow'],
    [/\u4e09\u3001\u9010\u573a\u5224\u5b9a\u89c4\u5219/, '3 · Per-match verdict rules'],
    [/\u56db\u3001\u8d2d\u4e70\u65b9\u6848\u5c42/, '4 · Betting-plan layer'],
    [/\u4e94\u3001\u6570\u636e\u6e90/, '5 · Data sources'],
    [/\u516d\u3001\u62a5\u544a\u9aa8\u67b6/, '6 · Report skeleton'],
    [/\u4e03\u3001\u4e32\u5173\u7684\u7ed3\u6784\u6027\u4e8b\u5b9e/, '7 · Parlay arithmetic'],
    [/\u516b\u3001\u6838\u5fc3 API/, '8 · Core API'],
    [/\u4e5d\u3001\u4ea4\u4ed8\u524d\u81ea\u68c0/, '9 · Pre-delivery checklist']
  ]
});

/* ===== V14 Skill 文档英文覆盖（2027-01-02） ===== */
I18N.extend({
  dict: {
    '一、V14 三步流程': '1 · V14 three-step workflow',
    '二、六路与动态融合': '2 · Six routes & dynamic fusion',
    '三、V14 铁律': '3 · V14 hard rules',
    '四、数据口径与清理': '4 · Data rules & semantic cleanup',
    '五、假球评分与参与度': '5 · Fix score & participation',
    '六、简洁报告与验收': '6 · Concise report & validation',
    '七、核心 API': '7 · Core API',
    '八、交付前自检': '8 · Pre-delivery checklist',
    '九、常见坑与 FAQ': '9 · Pitfalls & FAQ',
    '参考文件': 'References',
    '目录': 'Contents'
  },
  html: {
    'sk.title': 'Skill docs: <span class="serif" style="color:var(--green)">V14 six routes &amp; discipline.</span>',
    'sk.lead': 'V14 defaults to a concise 5-page final-prediction PDF: only the final forecast and buying advice, with a Buy / No-buy / Closed box for every match. The workflow is fixed in three steps — numeric data first, non-numeric second; three independent forecasts per scenario; confidence ensemble within each layer and dynamic weighting between layers — then participation 1–100 and a match-fixing suspicion score 1–100.',
    'sk.v14note': '<b>Free &amp; open source · Kernel V14:</b> the Skill package (SKILL.md / references / scripts/analyze.js) is free and open source. The v14.6 six-route dynamic fusion is new on 2027-01-02; its prior coefficients await a 30–50 match post-result backtest and are not claimed to beat the old version. The old v9.2 two-part long report and fixed 62/38 fusion remain only as a compatibility branch when <code>sixRoutes</code> is absent.',
    'sk.disclaimer': 'This project is an open-source implementation of statistical pricing methodology, for research and study only. All probabilities are model and market estimates. <b>Nothing here is betting advice, and no returns are promised.</b> V14 six-route dynamic fusion is new on 2027-01-02, has no post-result backtest yet, and is not claimed to beat the old version; see the disclosed sample sizes and standard errors. Gambling carries extreme risk — you may lose your entire stake. Follow the laws of your jurisdiction; under-18s may not participate.',
    'sk.main': `
<p>V14 turns “collect information first, forecast independently, then deliver only conclusions” into three fixed steps. This page is the full operating manual: not only conclusions, but where every field comes from, how formulas work, how the six routes stay isolated, how the report is validated, and which pitfalls were already hit. Every formula maps to a real implementation in <code>scripts/analyze.js</code> (<code>VERSION='v14'</code>; six routes are the v14.6 revision). Data that cannot be found goes into <code>gaps</code> and down-weights reliability — never filled with estimates.</p>

      <h2 id="workflow" class="anchor">1 · V14 three-step workflow (detailed)</h2>
      <figure class="wf-fig">
        <img class="wf-zh" src="assets/v14-workflow-zh.svg" alt="V14 workflow diagram" width="1200" height="940">
        <img class="wf-en" src="assets/v14-workflow-en.svg" alt="V14 workflow diagram" width="1200" height="940">
      </figure>
      <h3>Step 01 · Collection: numeric first, non-numeric second, all stored before prediction</h3>
      <p><b>Hard order:</b> collect the full numeric layer first (odds / Asian handicap / totals / home-away stats / referee cards / rest days / numeric injury inputs / official JC), store and validate it; then collect the non-numeric layer — <b>open Zhibo8 and Dongqiudi in Chrome and scrape each match page</b>, using WebSearch/WebFetch only when pages truly do not exist. Multiple agents can run in parallel, but every field must trace to a URL and capture time. Prediction starts only when all matches are complete — never collect while predicting, never fill with estimates.</p>
      <table>
        <thead><tr><th>Numeric item</th><th>Primary source / current endpoint</th><th>What to take / pitfalls</th></tr></thead>
        <tbody>
          <tr><td>Official JC</td><td><code>webapi.sporttery.cn/gateway/jc/football/getMatchCalculatorV1.qry?poolCode=hhad,had,crs,ttg,hafu&amp;channel=c</code> (with Referer); Chrome opens <code>lottery.gov.cn/jc/jsq/zqspf/</code> to verify</td><td>No / league / home-away / time / handicap <code>hc</code> / 1X2 <code>spf</code> / handicap <code>rq</code> / totals <code>zjq</code> / single flag <code>bettingSingle</code>. Unsold pools stay <code>null</code>, never 0; if kickoff has passed or the official site hides the match → force “Closed / No buy”.</td></tr>
          <tr><td>Bookmaker odds (as many as possible)</td><td>Titan007 <code>1x2d.titan007.com/{fid}.js</code></td><td><code>var game=Array("...")</code>, split by <code>|</code>: book name f[2], opening f[3..5], live f[10..12]; check min&gt;1.01 and inverse sum 1.00–1.35. Current whitelist is 35 books; raw files contain hundreds of company records — V14 direction is to clean as many as possible (2027-01-02 only used 35, a known gap).</td></tr>
          <tr><td>Crown Asian handicap / O-U</td><td>Nowscore <code>live.nowscore.com/analysis/odds/{fid}.htm</code>, <code>Crown full-index</code> table “Full time” row</td><td>1X2 three prices + home water/handicap/away water + over water/line/under water. The old <code>odds/match/{fid}.htm</code> is a JS skeleton and the old parser fails. Chrome sample for Sat 002: 2.68/3.05/2.92, level ball 0.87/1.01, totals 2 balls 0.82/1.06 — matched stored data.</td></tr>
          <tr><td>Home/away stats</td><td>Nowscore <code>live.nowscore.com/analysisJs/data{fid}.js</code></td><td><code>h_data/a_data/teamNames</code>: filter the team’s own home/away side by team ID, 180-day half-life weighting, rest days. This is the backbone of the independent strength layer; if missing, downgrade to pure market analysis and disclose in data hygiene.</td></tr>
          <tr><td>Referee discipline</td><td>Nowscore <code>live.nowscore.com/info/referee/{fid}.htm</code></td><td>Referee average cards, home/away perspective, team last-year own-side discipline. Pages without data are only ~7.4KB and say “no referee analysis data” → discipline layer off, qual 0/unpublished, never guessed; if data exists but qual name is empty, back-fill.</td></tr>
          <tr><td>fid mapping</td><td>Chrome opens <code>live.nowscore.com/schedule.aspx?f=sc1/sc2</code> and reads <code>td[id^="mt_"]</code>; or <code>livestatic.titan007.com/vbsxml/bfdata_ut.js</code></td><td>Split by <code>^</code>: p[0]=fid, p[2]=league, p[5]=home, p[8]=away, p[11]=time, p[57]=JC match no. After storing, validate team names against official JC names.</td></tr>
        </tbody>
      </table>
      <table>
        <thead><tr><th>Non-numeric item</th><th>Correct collection method</th><th>Field / discipline</th></tr></thead>
        <tbody>
          <tr><td>Social / press excitement</td><td>Chrome opens Zhibo8, Dongqiudi, club media and pressers; search only when original is unavailable and mark “inferred”</td><td><code>social.home/away</code> (-1..1) + note; 2027-01-02 many matches had only press quotes or indirect inference, all disclosed in gaps</td></tr>
          <tr><td>Referee background / region / family</td><td>League official appointments + Nowscore referee page + public referee profiles</td><td><code>referee{name,region,familyNote,bias,strictness}</code>; no quantitative data → 0; family ties rarely public — never invent</td></tr>
          <tr><td>Style / match-up</td><td>Previews, coach pressers, formation / wings / pressing / pitch size</td><td><code>style.homeEdge</code> (-1..1) + note; never substitute head-to-head for style match-up</td></tr>
          <tr><td>Context &amp; importance</td><td>Table gaps, schedule, derby/relegation six-pointers, coach statements</td><td><code>background{mustWin,importance,titleRace,relegation,note}</code>; never put relegation/title ambition into <code>leagueTarget</code></td></tr>
          <tr><td>Fitness &amp; injuries</td><td>Injury announcements, pressers, minutes/rest days, injury site and position</td><td><code>rest.home/away{fatigue,injuryLoad,recurrence,positionImpact,reserve,note}</code>; missing full list → mark “lower-bound estimate”; unconfirmed lineup is not a confirmed absence</td></tr>
          <tr><td>Competition priority / rotation</td><td>Cup/Europe/league priority, coach rotation quotes, upcoming schedule</td><td><code>competition{priority,rotationRisk,note}</code></td></tr>
          <tr><td>Negative news</td><td>Locker room, unpaid wages, fan protests, transfer sagas, sanctions, coach bans</td><td><code>negativeNews.home/away</code> (0..1); <b>off-field negatives only</b> — no slumps, injuries or poor form</td></tr>
          <tr><td>League targeting</td><td>Only explicit texts of sanctions, point deductions, bans, investigations, being targeted</td><td><code>leagueTarget.home/away</code>; default 0; 2027-01-02 was mis-filled as league ambition in 34/34 and reset to 0</td></tr>
          <tr><td>Fixing signals</td><td>Genuine outside-news/fixing rumours, abnormal money moving with news</td><td><code>fixSignals.newsAnomaly</code>; normal line moves, fundamentals divergence, injuries matching moves = 0; no public volume → volumeAnomaly=0 and disclose</td></tr>
          <tr><td>Evidence &amp; gaps</td><td>Save URL + original snippet + capture time; label browser vs search summary separately</td><td><code>evidence[{fact,url}]</code>, <code>gaps[]</code>; 2027-01-02 actual: 170 evidence links — only 3 Zhibo8, 47 Dongqiudi, 105 gaps — all disclosed and w_info down-weighted</td></tr>
        </tbody>
      </table>

      <h3>Step 02 · Six independent forecasts + dynamic fusion</h3>
      <p>Definition: <b>3 predictors × 2 scenarios = 6 forecasts that never peek at each other</b>. DeepSeek has only one model, V4.1 flash 1214; qianfan CLI and arkcli run the same model, and arkcli is a consistency check only — not double-weighted. Numeric routes never see <code>qual</code>; info routes never see odds or model outputs; every route must output direction, normalized probabilities, confidence and basis.</p>

      <h3>Step 03 · Concise final-prediction report (5 pages)</h3>
      <p>Deliver only the final forecast and buying advice: participation 1–100, <b>&gt;30 requires a written buying strategy</b>; every match has a Buy (parlay leg only) / No buy / Closed box; fix-suspicion score 1–100; cover lists buyable parlay legs, last page discloses method, data hygiene, parlay maths and disclaimer. See section 6 for the detailed layout and validation.</p>

      <h2 id="six" class="anchor">2 · Route definitions, formulas and the 2027-01-02 run</h2>
      <table>
        <thead><tr><th>Route</th><th>Predictor</th><th>Inputs (strict isolation)</th><th>Rule / output</th></tr></thead>
        <tbody>
          <tr><td><b>N1</b></td><td>Local algorithm <code>predictMatch(row)</code></td><td>JC odds, 33–35 bookmaker consensus, Crown, home/away stats, referee discipline, numeric rest/injury inputs</td><td>v9.2 tri-market consensus λ + independent strength + discipline / ρ / direction gate / favourite guard; output <code>[H,D,A]</code>, confidence <code>clip(0.82−σ×1.0, 0.45, 0.78)</code></td></tr>
          <tr><td><b>N2</b></td><td>DeepSeek V4.1 flash 1214 numeric</td><td><code>buildNumericPrompt(row, base)</code>: numbers + algorithm output only, <b>no qual</b></td><td>qianfan CLI outputs JSON <code>{direction,probs,confidence,score,evPick,notes}</code></td></tr>
          <tr><td><b>N3</b></td><td>TRAE local numeric</td><td>Market de-vig anchor, independently weighted with home/away split goals, form, rest days, red-card risk and open→live drift</td><td>Local rule script <code>gen_trae_routes_20270102.py</code>; no external model; same output shape</td></tr>
          <tr><td><b>I1</b></td><td>Local info formula <code>formulaInfoRoute(info)</code></td><td><code>infoLayer(qual).adjH</code> (one-sided ±0.28)</td><td><code>norm([0.38·e<sup>1.8adj</sup>, 0.30, 0.32·e<sup>−1.8adj</sup>])</code>, confidence <code>clip(0.50+0.30·|adj|/0.28, 0.45, 0.72)</code></td></tr>
          <tr><td><b>I2</b></td><td>DeepSeek info-only</td><td><code>prompts_info_*.json</code>: identity/league/standings + cleaned qual; <b>no odds/λ/model output</b></td><td>qianfan CLI outputs <code>{direction,probs,confidence,score,key,notes}</code></td></tr>
          <tr><td><b>I3</b></td><td>TRAE local info</td><td>Neutral 38/30/32 prior + points diff 0.12, social diff 0.10, style.homeEdge 0.20, mustWin 0.06, injury-load diff 0.22, fatigue diff 0.10, reserve diff 0.06, negative-news diff 0.12, leagueTarget diff 0.05</td><td>Local independent rule; confidence adjusted by gaps / referee named / signal strength; same output shape</td></tr>
        </tbody>
      </table>
      <div class="v14eq"><b>Within layer:</b> <code>P_layer = Σ(conf_i/Σconf)·p_i</code>; consensus <code>= clamp(1 − 1.6×avgPairwiseTV, 0, 1)</code>, <code>TV=0.5·(|pH−qH|+|pD−qD|+|pA−qA|)</code>; missing/invalid routes skipped with fallback.<br>
      <b>Between layers:</b> <code>infoReliability = clamp(0.88−0.075×gaps + 0.06·[referee named] + 0.04·[evidence≥5], 0.30, 0.90)</code>; <code>scoreN = numeric consensus</code>; <code>scoreI = info consensus×infoReliability×(0.55+0.45×infoCoverage)</code>; <code>w_info = clamp(scoreI/(scoreN×1.45+scoreI+1e−9), 0.08, 0.48)</code>; <code>P_final = (1−w_info)·P_num + w_info·P_info</code>.<br>
      <b>Refit:</b> <code>_fitLambdasToProbs(P_final, base.lamH, base.lamA)</code> searches locally ±0.6 goals in 0.05 steps to minimise SSE, fitting λH/λA so scorelines / totals / handicap / BTTS / half-full-time all come from the same matrix.<br>
      <b>Info net adjustment (I1 / legacy):</b> <code>adj = 0.10·social diff + 0.06·refereeBias − 0.02·(strict−0.5) + 0.16·styleEdge + 0.10·mustWin + 0.03·relegation − 0.02·titleRace − 0.14·fatigue diff − 0.12·(injuryLoad×recurrence×positionImpact) diff + 0.05·reserve diff + 0.04·importance − 0.10·rotation − 0.10·negative-news diff − 0.10·league-target diff</code>, capped ±0.28 one side.<br>
      <b>2027-01-02 run:</b> <code>w_info</code> 28.5%–35.5% (old fixed 38% no longer used); qianfan CLI numeric/info both 34/34, arkcli Agent Plan 34/34, same-direction 33/34, mean probability gap 1.05pp; 12 of 34 Buy (all parlay legs only), 22 No buy (incl. Friday 008 closed); max fix score 24/100 (Watch). Versus old fixed two-route: direction changed in 2 matches, buy decision changed in 7 (Sat 019/Sat 020 from buy to no buy; Sat 022/Sun 002/Sun 009/Sun 016 new). The six-route scheme has no post-result backtest yet; coefficients are priors and are not claimed to beat the old version.</div>

      <h2 id="rules" class="anchor">3 · V14 hard rules 1–20 (detailed)</h2>
      <ol>
        <li><b>Every match gets a combined forecast.</b> N on-sale matches → N rows; fixed order: scoreline (top-5 distribution) → totals (interval + over/under) → 1X2. Never headline matches only.</li>
        <li><b>Every match gets buying advice.</b> Concrete pool + selection (home/draw/away/handicap side/goals bucket/no bet), stake or parlay-leg status and kill criteria; at least one number in the reason.</li>
        <li><b>Never a single scoreline.</b> Only probability-ranked distributions and cumulative coverage; top-1 scores have very low historical hit rate and are entertainment only, never a betting selection.</li>
        <li><b>The model needs inputs outside the line.</b> Back-solving λ from odds alone just replays the book (deviation always &lt;3pp); home/away split goals are mandatory; without them downgrade to pure market analysis and disclose.</li>
        <li><b>Pricing and intelligence only</b> — no promised returns; probabilities are model and market estimates; gamble rationally, under-18s forbidden.</li>
        <li><b>Every number comes from script output</b>, never hand estimates; table numbers must match <code>predictV14</code> output verbatim.</li>
        <li><b>Every number entering the model traces to a source.</b> Untraceable items stay in prose and are marked “unverified”, never silently enter λ.</li>
        <li><b>Backtest before conclusions.</b> Each round run <code>backtest()</code> on the previous settled matches and compare actual hit rates against implied probabilities; deviations &lt;15pp go to the watch list only.</li>
        <li><b>This Skill stores methods and templates only</b> — no round-specific odds, matches or conclusions.</li>
        <li><b>Report bettable match count first.</b> With 13–15% lottery vig the normal answer is “0–2 small stakes, the rest no bet”; never dress negative-EV matches as recommendations.</li>
        <li><b>Qualitative adjustments must be sourced and quantified into λ.</b> Injuries/motivation/lineups/schedule must be written as explicit λ changes or info-layer adjustments with source links; no “I feel they will win”.</li>
        <li><b>Real strength beats table position.</b> Use squad quality, injury structure, recent xG trend and schedule strength, not league position alone.</li>
        <li><b>Don’t guess winners; find mispriced odds.</b> The buying reason can only be a structural price gap between JC odds and overseas consensus, not “the model likes it”.</li>
        <li><b>EV must pass the ρ sensitivity gate.</b> Recompute under ρ∈{0,−0.05,−0.10,−0.15}; EV must have the same sign and be positive (<code>probAt</code> uses DRAW_BOOST).</li>
        <li><b>Data first, predict after all collected.</b> Store and validate all current data (JC pools, three market layers, web injury checks, SFC probabilities, last-round scores) before writing; unavailable items are disclosed and downgraded.</li>
        <li><b>V14 defaults to the concise final-prediction edition (5 pages).</b> Per-match box Buy (parlay leg only) / No buy / Closed, participation 1–100, &gt;30 requires a written strategy; the old two-part long report only when the user explicitly asks for full analysis/SFC.</li>
        <li><b>League-specific tuning must pass the validation gate.</b> Pure league environment scaling only when the backtest pool shows stable logloss/Brier/MAE improvement; situational adjustments need dual sources, λ quantification and kill criteria.</li>
        <li><b>v9.2 numeric core: draw calibration + direction gate + strong-favourite guard.</b> ρ=−0.15; boost diagonal ×1.15 only when base draw ≥22%; adopt de-vig direction when gap &lt;4pp; no draw/underdog pick when de-vig favourite ≥65%.</li>
        <li><b>V14 data layer: numeric first, non-numeric second, all stored before prediction.</b> For non-numeric, open Zhibo8/Dongqiudi in Chrome and scrape original pages per match; search only as fallback; use as many bookmakers as possible; never fabricate; disclose <code>evidence</code> and <code>gaps</code>; <code>leagueTarget</code> only means league targeting and <code>newsAnomaly</code> only genuine anomalies.</li>
        <li><b>V14 workflow: six independent forecasts then dynamic fusion; participation 1–100, &gt;30 requires a written buying strategy.</b> Numeric ×3 × info ×3 with isolated inputs; confidence ensemble inside layers and per-match <code>w_info</code> 8%–48%; fix-suspicion score 1–100 (learn from confirmed cases; ≥40 penalty, ≥60 no bet); a buy box in every match.</li>
      </ol>

      <h2 id="data" class="anchor">4 · Field definitions, semantic cleanup and model calls</h2>
      <h3>4.1 <code>qual</code> field-by-field</h3>
      <table>
        <thead><tr><th>Field</th><th>Values</th><th>Meaning / collection rule</th></tr></thead>
        <tbody>
          <tr><td><code>standings</code></td><td>homePos/awayPos/homePts/awayPts/note</td><td>League table, points, gaps, games played (write source conflicts in note)</td></tr>
          <tr><td><code>social</code></td><td>home/away -1..1 + note</td><td>Pre-match player/team/coach social media and press excitement &amp; confidence; no original → 0 and note in gaps</td></tr>
          <tr><td><code>referee</code></td><td>name/region/familyNote/bias(-1 away..+1 home)/strictness(0..1)/note</td><td>Referee name, birthplace/region, family refereeing ties/hometown club, bias and card scale; no public data → 0, never guess</td></tr>
          <tr><td><code>style</code></td><td>homeEdge(-1..1)+note</td><td>Style/formation/wings/pressing/pitch-size match-up; positive favours home</td></tr>
          <tr><td><code>background</code></td><td>mustWin(-1..1)/importance(0..1)/titleRace/relegation/note</td><td>Match importance, situation (title/relegation/derby/six-pointer)</td></tr>
          <tr><td><code>rest.home/away</code></td><td>fatigue/injuryLoad/recurrence/positionImpact/reserve (0..1)+note</td><td>Fatigue, injury load, recurrence, injury site &amp; positional impact, bench depth, last-match fitness, rest days; note lists absentees and positions</td></tr>
          <tr><td><code>competition</code></td><td>priority(0..1)/rotationRisk(0..1)+note</td><td>Competition priority and rotation risk (cup/Europe/league)</td></tr>
          <tr><td><code>negativeNews</code></td><td>home/away 0..1 + note</td><td>Off-field only: locker room, unpaid wages, fan protests, transfer sagas, sanctions, suspensions; no slumps/injuries</td></tr>
          <tr><td><code>leagueTarget</code></td><td>home/away 0..1 + note</td><td>Being targeted by league/referees (sanction/deduction/ban/investigation/fixture targeting); <b>not league ambition</b></td></tr>
          <tr><td><code>fixSignals</code></td><td>newsAnomaly 0..1 + notes</td><td>Genuine fixing/outside-news anomalies only; normal line moves, fundamentals divergence, injuries matching moves, “not fixing” = 0</td></tr>
          <tr><td><code>evidence</code> / <code>gaps</code></td><td>[fact,url] / string[]</td><td>Every fact clickable to source; gaps listed honestly and reduce infoReliability</td></tr>
        </tbody>
      </table>
      <h3>4.2 Semantic cleanup &amp; 2027-01-02 fixes</h3>
      <ul>
        <li><b>leagueTarget reset to zero:</b> agents had filled “title/relegation ambition” into this field, making 34/34 non-zero; after cleanup only explicit “targeted by league/referees” text may be kept — this round all 34/34 are 0.</li>
        <li><b>newsAnomaly decontamination:</b> previously 34/34 all &gt;0 (max 0.6 with notes saying “not fixing”), counting “line vs fundamentals divergence / new coach / injuries matching move” as anomalies; after cleanup only 5 matches ≤0.1, max fixScore 31→24.</li>
        <li><b>Referee back-fill:</b> 13 matches had empty names in qual; 9 had data in the local Nowscore referee page and were back-filled; 4 remain unpublished (Sun 003/013/014/017), treated as 0/neutral and disclosed.</li>
        <li><b>Real gaps disclosed:</b> among 170 evidence items on 2027-01-02, Dongqiudi 47, Zhibo8 only 3, and 105 gaps; many <code>social/style/background/rest/competition</code> values are inferences; <code>infoReliability</code> lowers w_info and the report discloses this — filled fields ≠ verified facts.</li>
        <li><b>Chrome check &amp; closed matches:</b> opening the official JC calculator showed 31 of 33 on-sale matches exact on SPF/RQ/handicap, Sat 017/Sun 002 confirmed handicap-only with matching odds, and <b>Friday 008 (kickoff 01:30) already started and hidden</b> → force “Closed / No buy”; never list it as buyable.</li>
      </ul>

      <h3>4.3 DeepSeek V4.1 flash 1214 calls &amp; error handling</h3>
      <pre><code># 1) qianfan CLI (platform profile works after top-up; use --file for long prompts on Windows)
qianfan +chat --model deepseek-v4.1-flash-1214 --format json --max-tokens 4000 \
  --temperature 0.25 --system "return strict JSON only" --file prompt.txt

# 2) arkcli consistency check (Agent Plan profile exposes deepseek-v4.1-flash-1214, mapped to deepseek-v4-1-flash-261214)
ARKCLI_NO_UPDATE_NOTIFIER=1 ARKCLI_CALLER_TYPE=ai_agent ARKCLI_CALLER_NAME=trae \
  ARKCLI_SKILL_NAME=arkcli-chat arkcli +chat --model deepseek-v4.1-flash-1214 \
  --instructions "return strict JSON only" --temperature 0.25 --max-output-tokens 4000 \
  --no-progress --format json "&lt;prompt&gt;"

# 3) Token Plan Personal fallback endpoint (CLI 1.0.1 lacks the TokenPlan profile)
POST https://qianfan.baidubce.com/v2/tokenplan/personal/chat/completions
Authorization: Bearer &lt;Token Plan Personal dedicated key; env only, never saved to disk&gt;</code></pre>
      <table>
        <thead><tr><th>Symptom / error</th><th>Cause &amp; handling</th></tr></thead>
        <tbody>
          <tr><td><code>MODEL_NOT_ACTIVATED</code></td><td>platform profile has not activated deepseek-v4.1-flash-1214; top up/activate the preset service, or use arkcli Agent Plan on this machine first</td></tr>
          <tr><td><code>token_plan_person_api_key_not_allowed</code></td><td>Token Plan Personal key sent to regular <code>/v2/chat/completions</code>; use the dedicated <code>/v2/tokenplan/personal/chat/completions</code></td></tr>
          <tr><td><code>MODEL_NOT_CONFIGURED</code> / <code>INVALID_ARGUMENT</code></td><td>TokenPlan profile unbound or unsupported by CLI; use platform or arkcli Agent Plan; do not retry blindly</td></tr>
          <tr><td><code>finish_reason=length</code> with empty content</td><td>Reasoning tokens consumed the output budget: <code>max_tokens=500</code> always empty; use 4000 and retry at 9000/12000 for rare long reasoning (e.g. Friday 008)</td></tr>
          <tr><td>Prompt contamination</td><td>Numeric prompt must not contain qual; info prompt must not contain odds/λ/model outputs; arkcli and qianfan are the same model and are not double-weighted</td></tr>
        </tbody>
      </table>

      <h2 id="fix" class="anchor">5 · Fix-suspicion score 1–100, participation and buying rules</h2>
      <h3>5.1 <code>fixScore(row)</code></h3>
      <p>Start from 1 and add pattern points after learning from confirmed/adjudicated cases:</p>
      <table>
        <thead><tr><th>Pattern</th><th>Points</th><th>How it is computed</th></tr></thead>
        <tbody>
          <tr><td>Late single-book one-sided crash/spike <code>late_single_book_drop</code></td><td>+24</td><td>Max per-book open→live move minus market-average move (excess), capped then ×0.24</td></tr>
          <tr><td>Cross-book dispersion / outliers <code>cross_book_outlier</code></td><td>+18</td><td>De-vig probability σ across 33–35 books; count of books deviating from consensus by &gt;max(5.5pp, 2.3σ)</td></tr>
          <tr><td>Line vs strength/motivation mismatch <code>line_mismatch</code></td><td>+16</td><td>Handicap clearly inconsistent with team strength/motivation (qual/fundamental evidence)</td></tr>
          <tr><td>Sharp/soft split <code>sharp_soft_split</code></td><td>+14</td><td>Pinnacle/Betfair/Sbobet persistently opposite to the rest</td></tr>
          <tr><td>Abnormal news aligned with money <code>news_anomaly</code></td><td>+12</td><td>Only cleaned <code>newsAnomaly</code> (genuine fixing/outside-news anomaly); normal drift = 0</td></tr>
          <tr><td>Volume / money anomaly <code>volume_spike</code></td><td>+12</td><td>When no public volume data, <code>volumeAnomaly=0</code> and disclose — never fabricate</td></tr>
        </tbody>
      </table>
      <p><b>Levels:</b> ≥60 high suspicion (no recommendation; participation capped at 15); 40–59 suspicious (−22); 20–39 Watch (−10); &lt;20 normal. Reference cases: CAS 2015/A/4351 (single book Asian line 1.18 vs calculated 1.75, 241% deviation), academic work (abnormal one-sided volume as a key monitor), Chinese FA 2026-01-29 sanctions (13 clubs deducted points, 76 banned, 17 lifetime). This round after cleanup: max 24 (Sat 016, Watch), none 40+.</p>

      <h3>5.2 Participation 1–100 and the Buy / No-buy box</h3>
      <pre><code>score = 5
      + clip(EV% × 2.6, 0, 40)
      + clip(edge_pp × 1.6, 0, 20)
      + clip((0.26 − σ) / 0.26, 0, 1) × 12
      + infoReliability × 8
      + single open ? 4 : 0
      + (numeric layer direction == candidate ? +4 : −2)
      + (info layer direction == candidate ? +4 : −2)
      + movement ≥4pp ? 2 : 0
      − (candidate direction ≠ most likely ? 8 : 0)
      − clip((odds − 2.5) × 5, 0, 15)
No candidate (failed gates): score = 6 + round(infoCoverage × 6), capped at 30
fixScore: 20–39 −10; 40–59 −22; ≥60 capped at 15
buy = candidate exists && score &gt; 30 (singles closed → decision = Buy (parlay leg only))</code></pre>
      <ul>
        <li><b>Candidate gates:</b> EV ≥ +3%, edge ≥ 2.5pp, odds ≥ 1.35, EV same-sign positive for all ρ∈{0,−0.05,−0.10,−0.15}, edge exceeds half-width (λ±σ), no sp draw/underdog when de-vig favourite ≥65%, deep handicap with favourite P(red)≥12% vetoed, cup displacement-capped handicaps not recommended.</li>
        <li><b>Singles closed:</b> all 34 matches have single=0 → any Buy can only be a parlay leg; <b>&gt;30 must write pool + selection + odds + EV + edge</b> and mark “parlay leg only, ≥3 legs compound vig”; never recommend 3+ legs.</li>
        <li><b>Value side:</b> when the candidate opposes the most-likely direction, keep the −8 penalty and prefix the strategy with “Value side (opposite to most likely)”, avoiding apparent self-contradiction.</li>
      </ul>

      <h2 id="report" class="anchor">6 · Concise report layout and programmatic validation</h2>
      <table>
        <thead><tr><th>Part</th><th>Contents &amp; details</th></tr></thead>
        <tbody>
          <tr><td>Cover (dark <code>.cover</code>)</td><td>Brand + kernel V14 + date/matches/singles-closed note; three-step method; five KPI rows (numeric data, info data, Buy or not, max fix score, matches to watch); buyable parlay leg list (no / fixture / participation / pool-selection-odds-EV); sources and disclaimer.</td></tr>
          <tr><td>Match cards (10 per page, 2 columns)</td><td>Header no/league/kickoff/fix score; teams; most likely direction + H/D/A probabilities (handicap-only note); goals interval / O-U 2.5 / handicap probabilities; six-route summary (numeric ×3 / info ×3 / DS directions / dynamic w_info / final); box Buy (parlay leg only) / No buy / Closed + strategy or reason.</td></tr>
          <tr><td>Last page method &amp; hygiene</td><td>Six-route formulas and dynamic weights, participation/fix score, leagueTarget/newsAnomaly cleanup, Chrome check &amp; closed-match correction, dual-channel DeepSeek consistency, parlay tip (2-leg only + ≥3-leg warning), disclaimer.</td></tr>
        </tbody>
      </table>
      <ul>
        <li>Reuse previous <code>&lt;style&gt;</code> and append <code>.pg/.cards/.mc/.box/.strat/.meth/.v14eq</code>; content page <code>.pg{width:210mm;height:274mm;padding:9mm 11mm 6mm;overflow:hidden}</code>, max 10 cards per page; six-route line too long or 12 cards clips the bottom strategy text.</li>
        <li>Dark formula blocks must explicitly override <code>.v14eq code{background:transparent;color:#F3E3B3;padding:0;border:0}</code>, otherwise the site’s light <code>.doc code</code> background swallows the light text.</li>
        <li>PDF via Edge headless: <code>msedge.exe --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="&lt;pdf&gt;" "file:///&lt;html&gt;"</code>; if the target is locked switch to a <code>_v3</code> filename.</li>
      </ul>
      <pre><code>import pymupdf, re, json
doc = pymupdf.open(pdf); full = re.sub(r'\\s+', '', ''.join(p.get_text() for p in doc))
assert doc.page_count == 5
for p in doc:
    b = p.get_text('blocks')
    assert max(x[3] for x in b) &lt;= 842 and max(x[2] for x in b) &lt;= 595
pred = json.load(open('pred_v14_six_&lt;date&gt;.json'))
assert len({m for m in re.findall(r'\\u5468[\\u4e94\\u516d\\u65e5]\\d{3}', full)}) == 34   # all 34 matches present
for x in pred:
    if x['buy']:
        assert re.sub(r'\\s+', '', x['plans'][0]['pickLabel']) in full  # prevent clipped strategy</code></pre>

      <h2 id="api" class="anchor">7 · Core API (V14)</h2>
      <table>
        <thead><tr><th>Function</th><th>Purpose / output</th></tr></thead>
        <tbody>
          <tr><td><code>predictMatch(row)</code></td><td>v9.2 numeric core: tri-market consensus λ / independent strength / discipline / ρ+DRAW_BOOST / direction gate / favourite guard / full matrix / recommendation</td></tr>
          <tr><td><code>predictV14(row)</code></td><td>Auto-runs six routes when <code>row.sixRoutes</code> exists; returns <code>lamH/lamA/probs/forecast/verdict/rec/fix/info/fusion/participationScore/buy/buyBox</code>; falls back to legacy 62/38 when sixRoutes absent</td></tr>
          <tr><td><code>infoLayer(qual)</code></td><td>Non-numeric net adjustment <code>adjH/adjA</code> (±0.28), parts, coverage, confidence, notes</td></tr>
          <tr><td><code>formulaInfoRoute(info)</code></td><td>Info route 1: adj → neutral prior probabilities (38/30/32 exp tilt)</td></tr>
          <tr><td><code>ensembleRoutes(routes)</code></td><td>Within-layer confidence-weighted average; <code>consensus</code>; per-route direction/probability/confidence</td></tr>
          <tr><td><code>fuseSixRoutes(numRoutes, infoRoutes, meta)</code></td><td>Computes <code>infoReliability</code> / <code>scoreN/scoreI</code> / <code>w_info</code> 8%–48% / <code>pFinal</code>; returns both layers’ details</td></tr>
          <tr><td><code>fixScore(row)</code></td><td>Match-fixing suspicion 1–100, factors, flags, level, verdict</td></tr>
          <tr><td><code>buildNumericPrompt(row, p)</code> / <code>parseLLMJson(text)</code></td><td>Numeric prompt builder and LLM JSON extraction</td></tr>
          <tr><td><code>buildRecommendation / verdictFromPrediction</code></td><td>Gate filtering and betting-plan layer; levels strong pick / small stake / watch / avoid / hold</td></tr>
          <tr><td><code>backtest / ev / combo / sfcPlan*</code></td><td>Backtest calibration, EV, parlay and SFC coverage tools (retained from v9.2)</td></tr>
        </tbody>
      </table>

      <h2 id="checklist" class="anchor">8 · Pre-delivery checklist (itemised)</h2>
      <ul>
        <li>Market snapshot, current time, kickoff times and official JC on-sale status verified; started/hidden matches forced “Closed / No buy”.</li>
        <li>Numeric layer stored: 33–35 bookmaker odds, Crown handicap/totals 34/34, official JC 34/34, home/away stats, referee discipline; missing reasons explained; closed/handicap-only matches corrected.</li>
        <li>Every qual entry has evidence URLs and gaps; leagueTarget not mis-used as league ambition; newsAnomaly not counting normal drift; empty referee names back-filled from the local referee page; browser vs WebSearch origin labelled.</li>
        <li>Numeric ×3 inputs contain no qual; info ×3 inputs contain no odds/model outputs; all 3+3 outputs complete per match; arkcli and qianfan not counted as two models.</li>
        <li><code>w_info</code> within 8%–48% and varying per match; <code>infoReliability</code> varies with gaps/referee/evidence.</li>
        <li>Participation 1–100; &gt;30 always has a written strategy; singles closed → parlay legs only; each box clearly says Buy (parlay leg only) / No buy / Closed; value-side direction mismatch noted.</li>
        <li>Fix score 1–100; ≥40 penalty, ≥60 no bet; when no public volume data, volumeAnomaly=0 disclosed.</li>
        <li>Report 5 pages; PyMuPDF validates 34 matches present, every buy strategy text present, maxY≤842/maxX≤595; dark formula blocks readable (no white-on-light code).</li>
        <li>V14 six routes have no post-result backtest yet: do not claim superiority over old version; calibrate w_info coefficients, R_info formula and TRAE route weights after 30–50 matches.</li>
        <li>Do not git push unless explicitly asked; save PDF/HTML in workspace and provide computer:// links.</li>
      </ul>

      <h2 id="faq" class="anchor">9 · Pitfalls &amp; FAQ</h2>
      <ul>
        <li><b>Why does a Buy appear when singles are all closed?</b> It is marked “parlay leg only”, not a single bet; ≥3-leg compound-vig warning is mandatory.</li>
        <li><b>Why can a Buy oppose the “most likely” direction?</b> Candidates prioritise EV and model edge — that is the “value side”; strategy prefixes it and participation is reduced by 8.</li>
        <li><b>Why are info routes often close to 38/30/32?</b> Formula route and TRAE info anchor on a neutral prior with small adjustments; w_info is therefore pulled to 28.5%–35.5% by consensus/reliability and never overrides the numeric layer.</li>
        <li><b>Why is WebSearch treated as lower quality?</b> It returns summaries, not full pages; the Skill requires opening Zhibo8/Dongqiudi in Chrome first, search only as fallback, and disclosing domain counts and gaps in the report.</li>
        <li><b>Why can’t “line vs fundamentals divergence” be treated as fixing?</b> Normal markets move on injuries, lineups and money; only genuine abnormal news aligned with money, single-book outliers, persistent sharp/soft splits and similar combinations add points.</li>
      </ul>

      <h2 id="refs" class="anchor">References</h2>
      <table>
        <thead><tr><th>File</th><th>Contents</th></tr></thead>
        <tbody>
          <tr><td><a href="https://github.com/laoyangnb666/jc-football-report/blob/main/SKILL.md" target="_blank" rel="noopener"><code>SKILL.md</code></a></td><td>V14 entry: hard rules 1–20, three-step workflow, verdict rules</td></tr>
          <tr><td><a href="https://github.com/laoyangnb666/jc-football-report/blob/main/references/v14-six-route.md" target="_blank" rel="noopener"><code>references/v14-six-route.md</code></a></td><td><b>V14 main reference</b>: collection order, qual schema/cleanup, six-route prompts/commands, dynamic fusion formulas, v3 report layout and validation</td></tr>
          <tr><td><a href="https://github.com/laoyangnb666/jc-football-report/blob/main/references/data-collection.md" target="_blank" rel="noopener"><code>data-collection.md</code></a></td><td>V14 collection rules at top; four core layers + 13 extended sources</td></tr>
          <tr><td><a href="https://github.com/laoyangnb666/jc-football-report/blob/main/references/model-and-calibration.md" target="_blank" rel="noopener"><code>model-and-calibration.md</code></a></td><td>Model maths and historical backtests; section 13 V14 six-route formulas (pending backtest)</td></tr>
          <tr><td><a href="https://github.com/laoyangnb666/jc-football-report/blob/main/references/analysis-framework.md" target="_blank" rel="noopener"><code>analysis-framework.md</code></a></td><td>Eight-section analysis checklist + section 9 V14 info-layer checklist</td></tr>
          <tr><td><a href="https://github.com/laoyangnb666/jc-football-report/blob/main/references/report-template.md" target="_blank" rel="noopener"><code>report-template.md</code></a></td><td>V14 concise 5-page final-prediction layout + legacy two-part edition</td></tr>
          <tr><td><a href="https://github.com/laoyangnb666/jc-football-report/blob/main/scripts/analyze.js" target="_blank" rel="noopener"><code>scripts/analyze.js</code></a></td><td>Zero-dependency core; <code>VERSION=v14</code> with six-route dynamic fusion and fix score</td></tr>
        </tbody>
      </table>

      <div class="callout" style="margin-top:26px">
        <b>Three things to remember:</b> numeric before non-numeric; six routes never peek at each other; only &gt;30 earns a written buying strategy. For formulas see <a href="algorithm.html" style="color:var(--green);font-weight:500">Algorithms</a>; to test odds yourself see <a href="simulator.html" style="color:var(--green);font-weight:500">Simulator</a>; for the latest report and workflow diagram see <a href="index.html#workflow" style="color:var(--green);font-weight:500">Home workflow</a>.
      </div>
    `
  }
});
