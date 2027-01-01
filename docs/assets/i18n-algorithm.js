/* 算法页英文词典与整页翻译 */
I18N.extend({
  dict: {
    '算法 · jc-football-report': 'Algorithms · jc-football-report',
    '工作流程': 'Workflow',
    '算法与公式': 'Algorithms & Formulas',
    '回测校准': 'Backtest Calibration',
    '线性回溯': 'Lineage Backtrack',
    '常量表': 'Constants'
  },
  html: {
    'alg.main': `
  <!-- V14 WORKFLOW -->
  <section id="v14wf" style="padding-bottom:12px">
    <div class="wrap">
      <div class="kicker"><i></i>V14 · v14.6 · Workflow</div>
      <h2 class="sec-title">V14 workflow: <span class="serif">two data layers, six forecasts, dynamic fusion.</span></h2>
      <p class="sec-sub">The numeric layer and the information layer each run three independent forecasts before fusion. Numeric ×3 = local algorithm predictMatch / DeepSeek V4.1 flash 1214 numeric / TRAE local numeric. Info ×3 = local infoLayer formula / DeepSeek info-only / TRAE local info. Within each layer forecasts are confidence-weighted; between layers the info weight w_info is computed per match from route consensus and evidence quality (8%–48%), no longer fixed at 62/38.</p>
      <figure class="wf-fig">
        <img class="wf-zh" src="assets/v14-workflow-zh.svg" alt="V14 全新工作流程示意图" width="1200" height="760" loading="lazy">
        <img class="wf-en" src="assets/v14-workflow-en.svg" alt="V14 workflow diagram" width="1200" height="760" loading="lazy">
      </figure>
      <div class="v14grid">
        <div class="v14card"><div class="l">01 · DATA</div><b>Numeric first, non-numeric second</b><p>Numeric: 30–35 bookmaker odds, Crown Asian handicap &amp; totals, home/away stats, referee cards, official JC, numeric rest/injury inputs. Non-numeric: open Zhibo8 / Dongqiudi in a real browser for social &amp; pressers, referee background, style match-up, fitness/injury recurrence, motivation and negative news — evidence URLs + gaps disclosed; web search only as fallback.</p></div>
        <div class="v14card"><div class="l">02 · SIX ROUTES</div><b>3 predictors × 2 scenarios</b><p>Numeric scenario: local algorithm / qianfan CLI DeepSeek numeric / TRAE numeric. Info scenario: infoLayer formula / DeepSeek info / TRAE info. Inputs stay strictly isolated: numeric routes never see qual; info routes never see odds or model outputs.</p></div>
        <div class="v14card"><div class="l">03 · FUSION &amp; REPORT</div><b>Dynamic weights → concise final forecast</b><p>Within-layer confidence weighting + consensus; between layers w_info = info consensus × reliability ÷ (numeric consensus × 1.45 + …), 8%–48% per match. Participation 1–100 (>30 requires a written buying strategy); per-match box Buy (parlay leg only) / No buy / Closed; fix-suspicion score 1–100.</p></div>
      </div>
      <div class="v14eq"><b>Core formulas:</b> <code>P_layer = Σ(conf_i/Σconf)·p_i</code> · <code>consensus = 1 − 1.6×avgPairwiseTV</code> · <code>infoReliability = clamp(0.88−0.075×gaps + 0.06·[referee] + 0.04·[evidence≥5], 0.30, 0.90)</code> · <code>w_info = clamp(scoreI/(scoreN×1.45+scoreI), 0.08, 0.48)</code> · <code>P_final = (1−w_info)P_num + w_info P_info</code> → fitted λ recomputes scorelines, totals and handicaps. Fix-score 1–100 learns from confirmed cases + per-book open→live anomalies, cross-book dispersion, sharp/soft splits and cleaned news anomalies (≥40 penalty, ≥60 no bet).</div>
    </div>
  </section>

  <header class="doc-hero" style="padding-bottom:10px">
    <div class="wrap">
      <div class="kicker"><i></i>Algorithms · Formulas · Workflow</div>
      <h1>Algorithms: <span class="serif" style="color:var(--green)">from odds to probabilities.</span></h1>
      <p class="lead">This page documents every algorithm, formula, workflow and backtest in jc-football-report. Every formula maps to a real implementation in <code class="mono">scripts/analyze.js</code>: odds are converted into probabilities, an independent model is built from information outside the price, and thresholds are calibrated by backtesting. Current model core: <b>V14 (v14.6 six independent forecasts + dynamic fusion)</b>; the v9.2 numeric core keeps its 2026-12-18 backtest definitions, while the V14 six-route layer is new on 2027-01-02 and awaits post-match backtesting.</p>
      <div class="chips">
        <a class="chip a" href="#workflow"><b>01</b> Workflow</a>
        <a class="chip a" href="#formulas"><b>02</b> Algorithms &amp; Formulas</a>
        <a class="chip a" href="#backtest"><b>03</b> Backtest Calibration</a>
        <a class="chip a" href="#kline"><b>04</b> Lineage Backtrack</a>
        <a class="chip a" href="#params"><b>05</b> Constants</a>
      </div>
    </div>
  </header>

  <section id="workflow">
    <div class="wrap">
      <div>
        <div class="kicker"><i></i>Workflow</div>
        <h2 class="sec-title">Numeric core (v9.2): seven steps, <span class="serif">from line to plan.</span></h2>
        <p class="sec-sub">The workflow below is the numeric core (<code class="mono">predictMatch</code>) that sits underneath the V14 six-route layer; V14 adds the non-numeric information layer and six-route dynamic fusion on top (see the top of this page). The order is still fixed and no step is skipped: backtest the previous round first, then collect all data for the current issue. Every number traces back to a function or a source. Fields that cannot be found are disclosed and downgraded in the data-hygiene layer — never filled with estimates.</p>
      </div>
      <div class="steps" style="margin-top:26px;border-top:1px solid var(--line)">
        <div class="step"><span class="n">01</span><div><h4>Data collection</h4><p>Official JC fixtures, all market odds and public support; Titan007 home/away split goals, handicap trends and referee discipline; 35-book 1x2d odds + Crown full-index Asian handicap / over-under; dual-source injury news; SFC consensus probabilities for all 14 matches.</p></div><span class="m">A / B / C / D</span></div>
        <div class="step"><span class="n">02</span><div><h4>Backtest last round</h4><p>Take settled scores and run <b>backtest()</b> to measure hit rates by market against implied odds. Deviations under 15pp go to the watch list only, never into conclusions.</p></div><span class="m">backtest()</span></div>
        <div class="step"><span class="n">03</span><div><h4>De-vig &amp; tri-market consensus λ</h4><p>Shin de-vig on 35 live 1X2 books gives consensus probabilities, inverted into total-goals λ and strength share w; over-under adjusts λ and Asian handicap adjusts w, producing <b>consLambda / lam</b>.</p></div><span class="m">fitFromMarkets()</span></div>
        <div class="step"><span class="n">04</span><div><h4>Independent strength λ</h4><p>Home/away split goals build a strength model independent of the market: 180-day half-life weighting, shrinkage K=8, recent-6 form adjustment with weight 0.15, producing <b>teamLambda</b>.</p></div><span class="m">teamStrength()</span></div>
        <div class="step"><span class="n">05</span><div><h4>Blend + intel &amp; discipline</h4><p>Blend market and independent λ by k, then cap displacement; add injury adjustment <b>injuryAdj</b> and referee/team discipline risk; output the 12×12 score matrix.</p></div><span class="m">blendModels()</span></div>
        <div class="step"><span class="n">06</span><div><h4>All-market forecast</h4><p>Read 1X2, handicap, 8 total-goal buckets and intervals, BTTS, half/full-time and top-5 scores from the same matrix. v9.2 adds conditional draw calibration, the direction gate and the strong-favourite guard.</p></div><span class="m">predictMatch()</span></div>
        <div class="step"><span class="n">07</span><div><h4>Verdict, plan &amp; report</h4><p>Recommendations require EV, probability edge, ρ stability and strong-favourite guard to pass together; output strong pick / small stake / watch / avoid plus SFC system and 9-pick coverage. V14 reports default to the concise final-prediction edition (5 pages, per-match Buy (parlay leg only) / No buy / Closed box and participation score); the full two-part edition stays compatible when complete analysis or SFC is requested.</p></div><span class="m">buildRecommendation()</span></div>
      </div>
    </div>
  </section>

  <section id="formulas">
    <div class="wrap">
      <div>
        <div class="kicker"><i></i>Algorithms &amp; Formulas</div>
        <h2 class="sec-title">Every number<br><span class="serif">has a formula.</span></h2>
        <p class="sec-sub">Going from odds to probabilities is not estimation — it is a fixed chain of equations. Every percentage in the report can be traced back to a formula below or a line of code.</p>

        <div class="arch">
          <div class="arch-step"><span class="l">Layer 1</span><span class="m">consensus</span><b>Tri-market consensus λ</b><p>Shin de-vig on 35 live 1X2 books gives total goals and strength; over-under adjusts λ, Asian handicap adjusts w.</p></div>
          <div class="arch-step"><span class="l">Layer 2</span><span class="m">independent</span><b>Independent strength λ</b><p>Home/away split goals, 180-day half-life weighting, shrinkage K=8, recent-6 form adjustment.</p></div>
          <div class="arch-step"><span class="l">Layer 3</span><span class="m">blend</span><b>Blend &amp; cap</b><p>Blend the two λ layers by k and cap displacement so cross-competition samples cannot overturn the market.</p></div>
          <div class="arch-step"><span class="l">Layer 4</span><span class="m">gates</span><b>Intel, discipline &amp; gates</b><p>Injury adjustment, red-card risk; EV, edge, ρ sensitivity, direction gate and strong-favourite guard.</p></div>
        </div>

        <div class="formula-grid">
          <div class="f-card">
            <div class="f-tag">01 · De-vig</div>
            <div class="f-eq">π<sub>i</sub> = (1/o<sub>i</sub>) ⁄ Σ<sub>j</sub> (1/o<sub>j</sub>)</div>
            <div class="f-eq" style="font-size:17px">p<sub>i</sub> = [√(z² + 4(1−z)·π<sub>i</sub>²) − z] ⁄ 2(1−z)</div>
            <div class="f-note">Top: proportional de-vig. Bottom: <b>Shin de-vig</b>, explicitly modelling the insider-trading share z to correct the favourite-longshot bias. Measured z ≈ 0.070–0.075, matching JC's ~13.9% margin; value is always judged against low-margin overseas consensus prices.</div>
          </div>

          <div class="f-card">
            <div class="f-tag">02 · Consensus λ</div>
            <div class="f-eq">λ<sub>base</sub>, w<sub>base</sub> = argmin Σ<sub>i∈{H,D,A}</sub> (p<sub>i</sub><sup>model</sup> − p<sub>i</sub><sup>Shin</sup>)²</div>
            <div class="f-eq" style="font-size:17px">ln λ = 0.45·ln λ<sub>12</sub> + 0.55·ln λ<sub>OU</sub></div>
            <div class="f-eq" style="font-size:17px">w = 0.65·w<sub>12</sub> + 0.35·w<sub>AH</sub></div>
            <div class="f-note">1X2 first inverts total goals and strength share. Over-under solves implied λ per book and takes the median, blended in log space with λ capped at 0.78–1.28× of base and total range 1.2–5.8. Asian handicap solves strength share; deviation is capped at ±0.15 and blended 0.65/0.35, with w limited to 0.12–0.88.</div>
          </div>

          <div class="f-card">
            <div class="f-tag">03 · Independent strength</div>
            <div class="f-eq">att = (gf ⁄ gf̄)<sup>p/(p+K)</sup>, K = 8</div>
            <div class="f-eq" style="font-size:17px">λ<sub>h</sub> = λ̄<sub>home</sub> · att<sub>H</sub> · def<sub>A</sub></div>
            <div class="f-note">Home and away are split; shrinkage towards league average by effective matches p prevents small-sample inflation. Each match is weighted with a 180-day half-life; recent-6 form only mildly adjusts total goals (weight 0.15). This is the model's input outside the market — without it the model just repeats the price.</div>
          </div>

          <div class="f-card">
            <div class="f-tag">04 · Blend &amp; cap</div>
            <div class="f-eq">λ = λ<sub>market</sub> + clamp[k·(λ<sub>indep</sub> − λ<sub>market</sub>), ±cap<sub>λ</sub>]</div>
            <div class="f-eq" style="font-size:17px">k = 0.35 (league) / 0.25 (cup)</div>
            <div class="f-note">League displacement cap ±0.35 goals / ±0.04 share; cup and internationals ±0.25 goals / ±0.02 share. The independent layer can only gently adjust the market, never overturn pricing with cross-competition samples; hitting the cap sets blendCapped and is disclosed in the report.</div>
          </div>

          <div class="f-card">
            <div class="f-tag">05 · Score grid &amp; Dixon-Coles</div>
            <div class="f-eq">P(X = k) = e<sup>−λ</sup> · λ<sup>k</sup> ⁄ k!</div>
            <div class="f-eq" style="font-size:17px">τ(0,0)=1−λ<sub>h</sub>λ<sub>a</sub>ρ; ρ = −0.15 (v9.2)</div>
            <div class="f-note">A 12×12 score matrix is solved; 1X2, handicap, over-under, BTTS and score distributions are all summed from this matrix rather than modelled separately. v9.2 moves ρ from −0.10 to <b>−0.15</b>, and only for <b>balanced matches with base draw probability ≥22%</b> multiplies diagonal (draw) cells by <b>1.15</b>; mismatched games get no boost, avoiding fake +EV on strong-favourite draws.</div>
          </div>

          <div class="f-card">
            <div class="f-tag">06 · All markets</div>
            <div class="f-eq">P(Home win) = Σ<sub>i&gt;j</sub> P(i,j), net = i − j + hc</div>
            <div class="f-note">Handicap markets are recomputed from the same matrix: net goal difference = i − j + hc (hc is the home handicap). So “handicap home” and “1X2 home” can point in opposite directions — a favourite winning by one goal may still lose the handicap; reports always state “team + handicap”. Total-goal 8 buckets, 4 intervals, BTTS and 9 half/full-time outcomes are also summed from the matrix.</div>
          </div>

          <div class="f-card">
            <div class="f-tag">07 · Uncertainty σ</div>
            <div class="f-eq">σ = σ<sub>market</sub> + σ<sub>team</sub></div>
            <div class="f-eq" style="font-size:17px">σ<sub>market</sub>=0.10+dispersion, σ<sub>team</sub>=0.30/√effective matches</div>
            <div class="f-note">Uncertainty of λ is split into market noise and independent-layer sampling error. Larger σ raises the edge required by the confidence gate and makes “no bet” more likely. σ is part of the model's honesty, not cosmetic.</div>
          </div>

          <div class="f-card">
            <div class="f-tag">08 · EV &amp; ρ gate</div>
            <div class="f-eq">EV = p · o − 1 ≥ 3%</div>
            <div class="f-eq" style="font-size:17px">edge &gt; ½(p<sub>max</sub> − p<sub>min</sub>)(σ)</div>
            <div class="f-note">A recommendation must pass all: EV ≥ 3%, model edge ≥ 2.5pp and above σ uncertainty, and EV positive with the same sign for every ρ ∈ {0, −0.05, −0.10, −0.15} (the ρ gate uses the same conditional draw boost). Odds below 1.35 and matches without single-game availability never produce a single-match recommendation.</div>
          </div>

          <div class="f-card">
            <div class="f-tag">09 · Direction gate &amp; favourite guard (v9.2)</div>
            <div class="f-eq">|p<sub>model</sub> − p<sub>devig</sub>| &lt; 4pp → adopt de-vig direction</div>
            <div class="f-eq" style="font-size:17px">p<sub>devig</sub>(fav) ≥ 65% → no draw / underdog picks</div>
            <div class="f-note">Direction gate: when the model top pick differs from the de-vig top pick and the probability gap is &lt;4pp, the displayed direction follows the de-vig price and is marked spfSrc. Strong-favourite guard: when the de-vig favourite ≥65%, draw or underdog recommendations are forbidden — shrinkage of strong teams in the independent layer creates fake EV (e.g. Man City at 1.12 produced a fake draw @6.75, now blocked).</div>
          </div>

          <div class="f-card">
            <div class="f-tag">10 · League tuning gate (v9.1)</div>
            <div class="f-eq">LOO validation: 1X2 logloss ↓ and goals MAE not worse</div>
            <div class="f-note">League habits enter the model in two allowed forms only: traceable scenario adjustments (rotation / new manager / fatigue / farewell etc., quantified into <b>injuryAdj</b>, dual-source, with veto) and prior disclosure (avg goals / home-away / draw rate / over-2.5 rate, dual-source). Pure league goal-environment scaling (empirical LOO factor or external season prior multiplying λ) must stably improve 1X2 and goals error in the backtest pool before use; all five variants failed the 26-match pool, so default factor is 1.</div>
          </div>

          <div class="f-card">
            <div class="f-tag">11 · Shengfucai coverage</div>
            <div class="f-eq">T = Π |S<sub>i</sub>|, P(K=k) = convolution</div>
            <div class="f-note">SFC 14-match system: tickets T equal the product of each match's selection set Sᵢ; the distribution of hit count K is computed by independent probability convolution; greedy allocation puts budget on the double-choice with the highest marginal gain and outputs all-correct and ≥13 coverage. 9-pick coverage uses the product of single-pick probabilities. System entries only raise coverage, never change negative expectation, and the report must say so.</div>
          </div>

          <div class="f-card">
            <div class="f-tag">12 · Lineage backtrack K-line</div>
            <div class="f-eq">open = mean opening odds, close = mean live odds; wick = min–max across books</div>
            <div class="f-note">Each team's last 10 official matches are fetched one by one for 12 core overseas books (Bet365 / William Hill / Ladbrokes / Bwin / Pinnacle / Crown / Macauslot / HK Jockey Club / Interwetten / 10BET / Sbobet / IBCBET) with opening and live 1X2 odds; red = odds up, green = odds down. Mismatched games are excluded: cup ties with handicap ≥1.5 or favourite ≤1.30, any match with handicap ≥2 or favourite ≤1.15; top-flight vs second-tier cup ties with handicap ≤1 are kept.</div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="backtest">
    <div class="wrap">
      <div>
        <div class="kicker"><i></i>Backtest Calibration</div>
        <h2 class="sec-title">Admit what is wrong,<br><span class="serif">then say what is right.</span></h2>
        <p class="sec-sub">Backtesting lives on this page with the formulas: every round starts by measuring actual hit rates against implied odds on settled matches, then thresholds are changed. A single round of ~30 matches has a standard error of 8–10pp; any deviation under 15pp never enters conclusions, only the watch list.</p>

        <h3 style="font-size:15px;margin:30px 0 4px">v9.2 draw calibration (44-match pool: 11-29 ×20 + 11-30 ×6 + 12-09 ×18)</h3>
        <p class="sec-sub" style="font-size:12.8px">Actual draw rate in the pool: <b>31.8%</b>, while the old default model predicted 25.0%; the 12-09 round had 7 draws in 18 matches (38.9%). Scan results (<code class="mono">tmp/draw_cond_1218.js</code>):</p>
        <table class="tbl">
          <thead><tr><th>Variant</th><th>1X2 logloss</th><th>Brier</th><th>Predicted draws</th><th>Decision</th></tr></thead>
          <tbody>
            <tr><td>Old default ρ −0.10, no boost</td><td class="num">1.0881</td><td class="num">0.6619</td><td class="num">25.0%</td><td>Baseline</td></tr>
            <tr><td>ρ −0.15, no boost</td><td class="num">1.0853</td><td class="num">0.6599</td><td class="num">26.1%</td><td>Small gain</td></tr>
            <tr><td>ρ −0.15, boost ×1.15 everywhere</td><td class="num">1.0792</td><td class="num">0.6547</td><td class="num">28.9%</td><td>Over-boosts favourites</td></tr>
            <tr class="hl"><td>ρ −0.15, conditional ×1.15 (base draw ≥22%)</td><td class="num">1.0753</td><td class="num">0.6530</td><td class="num">28.6%</td><td><span class="pill">Adopted</span></td></tr>
          </tbody>
        </table>

        <h3 style="font-size:15px;margin:34px 0 4px">12-09 round by market (18 matches)</h3>
        <table class="tbl">
          <thead><tr><th>Metric</th><th>Result</th><th>Note</th></tr></thead>
          <tbody>
            <tr><td>Model direction vs de-vig direction</td><td class="num">22.2% vs 27.8%</td><td>Model direction unreliable → v9.2 direction gate</td></tr>
            <tr><td>Draws</td><td class="num">7 / 18 (38.9%)</td><td>Far above model's 25.0% → ρ + conditional draw calibration</td></tr>
            <tr class="hl"><td>Over / under 2.5</td><td class="num">61.1%</td><td>Derived market remains the best direction signal</td></tr>
            <tr><td>Asian handicap</td><td class="num">61.1%</td><td>Derived from the same score matrix</td></tr>
            <tr><td>Both teams to score</td><td class="num">61.1%</td><td>Derived market</td></tr>
            <tr><td>Top-5 score coverage</td><td class="num">38.9%</td><td>Never give a single-score prediction</td></tr>
            <tr><td>SFC issue 26181</td><td class="num">9 / 14 (64.3%), Brier 0.5115</td><td>Single-pick baseline</td></tr>
          </tbody>
        </table>

        <h3 style="font-size:15px;margin:34px 0 4px">v9.1 league tuning validation (26-match pool)</h3>
        <table class="tbl">
          <thead><tr><th>Variant</th><th>1X2 logloss</th><th>Brier</th><th>Over 2.5 logloss</th><th>Goals MAE</th><th>Decision</th></tr></thead>
          <tbody>
            <tr><td>Baseline</td><td class="num">1.0066</td><td class="num">0.6076</td><td class="num">0.6147</td><td class="num">1.275</td><td>Baseline</td></tr>
            <tr><td>Empirical LOO n≥4</td><td class="num">1.0132</td><td class="num">0.6121</td><td class="num">0.6141</td><td class="num">1.265</td><td>Rejected</td></tr>
            <tr><td>External prior ±10%</td><td class="num">1.0069</td><td class="num">0.6080</td><td class="num">0.6108</td><td class="num">1.305</td><td>Rejected</td></tr>
            <tr><td>External prior ±6%</td><td class="num">1.0064</td><td class="num">0.6076</td><td class="num">0.6145</td><td class="num">1.299</td><td>Gain ≤0.0002 within noise, rejected</td></tr>
          </tbody>
        </table>
        <p class="sec-sub" style="margin-top:18px;font-size:12.8px">Conclusion: pure league environment scaling gives no stable improvement → default factor 1; tuning keeps only traceable scenario adjustments and prior disclosure. Re-run once the pool reaches 60+ matches.</p>
      </div>
    </div>
  </section>

  <section id="kline">
    <div class="wrap">
      <div>
        <div class="kicker"><i></i>Lineage Backtrack</div>
        <h2 class="sec-title">Each team's<br><span class="serif">bookmaker-odds K-line.</span></h2>
        <p class="sec-sub">“Lineage Backtrack” in the data center is not a screenshot of stored odds: it fetches every team's real last 10 official matches and their pre-match bookmaker prices, replaying how the market moved in a stock-style candlestick chart.</p>
        <div class="kv-list">
          <div class="kv"><b>Data fetch</b><span>Titan007 analysisJs recent form <code class="mono">h_data/a_data</code> gives each team's real last 10 matches and historical fids; for each match, Titan007 <code class="mono">1x2d.titan007.com/{fid}.js</code> is fetched and opening/live 1X2 odds are extracted for the 12 core overseas books.</span></div>
          <div class="kv"><b>K-line definition</b><span>Body bottom = mean opening odds (<em>open</em>) across 12 books, body top = mean live odds (<em>close</em>); wick = min–max live odds across books. Red = odds up (market cooling), green = odds down (market backing). Switch between Home / Draw / Away and click a candle to see each book's opening and live prices.</span></div>
          <div class="kv"><b>Filter rules</b><span>Exclude mismatched games: cup ties (competition name contains the Chinese cup character) with |handicap| ≥ 1.5 or favourite odds ≤ 1.30; any match with |handicap| ≥ 2 or favourite odds ≤ 1.15. Keep top-flight vs second-tier cup ties with handicap ≤ 1. Take each team's latest 10 matches in reverse chronological order.</span></div>
          <div class="kv"><b>Snapshot embed</b><span>Output is written into <code class="mono">data.js</code> under <code class="mono">lineback</code>: <code class="mono">orders[{no,home,away,hid,aid}]</code> + <code class="mono">teams{teamId:{name,no,side,matches[]}}</code>; front-end <code class="mono">lineback.js</code> draws the K-line in pure SVG.</span></div>
        </div>
      </div>
    </div>
  </section>

  <section id="params">
    <div class="wrap">
      <div>
        <div class="kicker"><i></i>Constants</div>
        <h2 class="sec-title">Every threshold,<br><span class="serif">hard-coded.</span></h2>
        <table class="params">
          <thead><tr><th>Constant</th><th>Value</th><th>Purpose</th></tr></thead>
          <tbody>
            <tr><td>RHO</td><td>−0.15</td><td>Dixon-Coles low-score correlation (moved from −0.10 in v9.2), also used in the ρ sensitivity gate</td></tr>
            <tr><td>DRAW_BOOST</td><td>×1.15 (conditional)</td><td>Boosts draw diagonal cells only when base draw probability ≥22%; no boost for mismatched games</td></tr>
            <tr><td>RHO_SET</td><td>0 / −0.05 / −0.10 / −0.15</td><td>ρ sensitivity gate: EV must keep the same positive sign across all four ρ values</td></tr>
            <tr><td>K_BLEND</td><td>0.35 / 0.25</td><td>Independent-layer blend weight: league 0.35, cup / international 0.25</td></tr>
            <tr><td>cap</td><td>±0.35 goals / ±0.04 share</td><td>League displacement cap (cup ±0.25 / ±0.02); sets blendCapped when hit</td></tr>
            <tr><td>K_SHRINK</td><td>8</td><td>Strength shrinkage constant — smaller samples sit closer to league average</td></tr>
            <tr><td>K_SHRINK_BOOKS</td><td>10</td><td>When consensus book count is below this, blend weight shrinks towards the market model</td></tr>
            <tr><td>MIN_ODDS</td><td>1.35</td><td>Below this price is structurally negative EV under 13.9% margin — no single-match recommendation</td></tr>
            <tr><td>MIN_EV</td><td>3%</td><td>Minimum model expected value required for a recommendation</td></tr>
            <tr><td>MIN_EDGE</td><td>2.5pp</td><td>Minimum probability edge over implied probability</td></tr>
            <tr><td>half-life</td><td>180 days</td><td>Time-decay half-life for recent goals</td></tr>
            <tr><td>Form weight</td><td>0.15</td><td>Mild adjustment weight of recent-6 form on total goals</td></tr>
            <tr><td>σ_market</td><td>0.10 + dispersion</td><td>Market-noise term in λ uncertainty</td></tr>
            <tr><td>σ_team</td><td>0.30 / √effective matches</td><td>Independent-layer sampling-error term</td></tr>
            <tr><td>Direction gate</td><td>4pp</td><td>If model and de-vig top picks differ by &lt;4pp, adopt the de-vig direction</td></tr>
            <tr><td>Favourite guard</td><td>65%</td><td>When de-vig favourite ≥65%, no draw or underdog recommendation</td></tr>
            <tr><td>V14 weights</td><td>w_info 8%–48%</td><td>Six-route dynamic fusion: info-layer weight computed per match from info consensus × reliability vs numeric consensus (28.5%–35.5% this round; no fixed 62/38)</td></tr>
            <tr><td>V14_INFO_MAX_ADJ</td><td>±0.28</td><td>Cap on one-sided infoLayer net adjustment; formula route tilts a 38/30/32 neutral prior by exp(1.8·adj)</td></tr>
            <tr><td>V14_BUY_THRESHOLD</td><td>30 pts</td><td>Participation 1–100; only &gt;30 is a Buy, and a written strategy is mandatory; singles closed → parlay legs only</td></tr>
            <tr><td>V14_INFO_REL</td><td>0.30–0.90</td><td>Info reliability = 0.88−0.075×gaps + 0.06 if referee named + 0.04 if evidence≥5 (new 2027-01-02)</td></tr>
            <tr><td>fixScore</td><td>1–100</td><td>≥20 watch −10 / ≥40 suspicious −22 / ≥60 high suspicion capped at 15 and no bet; news anomaly only counts genuine anomalies</td></tr>
          </tbody>
        </table>
        <p class="sec-sub" style="margin-top:22px;font-size:12.6px">Source code: <a href="https://github.com/laoyangnb666/jc-football-report/blob/main/scripts/analyze.js" target="_blank" rel="noopener" style="color:var(--green);font-weight:500">scripts/analyze.js</a> ｜ Full rules: <a href="skill.html" style="color:var(--green);font-weight:500">Skill Docs</a> ｜ Current data: <a href="app.html" style="color:var(--green);font-weight:500">Data Center</a></p>
      </div>
    </div>
  </section>`,
    'alg.disc': 'This project is an open-source implementation of statistical pricing methodology, for research and study only. All probabilities are model and market estimates. <b>Nothing here is betting advice, and no returns are promised.</b> Backtest samples are limited, with standard errors of 8–10pp; any deviation below 15pp is not statistically significant. Gambling carries extreme risk — you may lose your entire stake. Follow the laws of your jurisdiction; under-18s may not participate.'
  }
});
