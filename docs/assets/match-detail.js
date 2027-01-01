/* 比赛详情弹层 · 纯原生实现，无外部依赖
 * 用法：MatchDetail.open(match, { list, index })
 * 图表全部为 CSS 条形/标尺，配色沿用站点纸感 tokens。
 */
(function () {
  if (window.MatchDetail) return;

  const CSS = `
.md-back{position:fixed;inset:0;z-index:200;background:rgba(22,25,26,.42);display:flex;align-items:flex-start;justify-content:center;
  padding:72px 16px 40px;overflow:auto;backdrop-filter:saturate(120%) blur(2px);-webkit-backdrop-filter:saturate(120%) blur(2px)}
.md-back[hidden]{display:none!important}
.md-box{width:100%;max-width:980px;background:#FBFAF6;border:1px solid #DED8C9;border-radius:22px;
  box-shadow:0 30px 80px rgba(22,25,26,.24);padding:24px 26px 18px;position:relative;
  animation:mdIn .22s cubic-bezier(.2,.7,.2,1) both}
@keyframes mdIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.md-head{display:flex;align-items:flex-start;gap:16px;padding-bottom:14px;border-bottom:1px solid #EAE5D8}
.md-logo-box{width:46px;height:46px;border-radius:12px;background:#fff;border:1px solid #E4DED0;display:grid;place-items:center;padding:5px;flex:none;margin-top:2px}
.md-logo-box img{width:100%;height:100%;object-fit:contain;display:block}
.md-kicker{display:flex;align-items:center;gap:10px;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;
  font-size:10.5px;letter-spacing:.1em;color:#8A8D80;text-transform:uppercase;margin-bottom:6px}
.md-kicker i{width:4px;height:4px;border-radius:50%;background:#2F7A4F;display:block}
.md-head h3{font-size:25px;letter-spacing:-.02em;font-weight:600;color:#16191A;line-height:1.2}
.md-head h3 span{color:#8A8D80;font-weight:400;font-size:15px;margin:0 8px}
.md-head-r{margin-left:auto;display:flex;align-items:center;gap:8px}
.md-pill{font-size:11.5px;padding:5px 12px;border-radius:999px;background:#DCE8DA;color:#14532D;
  font-family:ui-monospace,monospace;white-space:nowrap}
.md-pill.warn{background:#F6ECD9;color:#92600A}
.md-pill.gray{background:#EFECE3;color:#6E7168}
.md-pill.dark{background:#16191A;color:#F6F3EC}
.md-x{border:1px solid #DED8C9;background:#fff;color:#41453F;width:32px;height:32px;border-radius:50%;
  font-size:18px;line-height:1;cursor:pointer;display:grid;place-items:center}
.md-x:hover{background:#EDF3EA;border-color:#C9D6C4}
.md-kpis{display:grid;grid-template-columns:repeat(5,1fr);gap:1px;background:#DED8C9;border:1px solid #DED8C9;
  border-radius:14px;overflow:hidden;margin:16px 0 18px}
.md-kpis>div{background:#fff;padding:10px 12px}
.md-kpis small{display:block;font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:#959889;margin-bottom:3px}
.md-kpis b{font-size:15.5px;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;letter-spacing:-.01em;color:#16191A}
.md-kpis b s{text-decoration:none;font-size:11px;color:#8A8D80;font-weight:400}
.md-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.md-card{background:#fff;border:1px solid #EAE5D8;border-radius:16px;padding:14px 16px 12px}
.md-span2{grid-column:1/-1}
.md-card h4{font-size:10.5px;letter-spacing:.13em;text-transform:uppercase;color:#8A8D80;font-weight:500;margin-bottom:11px}
.md-legend{font-size:10.5px;color:#959889;margin-top:8px;line-height:1.6}

/* 1X2 对比行 */
.md-row{display:grid;grid-template-columns:44px 1fr 52px 108px;align-items:center;gap:10px;padding:6px 0}
.md-row+.md-row{border-top:1px dashed #EFEAE0}
.md-lb{font-size:12.5px;color:#41453F}
.md-track{position:relative;height:20px;background:#F4F1E8;border-radius:3px;overflow:visible}
.md-bar{position:absolute;left:0;top:5px;height:10px;background:#2F7A4F;border-radius:2px;min-width:2px}
.md-bar.d{background:#A9B3A3}
.md-dev{position:absolute;top:1px;width:2px;height:18px;background:#16191A;opacity:.55}
.md-ci{position:absolute;top:-3px;height:4px;border-left:1px solid #6E7168;border-right:1px solid #6E7168;
  border-top:1px solid #6E7168}
.md-num{font-family:ui-monospace,monospace;font-size:12.5px;text-align:right;color:#16191A;font-variant-numeric:tabular-nums}
.md-num small{font-size:9.5px;color:#8A8D80}
.md-side{font-family:ui-monospace,monospace;font-size:10.5px;color:#8A8D80;text-align:right;line-height:1.5}
.md-side .pos{color:#14532D}
.md-side .neg{color:#9F1D1D}

/* 总进球柱 */
.md-plot{display:flex;align-items:flex-end;gap:7px;height:112px;border-bottom:1px solid #EAE5D8}
.md-gcol{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px}
.md-gv{font-family:ui-monospace,monospace;font-size:9.5px;color:#8A8D80}
.md-gcol i{width:100%;max-width:30px;background:#DCE8DA;border-radius:2px 2px 0 0;min-height:2px}
.md-gcol.hi i{background:#2F7A4F}
.md-gcol.hi .md-gv{color:#14532D}
.md-gx{display:flex;gap:7px;margin-top:5px}
.md-gx span{flex:1;text-align:center;font-family:ui-monospace,monospace;font-size:9.5px;color:#959889}

/* 比分条 */
.md-sc{display:grid;grid-template-columns:52px 1fr 46px;align-items:center;gap:10px;padding:4px 0}
.md-sc .s{font-family:ui-monospace,monospace;font-size:12px;color:#16191A}
.md-sc .b{height:8px;background:#F4F1E8;border-radius:2px;position:relative}
.md-sc .b i{position:absolute;left:0;top:0;bottom:0;background:#2F7A4F;border-radius:2px;min-width:2px}
.md-sc .p{font-family:ui-monospace,monospace;font-size:11px;color:#41453F;text-align:right}

/* 让球堆叠 */
.md-stack{display:flex;height:22px;border-radius:3px;overflow:hidden;background:#F4F1E8}
.md-stack i{display:block;height:100%}
.md-stack i.h{background:#14532D}
.md-stack i.d{background:#A9B3A3}
.md-stack i.a{background:#92600A}
.md-stack-lb{display:flex;justify-content:space-between;margin-top:8px;font-size:10.5px;color:#6E7168;
  font-family:ui-monospace,monospace}

/* λ 标尺 */
.md-rail{position:relative;height:26px;margin:4px 2px 6px}
.md-rail .line{position:absolute;left:0;right:0;top:13px;height:1px;background:#DED8C9}
.md-rail .mk{position:absolute;top:6px;width:2px;height:15px;background:#B4B2A6}
.md-rail .mk.c{background:#8A8D80}
.md-rail .mk.t{background:#B08A3E}
.md-rail .mk.fused{background:#14532D;width:3px;height:19px;top:4px}
.md-rail .tick{position:absolute;top:17px;font-family:ui-monospace,monospace;font-size:9px;color:#B4B2A6;transform:translateX(-50%)}
.md-lam-lb{display:flex;flex-wrap:wrap;gap:12px;font-size:10.5px;color:#6E7168;font-family:ui-monospace,monospace}
.md-lam-lb span{display:inline-flex;align-items:center;gap:5px}
.md-lam-lb i{width:8px;height:8px;border-radius:2px;background:#8A8D80;display:block}
.md-lam-lb i.t{background:#B08A3E}
.md-lam-lb i.f{background:#14532D}

/* 方案表 */
.md-tbl{width:100%;border-collapse:collapse;font-size:11.5px}
.md-tbl th{text-align:left;font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;color:#959889;
  font-weight:500;padding:0 10px 7px;border-bottom:1px solid #16191A}
.md-tbl td{padding:7px 10px;border-bottom:1px solid #F0EBE0;color:#41453F}
.md-tbl td.num{font-family:ui-monospace,monospace;font-variant-numeric:tabular-nums;color:#16191A}
.md-tbl tr:last-child td{border-bottom:0}
.md-notes{list-style:none;margin:8px 0 0}
.md-notes li{font-size:11.5px;color:#6E7168;line-height:1.7;padding-left:14px;position:relative}
.md-notes li::before{content:'';position:absolute;left:2px;top:8px;width:4px;height:4px;border-radius:50%;background:#C9C2B2}
.md-chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
.md-fcgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:#EAE5D8;border:1px solid #EAE5D8;border-radius:12px;overflow:hidden;margin-bottom:10px}
.md-fc{background:#fff;padding:10px 12px}
.md-fc small{display:block;font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;color:#8A8D80;margin-bottom:4px}
.md-fc b{font-size:15px;color:#16191A;font-weight:600;display:block;line-height:1.25}
.md-fc b s{text-decoration:none;font-family:ui-monospace,monospace;font-size:12px;color:#2F7A4F;margin-left:4px;font-weight:500}
.md-fc i{display:block;font-style:normal;font-size:10px;color:#959889;margin-top:2px}
.md-fc-score{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:11.5px;color:#575C55}
.md-fc-score b{font-weight:600;color:#41453F}
.md-fc-score span{background:#FBFAF6;border:1px solid #EAE5D8;border-radius:8px;padding:3px 8px;font-family:ui-monospace,monospace;font-size:11px}
.md-fc-score span.cum{background:#EDF3EA;border-color:#CBDEC7;color:#14532D}
@media(max-width:760px){.md-fcgrid{grid-template-columns:repeat(2,1fr)}}
.md-chip{font-size:10.5px;padding:3px 9px;border-radius:999px;border:1px solid #DED8C9;background:#FBFAF6;color:#575C55}
.md-chip b{font-family:ui-monospace,monospace;color:#16191A;font-weight:600}
.md-chip.warn{border-color:#E8D5AE;background:#FBF5E8;color:#92600A}
.md-chip.ok{border-color:#CBDEC7;background:#EDF3EA;color:#14532D}
.md-text{font-size:11.8px;color:#575C55;line-height:1.75}
.md-src{margin-top:6px;font-size:10.5px;color:#8A8D80;line-height:1.8;word-break:break-all}
.md-src a{color:#2F7A4F;text-decoration:none;border-bottom:1px solid #CBDEC7}
.md-foot{margin-top:12px;padding-top:10px;border-top:1px solid #EAE5D8;display:flex;align-items:center;
  justify-content:space-between;gap:12px;font-size:10.5px;color:#959889}
.md-nav{display:flex;gap:6px}
.md-nav button{border:1px solid #DED8C9;background:#fff;color:#41453F;border-radius:8px;padding:5px 11px;
  font-size:11px;cursor:pointer;font-family:inherit}
.md-nav button:hover{background:#EDF3EA}
@media(max-width:760px){
  .md-back{padding:0}
  .md-box{border-radius:0;min-height:100%;padding:18px 14px 14px}
  .md-kpis{grid-template-columns:repeat(2,1fr)}
  .md-grid{grid-template-columns:1fr}
  .md-row{grid-template-columns:38px 1fr 46px;row-gap:2px}
  .md-side{grid-column:2/-1;text-align:left}
  .md-head h3{font-size:20px}
}
`;

  const SIDE = ['主胜', '平局', '客胜'];
  const pct = (x, d) => (Number(x) * 100).toFixed(d === undefined ? 1 : d);
  const num = (x, d) => Number(x).toFixed(d === undefined ? 2 : d);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  let back = null, box = null, ctx = null, lastFocus = null;

  function inject() {
    if (document.getElementById('md-css')) return;
    const st = document.createElement('style');
    st.id = 'md-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function build() {
    if (back) return;
    back = document.createElement('div');
    back.className = 'md-back';
    back.hidden = true;
    back.id = 'mdBack';
    back.innerHTML = `
      <div class="md-box" role="dialog" aria-modal="true" aria-labelledby="mdTitle">
        <header class="md-head">
          <span class="md-logo-box"><img id="mdLogo" alt="联赛 logo"></span>
          <div>
            <div class="md-kicker"><i></i><span id="mdNo"></span><span id="mdLg"></span><span id="mdKo"></span></div>
            <h3 id="mdTitle"></h3>
          </div>
          <div class="md-head-r">
            <span class="md-pill gray" id="mdLevel"></span>
            <button class="md-x" id="mdClose" aria-label="关闭详情">×</button>
          </div>
        </header>
        <div class="md-kpis" id="mdKpis"></div>
        <div class="md-grid">
          <section class="md-card md-span2" id="mdForecastCard"><h4>综合预测结果</h4><div id="mdForecast"></div></section>
          <section class="md-card md-span2" id="mdSpfCard">
            <h4>胜平负 · 模型 vs 去水</h4>
            <div id="mdSpf"></div>
            <p class="md-legend">实心条＝模型概率 · 黑色细竖线＝去水概率 · 上方短横＝90% 置信区间</p>
          </section>
          <section class="md-card" id="mdGoalsCard"><h4>总进球分布</h4><div id="mdGoals"></div><div id="mdGoalsSub" class="md-legend"></div></section>
          <section class="md-card" id="mdScoreCard"><h4>比分概率 top 6</h4><div id="mdScores"></div><div id="mdScoreSub" class="md-legend"></div></section>
          <section class="md-card" id="mdRqCard"><h4>让球盘</h4><div id="mdRq"></div></section>
          <section class="md-card" id="mdLamCard"><h4>进球期望 λ 拆解</h4><div id="mdLam"></div><div id="mdLamSub" class="md-legend"></div></section>
          <section class="md-card md-span2" id="mdPlanCard"><h4>判定与购买方案</h4><div id="mdPlan"></div></section>
          <section class="md-card md-span2" id="mdInfoCard"><h4>情报与风险</h4><div id="mdInfo"></div></section>
        </div>
        <footer class="md-foot">
          <span>概率为模型推算值 · 不构成投注建议 · 未满 18 岁禁止购彩</span>
          <span class="md-nav" id="mdNav"></span>
        </footer>
      </div>`;
    document.body.appendChild(back);
    box = back.querySelector('.md-box');
    back.addEventListener('click', (e) => { if (e.target === back) close(); });
    back.querySelector('#mdClose').addEventListener('click', close);
  }

  function ciRow(label, p, dev, ci, odds, ev) {
    const ciHtml = ci && ci.length === 2
      ? `<i class="md-ci" style="left:${Math.max(0, ci[0] * 100)}%;width:${Math.max(1, (ci[1] - ci[0]) * 100)}%"></i>` : '';
    const devHtml = dev == null ? '' : `<i class="md-dev" style="left:${dev * 100}%"></i>`;
    const evTxt = ev == null ? '' : `${ev >= 0 ? '+' : '−'}${Math.abs(ev * 100).toFixed(1)}%`;
    const side = odds == null ? ''
      : `@${num(odds)} · EV <span class="${ev >= 0 ? 'pos' : 'neg'}">${evTxt}</span>`;
    return `<div class="md-row">
      <span class="md-lb">${label}</span>
      <div class="md-track"><i class="md-bar" style="width:${p * 100}%"></i>${devHtml}${ciHtml}</div>
      <span class="md-num">${pct(p)}<small>%</small></span>
      <span class="md-side">${side}</span>
    </div>`;
  }

  function render(m) {
    const lam = m.lam != null ? m.lam : m.lambdaTotal;
    const p = m.probs || {};
    const spf = m.spf || null;
    const rq = m.rq || null;
    const dev = (m.devigCmp && m.devigCmp.shin) || m.devig || null;
    const conf = m.confidence || null;
    const f = m.forecast || null;

    // 头部
    box.querySelector('#mdNo').textContent = m.no || '';
    box.querySelector('#mdLg').textContent = m.lg || '';
    box.querySelector('#mdKo').textContent = (m.kickoff || '').slice(5, 16);
    box.querySelector('#mdTitle').innerHTML = `${esc(m.home)}<span>vs</span>${esc(m.away)}`;
    const lv = m.recLevel || m.verdictLevel || '—';
    const lp = box.querySelector('#mdLevel');
    lp.textContent = lv;
    lp.className = 'md-pill ' + (/主推/.test(lv) ? 'dark' : /小注/.test(lv) ? '' : /回避/.test(lv) ? 'warn' : 'gray');
    const logoEl = box.querySelector('#mdLogo');
    if (logoEl) {
      logoEl.src = (window.LeagueLogo && window.LeagueLogo.url(m.lg)) || 'assets/logo.png';
      logoEl.alt = (m.lg || '联赛') + ' logo';
    }

    // KPI
    const k = m.blendK != null ? m.blendK : 0.35;
    const sig = m.sigma != null ? m.sigma : (m.sigmaParts ? (+(m.sigmaParts.market || 0) + +(m.sigmaParts.team || 0)).toFixed(3) : null);
    const kpi = [
      ['融合 λ', num(lam), `k=${num(k)}`],
      ['主 / 客 λ', `${num(m.lamH)} / ${num(m.lamA)}`, ''],
      ['σ', sig == null ? '—' : num(sig), m.sigmaParts ? `市 ${num(m.sigmaParts.market)}·队 ${num(m.sigmaParts.team)}` : ''],
      ['庄家数', (m.nBooks || '—'), m.devigCmp ? `Shin z ${num(m.devigCmp.z)}` : ''],
      ['单关', m.single ? '可投' : '关闭', (m.hc > 0 ? '+' : '') + (m.hc == null ? '—' : m.hc) + ' 让球'],
    ];
    box.querySelector('#mdKpis').innerHTML = kpi.map(([a, b, c]) =>
      `<div><small>${a}</small><b>${b}${c ? ` <s>${c}</s>` : ''}</b></div>`).join('');

    // 综合预测结果（胜平负 / 总进球 / 大小球 / 双方进球 / 比分分布）
    const fcCard = box.querySelector('#mdForecastCard');
    const fcBox = box.querySelector('#mdForecast');
    if (fcCard && fcBox) {
      if (f && f.spf) {
        const tiles = [
          ['胜平负', esc(f.spf), f.spfP != null ? pct(f.spfP) + '%' : '', f.spfSrc ? '方向来源：' + esc(f.spfSrc) : '模型'],
          ['总进球', esc(f.goals || '—') + ' 球', f.goalsP != null ? pct(f.goalsP) + '%' : '', f.ou ? esc(f.ou) + ' · ' + pct(f.ouP) + '%' : ''],
          ['双方进球', esc(f.btts || '—'), f.bttsP != null ? pct(f.bttsP) + '%' : '', ''],
          ['比分 top-5 累计', f.scoresCum != null ? pct(f.scoresCum) + '%' : '—', '', '只给分布，不给单值'],
        ];
        const scs = (f.scores || []).map((x) => `<span>${esc(x.s)} ${pct(x.p)}%</span>`).join('');
        fcBox.innerHTML = `<div class="md-fcgrid">${tiles.map(([lab, val, s, note]) =>
          `<div class="md-fc"><small>${lab}</small><b>${val}${s ? `<s>${s}</s>` : ''}</b>${note ? `<i>${note}</i>` : ''}</div>`).join('')}</div>`
          + `<div class="md-fc-score"><b>比分 top-5：</b>${scs}${f.scoresCum != null ? `<span class="cum">累计 ${pct(f.scoresCum)}%</span>` : ''}</div>`;
      } else {
        fcCard.style.display = 'none';
      }
    }

    // 胜平负
    const spfBox = box.querySelector('#mdSpf');
    const spfCard = box.querySelector('#mdSpfCard');
    if (spf && (p.H != null)) {
      spfCard.style.display = '';
      const rows = ['H', 'D', 'A'].map((key, i) => {
        const o = spf[i];
        const ev = o ? p[key] * o - 1 : null;
        const d = dev ? dev[i] : null;
        const c = conf && conf[i] ? conf[i] : null;
        return ciRow(SIDE[i], p[key], d, c, o, ev);
      }).join('');
      // 让球赔率行不在此处；补一行合计
      spfBox.innerHTML = rows;
    } else {
      spfCard.style.display = '';
      spfBox.innerHTML = `<p class="md-text">胜平负暂未开售，本场只有让球盘可参考（见下方让球盘）。</p>`;
    }

    // 总进球
    const goalsCard = box.querySelector('#mdGoalsCard');
    if (Array.isArray(m.buckets)) {
      const mx = Math.max.apply(null, m.buckets);
      const bars = m.buckets.map((b, i) =>
        `<div class="md-gcol${b === mx ? ' hi' : ''}"><span class="md-gv">${pct(b, 0)}%</span>
          <i style="height:${Math.max(3, Math.round((b / mx) * 96))}px"></i></div>`).join('');
      const xs = m.buckets.map((b, i) => `<span>${i === 7 ? '7+' : i}</span>`).join('');
      box.querySelector('#mdGoals').innerHTML = `<div class="md-plot">${bars}</div><div class="md-gx">${xs}</div>`;
      const iv = [['0-1', m.buckets[0] + m.buckets[1]], ['2-3', m.buckets[2] + m.buckets[3]],
        ['4-6', m.buckets[4] + m.buckets[5] + m.buckets[6]], ['7+', m.buckets[7]]].sort((a, b) => b[1] - a[1]);
      const bits = [];
      bits.push(`最可能区间 <b>${iv[0][0]} 球 ${pct(iv[0][1])}%</b>`);
      if (p.o25 != null) bits.push(`大 2.5 <b>${pct(p.o25)}%</b>`);
      if (p.btts != null) bits.push(`双方进球 <b>${pct(p.btts)}%</b>`);
      box.querySelector('#mdGoalsSub').innerHTML = bits.join(' · ');
    } else {
      goalsCard.style.display = 'none';
    }

    // 比分
    const scCard = box.querySelector('#mdScoreCard');
    const scores = (m.scores || []).map((x) => ({ s: x.s || `${x.h}-${x.a}`, p: x.p }));
    if (scores.length) {
      const mx = Math.max.apply(null, scores.map((x) => x.p));
      const top = scores.slice(0, 6);
      box.querySelector('#mdScores').innerHTML = top.map((x) =>
        `<div class="md-sc"><span class="s">${esc(x.s)}</span>
          <span class="b"><i style="width:${Math.max(2, (x.p / mx) * 100)}%"></i></span>
          <span class="p">${pct(x.p)}%</span></div>`).join('');
      const cum = top.reduce((s, x) => s + x.p, 0);
      box.querySelector('#mdScoreSub').innerHTML = `top 6 累计覆盖 <b>${pct(cum)}%</b> · 比分只给分布，不给单值`;
    } else {
      scCard.style.display = 'none';
    }

    // 让球
    const rqCard = box.querySelector('#mdRqCard');
    const rp = p.rq;
    if (rq && rp) {
      rqCard.style.display = '';
      const hc = m.hc;
      const labels = ['主', '平', '客'];
      const oddsTxt = rq.map((o, i) => `${labels[i]} @${num(o)} · EV ${(rp[i] * o - 1) >= 0 ? '+' : ''}${pct(rp[i] * o - 1)}%`).join('　');
      box.querySelector('#mdRq').innerHTML = `
        <div class="md-stack">
          <i class="h" style="width:${rp[0] * 100}%"></i>
          <i class="d" style="width:${rp[1] * 100}%"></i>
          <i class="a" style="width:${rp[2] * 100}%"></i>
        </div>
        <div class="md-stack-lb"><span>主 ${pct(rp[0])}%</span><span>平 ${pct(rp[1])}%</span><span>客 ${pct(rp[2])}%</span></div>
        <p class="md-legend" style="margin-top:9px">${hc > 0 ? '主队受让' : '主队让'} ${Math.abs(hc == null ? 0 : hc)} 球 · ${oddsTxt}</p>`;
    } else {
      rqCard.style.display = 'none';
    }

    // λ 标尺
    const cl = m.consLambda, tl = m.teamLambda;
    if (lam != null) {
      const lo = 1.4, hi = Math.max(4.6, lam + 0.6, (cl || 0) + 0.4, (tl || 0) + 0.4);
      const pos = (v) => Math.min(100, Math.max(0, ((v - lo) / (hi - lo)) * 100));
      const mk = (v, cls, lb) => `<span class="mk ${cls}" style="left:${pos(v)}%" title="${lb}"></span>`;
      let ticks = '';
      for (let v = 1.5; v <= hi; v += 0.5) ticks += `<span class="tick" style="left:${pos(v)}%">${v.toFixed(1)}</span>`;
      const legend = [];
      if (cl) legend.push(`<span><i class="c"></i>共识 ${num(cl)}</span>`);
      if (tl) legend.push(`<span><i class="t"></i>独立 ${num(tl)}</span>`);
      legend.push(`<span><i class="f"></i>融合 ${num(lam)}</span>`);
      box.querySelector('#mdLam').innerHTML = `<div class="md-rail"><span class="line"></span>
        ${cl ? mk(cl, 'c', '共识 λ ' + num(cl)) : ''}
        ${tl ? mk(tl, 't', '独立 λ ' + num(tl)) : ''}
        ${mk(lam, 'fused', '融合 λ ' + num(lam))}
        ${ticks}</div>
        <div class="md-lam-lb">${legend.join('')}</div>`;
      const parts = [];
      if (m.note) parts.push(esc(m.note));
      if (m.blendCapped) parts.push('位移触发封顶');
      if (m.degraded) parts.push('独立层缺失（降级）');
      box.querySelector('#mdLamSub').innerHTML = parts.join(' · ');
    } else {
      box.querySelector('#mdLamCard').style.display = 'none';
    }

    // 判定与方案
    const plan = [];
    const vLevel = m.verdictLevel || '', vPick = m.verdictPick || '', vReason = m.verdictReason || '';
    plan.push(`<div class="md-chips">
      <span class="md-chip ${/回避/.test(vLevel) ? 'warn' : /关注/.test(vLevel) ? 'ok' : ''}">判定 <b>${esc(vLevel || '—')}</b></span>
      <span class="md-chip">选项 <b>${esc(vPick || '—')}</b></span>
      <span class="md-chip ${m.recLevel && /观察|不参与/.test(m.recLevel) ? '' : 'ok'}">方案 <b>${esc(m.recLevel || '—')}</b></span>
      ${m.single ? '<span class="md-chip ok">单关开放</span>' : '<span class="md-chip warn">单关关闭 · 仅串关腿</span>'}
    </div>`);
    if (vReason) plan.push(`<p class="md-text">${esc(vReason)}</p>`);
    const plays = (m.plays || []);
    if (plays.length) {
      plan.push(`<table class="md-tbl" style="margin-top:10px"><thead><tr>
        <th>玩法</th><th>选项</th><th>赔率</th><th>模型</th><th>隐含</th><th>EV</th></tr></thead><tbody>
        ${plays.map((x) => {
          const ev = x.ev != null ? x.ev : (x.p * x.odds - 1);
          return `<tr><td>${esc(x.play || '')}</td><td>${esc(x.pickLabel || x.pick || '')}</td>
            <td class="num">${x.odds ? num(x.odds) : '—'}</td>
            <td class="num">${x.p != null ? pct(x.p) + '%' : '—'}</td>
            <td class="num">${x.impl != null ? pct(x.impl) + '%' : '—'}</td>
            <td class="num">${ev != null ? (ev >= 0 ? '+' : '') + pct(ev) + '%' : '—'}</td></tr>`;
        }).join('')}</tbody></table>`);
    }
    const notes = m.recNotes || [];
    if (notes.length) plan.push(`<ul class="md-notes">${notes.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`);
    if (!plays.length && m.recSummary) plan.push(`<p class="md-text" style="margin-top:6px">${esc(m.recSummary)}</p>`);
    box.querySelector('#mdPlan').innerHTML = plan.join('');

    // 情报与风险
    const info = [];
    const chips = [];
    const inj = m.injuryAdj || {};
    if (inj.home || inj.away) chips.push(`<span class="md-chip">伤停 λ 修正 <b>${(inj.home > 0 ? '+' : '') + num(inj.home)} / ${(inj.away > 0 ? '+' : '') + num(inj.away)}</b></span>`);
    if (m.discipline) {
      const d = m.discipline;
      if (d.pRedH != null) chips.push(`<span class="md-chip ${d.pRedH > .12 || d.pRedA > .12 ? 'warn' : ''}">P(红) <b>${pct(d.pRedH)}% / ${pct(d.pRedA)}%</b></span>`);
      if (d.refName) chips.push(`<span class="md-chip">裁判 <b>${esc(d.refName)}</b></span>`);
      if (d.friction != null) chips.push(`<span class="md-chip">摩擦 <b>${d.friction}</b></span>`);
    }
    if (m.fatigue) chips.push(`<span class="md-chip">休息 <b>${num(m.fatigue.restH, 0)} / ${num(m.fatigue.restA, 0)}</b> 天</span>`);
    const mv = m.movement;
    if (mv && mv.absMax != null) chips.push(`<span class="md-chip ${mv.moved ? 'warn' : ''}">盘口位移 <b>${mv.side} ${pct(mv.absMax)}pp</b>${mv.moved ? ' 触发' : ''}</span>`);
    if (chips.length) info.push(`<div class="md-chips">${chips.join('')}</div>`);
    const news = m.news || {};
    if (news.note) info.push(`<p class="md-text">${esc(news.note)}${news.verified ? '' : ' <span style="color:#92600A">（未双源核实）</span>'}</p>`);
    const srcs = (news.sources || []).filter(Boolean);
    if (srcs.length) {
      info.push(`<p class="md-src">来源：${srcs.slice(0, 4).map((u) => {
        let host = u;
        try { host = new URL(u).hostname.replace(/^www\./, ''); } catch (e) {}
        return `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(host)}</a>`;
      }).join(' · ')}</p>`);
    }
    box.querySelector('#mdInfoCard').style.display = chips.length || news.note ? '' : 'none';
    box.querySelector('#mdInfo').innerHTML = info.join('');

    // 上一场 / 下一场
    const nav = box.querySelector('#mdNav');
    if (ctx && Array.isArray(ctx.list) && ctx.list.length > 1) {
      const i = ctx.index;
      nav.innerHTML = `<button id="mdPrev">← 上一场</button><button id="mdNext">下一场 →</button>`;
      nav.querySelector('#mdPrev').onclick = () => open(ctx.list[(i - 1 + ctx.list.length) % ctx.list.length], { list: ctx.list, index: (i - 1 + ctx.list.length) % ctx.list.length });
      nav.querySelector('#mdNext').onclick = () => open(ctx.list[(i + 1) % ctx.list.length], { list: ctx.list, index: (i + 1) % ctx.list.length });
    } else {
      nav.innerHTML = '';
    }
  }

  function open(match, c) {
    if (!match) return;
    inject();
    build();
    ctx = c || null;
    lastFocus = document.activeElement;
    render(match);
    back.hidden = false;
    document.body.style.overflow = 'hidden';
    box.scrollTop = 0;
    back.scrollTop = 0;
    const x = back.querySelector('#mdClose');
    if (x) x.focus({ preventScroll: true });
  }

  function close() {
    if (!back) return;
    back.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  document.addEventListener('keydown', (e) => {
    if (!back || back.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    if (e.key === 'ArrowLeft' && ctx && ctx.list) {
      e.preventDefault();
      const i = (ctx.index - 1 + ctx.list.length) % ctx.list.length;
      open(ctx.list[i], { list: ctx.list, index: i });
    }
    if (e.key === 'ArrowRight' && ctx && ctx.list) {
      e.preventDefault();
      const i = (ctx.index + 1) % ctx.list.length;
      open(ctx.list[i], { list: ctx.list, index: i });
    }
  });

  window.MatchDetail = { open, close };
})();