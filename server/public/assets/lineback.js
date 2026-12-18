/* 线性回溯：本期各队近 10 场赛前各大机构欧赔 K 线（纯 SVG 自绘，无外部依赖） */
(function () {
  'use strict';
  var state = { data: null, orders: [], idx: 0, teamId: null, market: 'h', selMatch: 9 };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function fmt(x) { return (Math.round(x * 100) / 100).toFixed(2); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  var MK = { h: 0, d: 1, a: 2 };
  var MKNAME = { h: '主胜', d: '平局', a: '客胜' };

  function team(id) { return state.data.teams[String(id)] || null; }

  /* ---------- 初始化 ---------- */
  function init(data) {
    if (!data || !data.orders || !data.teams) return;
    var root = document.getElementById('lbPanel');
    if (!root) return;
    state.data = data;
    state.orders = data.orders;
    if (data.meta && data.meta.updated) {
      var u = document.getElementById('lbUpdated');
      if (u) u.textContent = '数据更新 ' + data.meta.updated + ' · ' + (data.meta.source || '');
    }
    var sel = document.getElementById('lbMatch');
    if (sel) {
      var groups = {};
      state.orders.forEach(function (o, i) {
        var g = String(o.no || '').slice(0, 2) || '其他';
        (groups[g] = groups[g] || []).push({ o: o, i: i });
      });
      var html = '';
      Object.keys(groups).forEach(function (g) {
        html += '<optgroup label="' + esc(g) + '（' + groups[g].length + ' 场）">';
        groups[g].forEach(function (it) {
          html += '<option value="' + it.i + '">' + esc(it.o.no) + ' ' + esc(it.o.home) + ' vs ' + esc(it.o.away) + '（' + esc(it.o.lg) + '）</option>';
        });
        html += '</optgroup>';
      });
      sel.innerHTML = html;
      sel.value = '0';
      sel.onchange = function () { state.idx = +sel.value; renderTeamButtons(); };
    }
    var seg = document.getElementById('lbMarket');
    if (seg) {
      seg.querySelectorAll('button').forEach(function (b) {
        b.onclick = function () {
          state.market = b.getAttribute('data-m');
          seg.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
          renderChart();
        };
      });
    }
    state.idx = 0;
    renderTeamButtons();
  }

  /* ---------- 场次 -> 主客队按钮 ---------- */
  function renderTeamButtons() {
    var o = state.orders[state.idx];
    var wrap = document.getElementById('lbTeams');
    if (!wrap || !o) return;
    var btns = [
      { id: o.hid, label: '主 · ' + o.home },
      { id: o.aid, label: '客 · ' + o.away }
    ];
    wrap.innerHTML = btns.map(function (b) {
      return '<button class="lb-tbtn" data-id="' + esc(b.id) + '">' + esc(b.label) + '</button>';
    }).join('');
    wrap.querySelectorAll('button').forEach(function (b) {
      b.onclick = function () {
        state.teamId = b.getAttribute('data-id');
        wrap.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
        renderChart();
      };
    });
    state.teamId = o.hid;
    wrap.querySelectorAll('button').forEach(function (x, i) { x.classList.toggle('on', i === 0); });
    renderChart();
  }

  /* ---------- K 线 ---------- */
  function renderChart() {
    var t = team(state.teamId);
    var box = document.getElementById('lbChart');
    if (!box) return;
    if (!t || !t.matches || !t.matches.length) {
      box.innerHTML = '<div class="lb-empty">该球队暂无足够的近 10 场机构赔率数据（可能因悬殊场过滤后样本不足）。</div>';
      document.getElementById('lbMatches').innerHTML = '';
      document.getElementById('lbBooks').innerHTML = '';
      return;
    }
    var o = state.orders[state.idx];
    var m = t.matches;
    var mi = MK[state.market];
    var key = state.market;
    var vals = [];
    m.forEach(function (x) { var a = x.ohlc[key]; vals.push(a[0], a[1], a[2], a[3]); });
    var vmin = Math.min.apply(null, vals), vmax = Math.max.apply(null, vals);
    if (vmax - vmin < 0.15) { vmax += 0.1; vmin = Math.max(1.01, vmin - 0.1); }
    var padV = (vmax - vmin) * 0.08;
    vmin = Math.max(1.01, vmin - padV); vmax = vmax + padV;

    var W = 840, H = 330, PL = 52, PR = 18, PT = 16, PB = 56;
    var cw = (W - PL - PR) / m.length;
    var y = function (v) { return PT + (vmax - v) / (vmax - vmin) * (H - PT - PB); };

    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="lb-svg" preserveAspectRatio="xMidYMid meet">';
    // grid
    var ticks = 4;
    for (var g = 0; g <= ticks; g++) {
      var tv = vmin + (vmax - vmin) * g / ticks;
      var yy = y(tv);
      svg += '<line x1="' + PL + '" y1="' + yy.toFixed(1) + '" x2="' + (W - PR) + '" y2="' + yy.toFixed(1) + '" stroke="#E8E2D6" stroke-width="1"' + (g === 0 ? '' : ' stroke-dasharray="3 4"') + '/>';
      svg += '<text x="' + (PL - 7) + '" y="' + (yy + 3.5).toFixed(1) + '" text-anchor="end" class="lb-axis">' + tv.toFixed(2) + '</text>';
    }
    // candles
    m.forEach(function (x, i) {
      var a = x.ohlc[key];
      var oo = a[0], hi = a[1], lo = a[2], cc = a[3];
      var cx = PL + (i + 0.5) * cw;
      var bw = Math.min(34, cw * 0.52);
      var up = cc > oo, down = cc < oo;
      var col = up ? '#C13B2E' : (down ? '#2FA36B' : '#8A93A0');
      var yTop = y(Math.max(oo, cc)), yBot = y(Math.min(oo, cc));
      var bh = Math.max(1.5, yBot - yTop);
      svg += '<g class="lb-candle" data-i="' + i + '" style="cursor:pointer">';
      svg += '<rect x="' + (cx - cw / 2).toFixed(1) + '" y="' + PT + '" width="' + cw.toFixed(1) + '" height="' + (H - PT - PB) + '" fill="' + (i === state.selMatch ? '#F3EFE5' : 'transparent') + '"/>';
      svg += '<line x1="' + cx.toFixed(1) + '" y1="' + y(hi).toFixed(1) + '" x2="' + cx.toFixed(1) + '" y2="' + y(lo).toFixed(1) + '" stroke="' + col + '" stroke-width="1.6"/>';
      svg += '<rect x="' + (cx - bw / 2).toFixed(1) + '" y="' + yTop.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + bh.toFixed(1) + '" fill="' + col + '" rx="1.5"/>';
      svg += '<text x="' + cx.toFixed(1) + '" y="' + (H - PB + 15) + '" text-anchor="middle" class="lb-axis">' + esc(x.date.slice(5)) + '</text>';
      svg += '<text x="' + cx.toFixed(1) + '" y="' + (H - PB + 29) + '" text-anchor="middle" class="lb-res lb-' + esc(x.res) + '">' + (x.res === 'W' ? '胜' : x.res === 'D' ? '平' : '负') + ' ' + esc(x.isHome ? '主' : '客') + '</text>';
      svg += '<text x="' + cx.toFixed(1) + '" y="' + (H - PB + 43) + '" text-anchor="middle" class="lb-axis" style="font-size:9px">' + esc((x.opp || '').slice(0, 6)) + '</text>';
      svg += '</g>';
    });
    // top label
    svg += '<text x="' + PL + '" y="' + (PT - 3) + '" class="lb-axis">' + MKNAME[key] + '赔率 · 10 场（旧→新）</text>';
    svg += '</svg>';
    box.innerHTML = svg;

    // 统计文字
    var st = document.getElementById('lbStat');
    if (st) {
      var w = 0, d = 0, l = 0;
      m.forEach(function (x) { if (x.res === 'W') w++; else if (x.res === 'D') d++; else l++; });
      var first = m[0], last = m[m.length - 1];
      st.textContent = t.name + ' · 近 10 场 ' + w + '胜' + d + '平' + l + '负 · ' + MKNAME[key] + '初盘→即时：' + fmt(first.ohlc[key][0]) + ' → ' + fmt(last.ohlc[key][3]) + '（' + t.matches.length + ' 场）';
    }

    // 绑定点击与提示
    var svgEl = box.querySelector('svg');
    var tip = document.getElementById('lbTip');
    box.querySelectorAll('.lb-candle').forEach(function (g) {
      g.addEventListener('click', function () {
        state.selMatch = +g.getAttribute('data-i');
        renderChart();
        renderBooks(state.selMatch);
      });
      g.addEventListener('mousemove', function (ev) {
        if (!tip) return;
        var i = +g.getAttribute('data-i'); var x = m[i];
        var a = x.ohlc[key];
        tip.innerHTML = '<b>' + esc(x.date) + ' ' + esc(x.lg) + '</b><br>' + esc(x.isHome ? t.name + '（主）' : x.opp + '（主）') + ' ' + esc(x.score) + ' ' + esc(x.isHome ? x.opp : t.name) + '<br>' +
          MKNAME[key] + ' 初 ' + fmt(a[0]) + ' · 高 ' + fmt(a[1]) + ' · 低 ' + fmt(a[2]) + ' · 即 ' + fmt(a[3]) + '<br>' +
          '机构 ' + x.n + ' 家 · 结果 ' + (x.res === 'W' ? '胜' : x.res === 'D' ? '平' : '负');
        var r = box.getBoundingClientRect();
        var lx = ev.clientX - r.left + 12, ly = ev.clientY - r.top - 10;
        if (lx + 220 > r.width) lx = r.width - 230;
        tip.style.left = lx + 'px'; tip.style.top = Math.max(0, ly) + 'px';
        tip.style.display = 'block';
      });
      g.addEventListener('mouseleave', function () { if (tip) tip.style.display = 'none'; });
    });

    renderMatches(t, m);
    renderBooks(state.selMatch);
  }

  function resText(x) { return x.res === 'W' ? '胜' : x.res === 'D' ? '平' : '负'; }

  function renderMatches(t, m) {
    var el = document.getElementById('lbMatches');
    if (!el) return;
    var rows = m.map(function (x, i) {
      var vs = x.isHome ? (t.name + ' ' + x.score + ' ' + x.opp) : (x.opp + ' ' + x.score + ' ' + t.name);
      return '<tr class="' + (i === state.selMatch ? 'on' : '') + '" data-i="' + i + '">' +
        '<td class="num">' + esc(x.date) + '</td>' +
        '<td>' + esc(x.lg) + '</td>' +
        '<td>' + esc(vs) + '</td>' +
        '<td>' + esc(x.isHome ? '主' : '客') + '</td>' +
        '<td><span class="lb-r ' + esc(x.res) + '">' + resText(x) + '</span></td>' +
        '<td class="num">' + x.op.map(fmt).join(' / ') + '</td>' +
        '<td class="num">' + x.cl.map(fmt).join(' / ') + '</td>' +
        '<td class="num">' + x.n + ' 家</td></tr>';
    }).join('');
    el.innerHTML = '<table class="tbl small lb-tbl"><thead><tr><th>日期</th><th>赛事</th><th>对阵（主 比分 客）</th><th>场地</th><th>结果</th><th>初盘 主/平/客</th><th>即时 主/平/客</th><th>机构</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="small-note">点击任一行或上方 K 线蜡烛，可查看该场 12 家核心机构的逐家初盘/即时赔率。</p>';
    el.querySelectorAll('tr[data-i]').forEach(function (tr) {
      tr.onclick = function () { state.selMatch = +tr.getAttribute('data-i'); renderChart(); };
    });
  }

  function renderBooks(i) {
    var el = document.getElementById('lbBooks');
    if (!el) return;
    var t = team(state.teamId);
    if (!t || !t.matches[i]) { el.innerHTML = ''; return; }
    var x = t.matches[i];
    var head = '<thead><tr><th>机构</th><th class="num">初盘 主</th><th class="num">平</th><th class="num">客</th><th class="num">即时 主</th><th class="num">平</th><th class="num">客</th></tr></thead>';
    var rows = x.books.map(function (b) {
      return '<tr><td>' + esc(b[0]) + '</td><td class="num">' + fmt(b[1]) + '</td><td class="num">' + fmt(b[2]) + '</td><td class="num">' + fmt(b[3]) + '</td><td class="num"><b>' + fmt(b[4]) + '</b></td><td class="num"><b>' + fmt(b[5]) + '</b></td><td class="num"><b>' + fmt(b[6]) + '</b></td></tr>';
    }).join('');
    el.innerHTML = '<h3 class="lb-h3">' + esc(x.date) + ' ' + esc(x.lg) + ' · ' + esc((x.isHome ? t.name + '（主）vs ' + x.opp : x.opp + '（主）vs ' + t.name)) + ' · ' + esc(x.score) + ' · ' + x.n + ' 家机构</h3>' +
      '<div class="lb-books-wrap"><table class="tbl small lb-books">' + head + '<tbody>' + rows + '</tbody></table></div>';
  }

  window.Lineback = { init: init };
})();