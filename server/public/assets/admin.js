/* 后台控制台：数据加载 + 自绘 SVG 图表 + 视图切换 */
(function () {
  const $ = (id) => document.getElementById(id);
  const money = (n) => '¥' + Number(n || 0).toFixed(2);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = (ts) => (ts ? JC.fmtTime(ts) : '—');
  const dayLabel = (d) => String(d || '').slice(5);

  const S = { ov: null, data: null, users: null, orders: null, audit: null, view: 'overview', q: '', denied: false };

  /* ---------- 图表 ---------- */

  // 面积折线图
  function areaChart(series, opt) {
    const o = opt || {};
    const W = 560, H = 196, PL = 42, PR = 10, PT = 14, PB = 26;
    const iw = W - PL - PR, ih = H - PT - PB;
    const vals = series.map((x) => x.revenue);
    const max = Math.max(1, ...vals);
    const stepX = series.length > 1 ? iw / (series.length - 1) : iw;
    const px = (i) => PL + i * stepX;
    const py = (v) => PT + ih - (v / max) * ih;

    let grid = '';
    const total14 = vals.reduce((a, b) => a + b, 0);
    if (total14 > 0) {
      for (let i = 0; i <= 4; i++) {
        const y = PT + (ih / 4) * i;
        const v = (max * (4 - i) / 4).toFixed(max < 10 ? 1 : 0);
        grid += `<line class="gl" x1="${PL}" y1="${y}" x2="${W - PR}" y2="${y}"/>`
          + `<text class="ax" x="${PL - 7}" y="${y + 3}" text-anchor="end">${v}</text>`;
      }
    } else {
      grid = `<line class="gl" x1="${PL}" y1="${PT + ih}" x2="${W - PR}" y2="${PT + ih}"/>`;
    }
    const pts = series.map((x, i) => [px(i), py(x.revenue)]);
    const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    const area = line + ` L ${px(series.length - 1).toFixed(1)} ${PT + ih} L ${PL} ${PT + ih} Z`;
    const dots = pts.map((p, i) => {
      const s = series[i];
      return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.6" fill="#0B1020" stroke="#6E9BFF" stroke-width="2">
        <title>${s.d} · ${money(s.revenue)} · ${s.orders} 单</title></circle>`;
    }).join('');
    const xs = series.map((x, i) => (i % 3 === 0 || i === series.length - 1)
      ? `<text class="ax" x="${px(i)}" y="${H - 7}" text-anchor="middle">${dayLabel(x.d)}</text>` : '').join('');
    const total = vals.reduce((a, b) => a + b, 0);
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="近14天收入">
      <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4F7CFF" stop-opacity=".38"/>
        <stop offset="100%" stop-color="#4F7CFF" stop-opacity="0"/>
      </linearGradient></defs>
      ${grid}
      <path d="${area}" fill="url(#ag)"/>
      <path d="${line}" fill="none" stroke="#6E9BFF" stroke-width="2" stroke-linejoin="round"/>
      ${dots}${xs}
      <text class="ax" x="${W - PR}" y="${PT + 9}" text-anchor="end" fill="#8B95AD">合计 ${money(total)}</text>
    </svg>`;
  }

  // 环形图
  function donut(parts, size, centerLabel) {
    const total = parts.reduce((s, p) => s + p.value, 0);
    const R = 62, C = 2 * Math.PI * R, cx = 84, cy = 84;
    let off = 0;
    const arcs = parts.map((p) => {
      const frac = total > 0 ? p.value / total : 0;
      const len = frac * C;
      const el = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${p.color}" stroke-width="20"
        stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}"
        transform="rotate(-90 ${cx} ${cy})" stroke-linecap="butt"><title>${p.label} ${pct(p.value, total)}</title></circle>`;
      off += len;
      return el;
    }).join('');
    const legend = parts.map((p) => `<div class="lg"><i style="background:${p.color}"></i>
      <span>${p.label}</span><b>${pct(p.value, total)}</b><em>${money(p.value)}</em></div>`).join('');
    return `<div class="donut-wrap">
      <svg viewBox="0 0 168 168" class="donut" role="img">
        <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="20"/>
        ${arcs}
        <text x="${cx}" y="${cy - 3}" text-anchor="middle" fill="#E9EDF6" font-size="17" font-weight="700" font-family="inherit">${centerLabel}</text>
        <text x="${cx}" y="${cy + 16}" text-anchor="middle" fill="#5D6780" font-size="9.5" font-family="monospace">TOTAL</text>
      </svg>
      <div class="dn-legend">${legend}</div>
    </div>`;
  }
  function pct(v, total) { return total > 0 ? (v / total * 100).toFixed(1) + '%' : '0%'; }

  // 横向条（分布）
  function hbars(entries, colors) {
    const max = Math.max(1, ...entries.map((e) => e.n));
    return `<div class="lvs">${entries.map((e, i) => `
      <div class="lv"><span>${esc(e.k)}</span>
        <span class="b"><i style="width:${(e.n / max * 100).toFixed(1)}%;background:${(colors && colors[i]) || 'linear-gradient(90deg,#4F7CFF,#9B5BFF)'}"></i></span>
        <span class="n">${e.n}</span></div>`).join('')}</div>`;
  }

  // 纵向柱（直方图）
  function vbars(hist) {
    const W = 520, H = 170, PL = 30, PB = 26, PT = 18;
    const iw = W - PL - 10, ih = H - PT - PB;
    const max = Math.max(1, ...hist.map((h) => h.n));
    const bw = iw / hist.length;
    const bars = hist.map((h, i) => {
      const hh = (h.n / max) * ih;
      const x = PL + i * bw + bw * 0.16;
      const w = bw * 0.68;
      const y = PT + ih - hh;
      return `<rect x="${x}" y="${y}" width="${w}" height="${Math.max(2, hh)}" rx="3" fill="url(#vg)">
        <title>${h.lo}–${h.hi == null ? '∞' : h.hi} 球：${h.n} 场</title></rect>
        <text class="ax" x="${x + w / 2}" y="${Math.max(11, y - 5)}" text-anchor="middle">${h.n}</text>
        <text class="ax" x="${x + w / 2}" y="${H - 8}" text-anchor="middle">${h.lo}${h.hi == null ? '+' : ''}</text>`;
    }).join('');
    return `<svg viewBox="0 0 ${W} ${H}"><defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#9B5BFF"/><stop offset="100%" stop-color="#4F7CFF"/></linearGradient></defs>
      <line class="gl" x1="${PL}" y1="${PT + ih}" x2="${W - 10}" y2="${PT + ih}"/>${bars}</svg>`;
  }

  /* ---------- 渲染 ---------- */

  function renderKpis(ov) {
    const d = [
      { k: '累计收入', v: money(ov.revenue.total), s: '已支付订单合计', ic: 'b', p: 'M4 17l6-6 4 4 6-8', t: '总览' },
      { k: '今日收入', v: money(ov.revenue.today), s: '按北京时间当日', ic: 'g', p: 'M12 3v18M7 8h7a3 3 0 0 1 0 6H8', t: '总览' },
      { k: '有效会员', v: ov.users.subActive + '<small>/ ' + ov.users.total + '</small>', s: '近 7 天新增 ' + ov.users.new7d, ic: 'v', p: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6', t: '用户' },
      { k: '已付 / 订单', v: ov.orders.paid + '<small>/ ' + ov.orders.total + '</small>', s: '支付转化 ' + ov.orders.conversion + '%', ic: 'a', p: 'M6 3h12a1 1 0 0 1 1 1v17l-3-2-2 2-2-2-2 2-2-2-3 2V4a1 1 0 0 1 1-1z', t: '订单' },
    ];
    $('kpis').innerHTML = d.map((x) => `
      <div class="kpi"><div class="kpi-row">
        <span class="ico ${x.ic}"><svg viewBox="0 0 24 24"><path d="${x.p}"/></svg></span>
        <span class="d">${x.s}</span></div>
        <b>${x.v}</b><span>${x.k}</span></div>`).join('');
    $('bUsers').textContent = ov.users.total;
    $('bOrders').textContent = ov.orders.total;
    $('who').textContent = ov.me;
  }

  function renderOverview(ov, data) {
    renderKpis(ov);
    $('chartRev').innerHTML = ov.revenue.total > 0 || ov.series.some((x) => x.revenue > 0)
      ? areaChart(ov.series)
      : areaChart(ov.series) + '<p class="card-sub">暂无已支付订单，曲线为 0 基线；接入支付宝后自动出量。</p>';

    const by = ov.revenue.byPlan || { sub: 0, pdf: 0 };
    const planTotal = by.sub + by.pdf;
    $('chartPlan').innerHTML = donut([
      { label: '会员订阅', value: by.sub, color: '#4F7CFF' },
      { label: '报告下载', value: by.pdf, color: '#9B5BFF' },
    ], 168, planTotal > 0 ? money(planTotal) : '¥0');

    if (data && data.levels) {
      const order = ['主推', '小注', '关注', '观察', '观望', '回避', '中性'];
      const colors = ['#35D399', '#4FE0AC', '#4F7CFF', '#8B95AD', '#6E7994', '#FF6B81', '#5D6780'];
      const entries = order.filter((k) => data.levels[k]).map((k) => ({ k, n: data.levels[k] }));
      Object.keys(data.levels).forEach((k) => { if (!order.includes(k)) entries.push({ k, n: data.levels[k] }); });
      $('chartLevels').innerHTML = entries.length ? hbars(entries, colors) : '<div class="empty">当期无数据</div>';
    }

    const logs = (ov.audit || []).slice(0, 8);
    $('miniAudit').innerHTML = logs.length ? logs.map(logRow).join('') : '<div class="empty">暂无事件</div>';
  }

  function logRow(a) {
    return `<div class="log"><span class="t">${fmt(a.t).slice(5)}</span>
      <span class="ty">${esc(a.type)}</span>
      <span class="w">${esc(a.who || '—')}${a.meta ? ' · ' + esc(a.meta) : ''}</span></div>`;
  }

  function renderUsers(list) {
    const q = S.q.toLowerCase();
    const rows = list.filter((u) => !q || u.email.toLowerCase().includes(q));
    $('usersHint').textContent = rows.length + ' 个账号' + (q ? '（筛选：' + q + '）' : '');
    $('tbUsers').innerHTML = rows.length ? rows.map((u) => `<tr>
      <td class="em">${esc(u.email)}${u.isAdmin ? ' <span class="pill blue">ADMIN</span>' : ''}</td>
      <td class="num">${fmt(u.createdAt).slice(0, 10)}</td>
      <td class="num">${u.lastLogin ? fmt(u.lastLogin) : '—'}</td>
      <td>${u.subActive ? '<span class="pill ok">有效 ' + JC.daysLeft(u.subUntil) + ' 天</span>' : '<span class="pill">未开通</span>'}</td>
      <td class="num">${u.pdfCredits}</td>
      <td class="num">${u.paid}/${u.orders}</td>
      <td class="num">${money(u.paidSum)}</td>
      <td>${u.banned ? '<span class="pill bad">已封禁</span>' : '<span class="pill ok">正常</span>'}</td></tr>`).join('')
      : '<tr><td colspan="8" class="empty">没有匹配的账号</td></tr>';
  }

  function renderOrders(list) {
    const q = S.q.toLowerCase();
    const rows = list.filter((o) => !q || o.id.toLowerCase().includes(q) || String(o.email || '').toLowerCase().includes(q));
    const paidSum = rows.filter((o) => o.status === 'paid').reduce((s, o) => s + Number(o.amount || 0), 0);
    $('ordersHint').textContent = rows.length + ' 单 · 已付合计 ' + money(paidSum);
    const ST = { paid: ['ok', '已支付'], created: ['warn', '待支付'], closed: ['', '已关闭'], refunded: ['bad', '已退款'] };
    $('tbOrders').innerHTML = rows.length ? rows.map((o) => {
      const st = ST[o.status] || ['', o.status];
      return `<tr><td class="num">${esc(o.id)}</td><td>${esc(o.email || '—')}</td>
        <td>${o.plan === 'sub' ? '会员 30 天' : '报告下载'}</td>
        <td class="num">${money(o.amount)}</td>
        <td><span class="pill ${st[0]}">${st[1]}</span></td>
        <td class="num">${fmt(o.createdAt)}</td>
        <td class="num">${o.paidAt ? fmt(o.paidAt) : '—'}</td></tr>`;
    }).join('') : '<tr><td colspan="7" class="empty">暂无订单</td></tr>';
  }

  function renderData(d) {
    $('dataKpis').innerHTML = [
      { k: '在售场次', v: d.n + '<small>场</small>', s: '竞彩 ' + d.n + ' · 传足 ' + d.nSfc, ic: 'b' },
      { k: '开放单关', v: d.singleCount + '<small>场</small>', s: d.singleCount ? '可单场投注' : '单关全关', ic: 'a' },
      { k: '数据快照', v: (d.snapshot || '—').slice(5, 16), s: '模型 ' + String(d.model || '').slice(0, 18), ic: 'v' },
      { k: '平均 λ', v: Number(d.lam.avg || 0).toFixed(2), s: '区间 ' + d.lam.min + '–' + d.lam.max, ic: 'g' },
    ].map((x) => `<div class="kpi"><div class="kpi-row">
        <span class="ico ${x.ic}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/></svg></span>
        <span class="d">${esc(x.s)}</span></div><b>${x.v}</b><span>${x.k}</span></div>`).join('');

    $('chartLam').innerHTML = d.lam.hist.some((h) => h.n) ? vbars(d.lam.hist) : '<div class="empty">当期无 λ 数据</div>';
    $('lamSub').textContent = `场均 ${d.lam.avg} 球 · 最低 ${d.lam.min} · 最高 ${d.lam.max} · 抽水 ${(d.margin * 100).toFixed(1)}%`;

    const vorder = ['主推', '小注', '关注', '观察', '观望', '回避', '中性'];
    const ventries = vorder.filter((k) => d.verdicts[k]).map((k) => ({ k, n: d.verdicts[k] }));
    $('chartVerdict').innerHTML = ventries.length
      ? hbars(ventries, ['#35D399', '#4FE0AC', '#4F7CFF', '#8B95AD', '#6E7994', '#FF6B81', '#5D6780'])
        + `<p class="card-sub">共 ${d.n} 场：${ventries.map((v) => v.k + ' ' + v.n).join(' · ')}</p>`
      : '<div class="empty">当期无判定数据</div>';

    $('rowsHint').textContent = d.n + ' 场 · ' + (d.snapshot || '');
    $('tbData').innerHTML = (d.rows || []).map((m) => `<tr>
      <td class="num">${esc(m.no)}</td><td>${esc(m.lg)}</td>
      <td class="em">${esc(m.home)} vs ${esc(m.away)}</td>
      <td class="num">${String(m.kickoff || '').slice(5, 16)}</td>
      <td class="num">${m.hc > 0 ? '+' : ''}${m.hc == null ? '—' : m.hc}</td>
      <td class="num">${Number(m.lam || 0).toFixed(2)}</td>
      <td class="num">${(m.H * 100).toFixed(0)}/${(m.D * 100).toFixed(0)}/${(m.A * 100).toFixed(0)}</td>
      <td><span class="pill ${/主推|小注/.test(m.level) ? 'ok' : /回避/.test(m.level) ? 'bad' : ''}">${esc(m.level)}</span></td>
      <td>${esc(m.plan)}</td></tr>`).join('') || '<tr><td colspan="9" class="empty">暂无数据</td></tr>';
  }

  function renderAudit(list) {
    $('auditHint').textContent = '最近 ' + list.length + ' 条';
    $('auditList').innerHTML = list.length ? list.map(logRow).join('') : '<div class="empty">暂无日志</div>';
  }

  /* ---------- 加载 ---------- */

  async function loadOverview() {
    const r = await JC.api('/api/admin/overview');
    if (r.status === 403) return denied();
    if (r.status === 401) { location.href = '/login.html?next=admin'; return; }
    if (!r.ok) return;
    S.ov = r.data;
    if (!S.data) await loadData();
    renderOverview(S.ov, S.data);
  }
  async function loadData() {
    const r = await JC.api('/api/admin/data');
    if (!r.ok) return;
    S.data = r.data.data;
    renderData(S.data);
  }
  async function loadUsers() {
    const r = await JC.api('/api/admin/users');
    if (!r.ok) return;
    S.users = r.data.users;
    renderUsers(S.users);
  }
  async function loadOrders(status) {
    const r = await JC.api('/api/admin/orders' + (status ? '?status=' + encodeURIComponent(status) : ''));
    if (!r.ok) return;
    S.orders = r.data.orders;
    renderOrders(S.orders);
  }
  async function loadAudit() {
    const r = await JC.api('/api/admin/audit?limit=120');
    if (!r.ok) return;
    S.audit = r.data.audit;
    renderAudit(S.audit);
  }

  function denied() {
    S.denied = true;
    document.querySelectorAll('.view').forEach((n) => n.classList.add('hide'));
    $('v-denied').classList.remove('hide');
    $('pageTitle').textContent = '无权限';
    $('pageSub').textContent = '该页面只对管理员开放。';
    $('crumb').textContent = 'Admin · Denied';
    JC.api('/api/me').then((r) => { if (r.ok) $('deniedEmail').textContent = r.data.user.email; });
  }

  /* ---------- 路由 ---------- */

  const TITLES = {
    overview: ['总览', '收入、用户与当期数据的一屏概览。', 'Dashboard · Overview'],
    users: ['用户', '账号、会员状态与付费情况。', 'Dashboard · Users'],
    orders: ['订单', '会员与报告的全部订单流水。', 'Dashboard · Orders'],
    data: ['数据快照', '当期场次、λ 分布与判定结论。', 'Data · Snapshot'],
    audit: ['审计日志', '登录、下单、下载与拦截记录。', 'Data · Audit'],
  };

  async function show(view) {
    if (S.denied) return;
    if (!TITLES[view]) view = 'overview';
    S.view = view;
    document.querySelectorAll('.view').forEach((n) => n.classList.toggle('hide', n.id !== 'v-' + view));
    document.querySelectorAll('.nav-i').forEach((n) => n.classList.toggle('on', n.dataset.view === view));
    const t = TITLES[view];
    $('pageTitle').textContent = t[0];
    $('pageSub').textContent = t[1];
    $('crumb').textContent = t[2];
    if (view === 'overview' && !S.ov) await loadOverview();
    if (view === 'users' && !S.users) await loadUsers();
    if (view === 'orders' && !S.orders) await loadOrders('');
    if (view === 'data' && !S.data) await loadData();
    if (view === 'audit' && !S.audit) await loadAudit();
    if (location.hash !== '#' + view) history.replaceState(null, '', '#' + view);
  }

  $('nav').addEventListener('click', (e) => {
    const a = e.target.closest('.nav-i');
    if (a) show(a.dataset.view);
  });
  document.querySelectorAll('.card-h .link').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault(); show('audit');
  }));
  $('orderChips').addEventListener('click', (e) => {
    const c = e.target.closest('.chip');
    if (!c) return;
    $('orderChips').querySelectorAll('.chip').forEach((n) => n.classList.toggle('on', n === c));
    loadOrders(c.dataset.st);
  });
  $('q').addEventListener('input', (e) => {
    S.q = e.target.value.trim();
    if (S.view === 'users' && S.users) renderUsers(S.users);
    if (S.view === 'orders' && S.orders) renderOrders(S.orders);
    if (S.q && S.view !== 'users' && S.view !== 'orders') show('users');
  });
  $('refresh').addEventListener('click', async () => {
    const b = $('refresh');
    b.style.opacity = '.6';
    S.users = S.orders = S.audit = S.data = null;
    await loadOverview();
    if (S.view === 'users') await loadUsers();
    if (S.view === 'orders') await loadOrders('');
    if (S.view === 'audit') await loadAudit();
    await loadData();
    b.style.opacity = '';
  });
  $('logout').addEventListener('click', async () => {
    await JC.api('/api/logout', { method: 'POST' });
    location.href = '/';
  });

  (async function boot() {
    const me = await JC.api('/api/me');
    if (me.status === 401) { location.href = '/login.html?next=admin'; return; }
    if (me.ok) $('who').textContent = me.data.user.email;
    const r = await JC.api('/api/admin/overview');
    if (r.status === 403) return denied();
    if (!r.ok) return;
    S.ov = r.data;
    await loadData();
    renderOverview(S.ov, S.data);
    show((location.hash || '#overview').slice(1));
  })();
})();