'use strict';
// jc-football-report 付费墙服务
// 登录 + 8.8 元/月订阅看数据 + 9.9 元/次下载报告 + 支付宝网关 + 反爬
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');
const http = require('http');
const { execFile } = require('child_process');

// crash guard: log stack, exit; run.cmd loop restarts within 5s
process.on('uncaughtException', (e) => {
  console.error('[FATAL] ' + new Date().toISOString() + ' ' + (e && e.stack ? e.stack : e));
  process.exit(1);
});
process.on('unhandledRejection', (e) => {
  console.error('[REJECT] ' + new Date().toISOString() + ' ' + (e && e.stack ? e.stack : e));
  process.exit(1);
});

// ---------- 环境变量（必须在 require lib 之前加载） ----------
function loadEnv() {
  const p = path.join(__dirname, '.env');
  if (!fs.existsSync(p)) return;
  for (const line of fs.readFileSync(p, 'utf8').split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const i = t.indexOf('=');
    if (i < 0) continue;
    const k = t.slice(0, i).trim();
    const v = t.slice(i + 1).trim();
    if (!(k in process.env)) process.env[k] = v;
  }
}
loadEnv();

const store = require('./lib/store');
const auth = require('./lib/auth');
const alipay = require('./lib/alipay');
const guard = require('./lib/guard');

const PORT = Number(process.env.PORT || 8788);
const HOST = process.env.HOST || '127.0.0.1';
const BASE_URL = (process.env.BASE_URL || `http://${HOST}:${PORT}`).replace(/\/$/, '');
const PRICE_PDF = Number(process.env.PRICE_PDF || 9.9);
const PRICE_SUB = Number(process.env.PRICE_SUB || 8.8);
const SUB_DAYS = 30;
// 全免费模式（2026-12-26 起默认开启）：数据、传足方案、线性回溯 K 线与 PDF 报告全部免费开放，
// 不再要求登录/订阅/下载额度；支付、下单与订单接口全部关闭。如需恢复付费墙，设置 FREE_MODE=0。
const FREE_MODE = process.env.FREE_MODE !== '0';
const PUBLIC_DIR = path.join(__dirname, 'public');
const PRIVATE_DIR = path.join(__dirname, 'private');
const REPORT_PDF = process.env.REPORT_PDF || path.join(PRIVATE_DIR, 'report-2026-11-22.pdf');
const REPORT_NAME = process.env.REPORT_NAME || '竞彩足球与传足分析报告_2026-11-22.pdf';
const PYTHON = process.env.PYTHON || 'python';

// ---------- 基础工具 ----------
function ipOf(req) {
  if (process.env.TRUST_PROXY === '1') {
    const xf = req.headers['x-forwarded-for'];
    if (xf) return String(xf).split(',')[0].trim();
  }
  return req.socket.remoteAddress || '0.0.0.0';
}

function send(res, code, body, type = 'text/plain; charset=utf-8', extra = {}) {
  res.writeHead(code, { 'Content-Type': type, ...extra });
  res.end(body);
}
function sendJson(res, code, obj, extra = {}) {
  send(res, code, JSON.stringify(obj), 'application/json; charset=utf-8', extra);
}
function redirect(res, to) {
  res.writeHead(302, { Location: to, 'Cache-Control': 'no-store' });
  res.end();
}
function nowIso() {
  const d = new Date(Date.now() + 8 * 3600 * 1000);
  return d.toISOString().replace('T', ' ').slice(0, 16);
}

function userPublic(u) {
  return {
    email: u.email,
    subUntil: u.subUntil || 0,
    subActive: auth.subActive(u),
    pdfCredits: u.pdfCredits || 0,
    createdAt: u.createdAt,
    isAdmin: isAdmin(u),
  };
}

function findUserByEmail(email) {
  const d = store.get();
  const e = String(email || '').trim().toLowerCase();
  return d.users.find((u) => u.email === e) || null;
}

// ---------- 后台管理：权限与统计 ----------
function isAdmin(u) {
  if (!u) return false;
  if (u.isAdmin === true) return true;
  const list = String(process.env.ADMIN_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  return list.includes(String(u.email || '').toLowerCase());
}

// 北京时间按天切分（UTC+8）
function dayKey(ts) {
  const t = Number(ts) || Date.now();
  return new Date(t + 8 * 3600 * 1000).toISOString().slice(0, 10);
}

function adminOverview() {
  const db = store.get();
  const now = Date.now();
  const users = db.users || [];
  const orders = db.orders || [];
  const paid = orders.filter((o) => o.status === 'paid');
  const amountOf = (o) => Number(o.paidAmount != null ? o.paidAmount : o.amount) || 0;
  const revenue = paid.reduce((s, o) => s + amountOf(o), 0);
  const today = dayKey(now);
  const revenueToday = paid.filter((o) => dayKey(o.paidAt || o.createdAt) === today).reduce((s, o) => s + amountOf(o), 0);

  const days = [];
  for (let i = 13; i >= 0; i--) days.push(dayKey(now - i * 86400000));
  const series = days.map((d) => ({
    d,
    revenue: +paid.filter((o) => dayKey(o.paidAt || o.createdAt) === d).reduce((s, o) => s + amountOf(o), 0).toFixed(2),
    orders: orders.filter((o) => dayKey(o.createdAt) === d).length,
  }));

  const byPlan = { sub: 0, pdf: 0 };
  for (const o of paid) if (byPlan[o.plan] != null) byPlan[o.plan] += amountOf(o);

  const statusCount = {};
  for (const o of orders) statusCount[o.status] = (statusCount[o.status] || 0) + 1;

  return {
    now: nowIso(),
    users: {
      total: users.length,
      subActive: users.filter((u) => auth.subActive(u)).length,
      banned: users.filter((u) => u.banned).length,
      new7d: users.filter((u) => now - (u.createdAt || 0) < 7 * 86400000).length,
    },
    orders: {
      total: orders.length,
      paid: paid.length,
      pending: orders.filter((o) => o.status === 'created').length,
      conversion: orders.length ? +(paid.length / orders.length * 100).toFixed(1) : 0,
    },
    revenue: { total: +revenue.toFixed(2), today: +revenueToday.toFixed(2), byPlan },
    statusCount,
    series,
    audit: (db.audit || []).slice(-40).reverse().map((a) => ({
      t: a.t, type: a.type, email: a.uid ? (users.find((u) => u.id === a.uid) || {}).email || '' : (a.email || ''),
    })),
  };
}

function adminData() {
  const raw = fs.readFileSync(path.join(PRIVATE_DIR, 'data.js'), 'utf8');
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  let D;
  try { D = JSON.parse(raw.slice(start, end + 1)); } catch (e) { return null; }
  const ms = D.matches || [];
  const lams = ms.map((m) => Number(m.lam != null ? m.lam : m.lambdaTotal)).filter((x) => Number.isFinite(x));

  const countBy = (key) => {
    const out = {};
    for (const m of ms) { const v = m[key] || '—'; out[v] = (out[v] || 0) + 1; }
    return out;
  };

  const bins = [1.8, 2.2, 2.6, 3.0, 3.4, 3.8];
  const hist = bins.map((lo, i) => {
    const hi = i === bins.length - 1 ? Infinity : bins[i + 1];
    return { lo, hi: Number.isFinite(hi) ? hi : null, n: lams.filter((x) => x >= lo && x < hi).length };
  });

  const rows = ms.map((m) => {
    const p = m.probs || {};
    return {
      no: m.no, lg: m.lg, home: m.home, away: m.away, kickoff: m.kickoff,
      lam: +(Number(m.lam != null ? m.lam : m.lambdaTotal) || 0).toFixed(2),
      hc: m.hc, single: !!m.single,
      H: p.H, D: p.D, A: p.A,
      level: m.recLevel || m.verdictLevel || '—',
      verdict: m.verdictLevel || '—',
      plan: (m.plays && m.plays.length) ? m.plays.map((x) => (x.pickLabel || x.pick) + (x.odds ? ' @' + Number(x.odds).toFixed(2) : '')).join('；') : '不参与',
    };
  });

  return {
    snapshot: D.snapshot || '', margin: D.margin || 0, model: D.model || '',
    n: ms.length,
    nSfc: D.sfc ? (D.sfc.matches || []).length : 0,
    sfc: D.sfc ? { issue: D.sfc.issue, deadline: D.sfc.deadline, baseline: D.sfc.baseline, plans: D.sfc.plans } : null,
    levels: countBy('recLevel'),
    verdicts: countBy('verdictLevel'),
    lam: {
      avg: lams.length ? +(lams.reduce((a, b) => a + b, 0) / lams.length).toFixed(2) : 0,
      min: lams.length ? +Math.min(...lams).toFixed(2) : 0,
      max: lams.length ? +Math.max(...lams).toFixed(2) : 0,
      hist,
    },
    singleCount: ms.filter((m) => m.single).length,
    rows,
  };
}

// ---------- 支付落账（幂等） ----------
function markPaid(orderId, tradeNo, paidAmount) {
  const db = store.get();
  const o = db.orders.find((x) => x.id === orderId);
  if (!o) return { ok: false, reason: 'ORDER_NOT_FOUND' };
  if (o.status === 'paid') return { ok: true, already: true };
  const amt = Number(paidAmount || o.amount);
  if (Math.abs(amt - o.amount) > 0.005) {
    store.audit('AMOUNT_MISMATCH', { orderId, expect: o.amount, got: amt });
    return { ok: false, reason: 'AMOUNT_MISMATCH' };
  }
  const u = db.users.find((x) => x.id === o.uid);
  if (!u) return { ok: false, reason: 'USER_NOT_FOUND' };
  o.status = 'paid';
  o.paidAt = Date.now();
  o.tradeNo = tradeNo || null;
  o.paidAmount = amt;
  if (o.plan === 'sub') {
    const base = Math.max(Date.now(), u.subUntil || 0);
    u.subUntil = base + SUB_DAYS * 24 * 3600 * 1000;
  } else if (o.plan === 'pdf') {
    u.pdfCredits = (u.pdfCredits || 0) + 1;
  }
  store.save();
  store.audit('ORDER_PAID', { orderId, uid: u.id, plan: o.plan, amount: amt });
  return { ok: true };
}

async function confirmOrder(orderId) {
  const db = store.get();
  const o = db.orders.find((x) => x.id === orderId);
  if (!o) return { ok: false, reason: 'ORDER_NOT_FOUND' };
  if (o.status === 'paid') return { ok: true, paid: true };
  if (!alipay.configured()) return { ok: false, reason: 'ALIPAY_NOT_CONFIGURED' };
  try {
    const q = await alipay.query(orderId);
    if (q.tradeStatus === 'TRADE_SUCCESS' || q.tradeStatus === 'TRADE_FINISHED') {
      const r = markPaid(orderId, q.tradeNo, q.totalAmount);
      return { ok: r.ok, paid: r.ok, status: q.tradeStatus };
    }
    return { ok: true, paid: false, status: q.tradeStatus };
  } catch (e) {
    return { ok: false, reason: e.message };
  }
}

// ---------- 静态文件 ----------
const STATIC_EXT = new Set(['.css', '.js', '.png', '.jpg', '.jpeg', '.svg', '.ico', '.woff2', '.webp']);

function serveStatic(req, res, pathname) {
  const rel = pathname.replace(/^\/+/, '');
  if (rel.includes('..') || rel.includes('\\')) return send(res, 400, 'bad path');
  const abs = path.resolve(PUBLIC_DIR, rel);
  if (!abs.startsWith(path.resolve(PUBLIC_DIR))) return send(res, 403, 'forbidden');
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) return false;
  const ext = path.extname(abs).toLowerCase();
  if (!STATIC_EXT.has(ext) && ext !== '.html' && ext !== '.txt') return false;
  const isHtml = ext === '.html';
  guard.securityHeaders(res, { html: isHtml, cache: isHtml ? 'no-store' : 'public, max-age=300' });
  send(res, 200, fs.readFileSync(abs), isHtml ? 'text/html; charset=utf-8' : contentType(ext));
  return true;
}

function contentType(ext) {
  return {
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
    '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webp': 'image/webp',
    '.txt': 'text/plain; charset=utf-8',
  }[ext] || 'application/octet-stream';
}

// ---------- 业务路由 ----------
function sendData(res) {
  const raw = fs.readFileSync(path.join(PRIVATE_DIR, 'data.js'), 'utf8');
  const start = raw.indexOf('{');
  const end = raw.lastIndexOf('}');
  let data;
  try { data = JSON.parse(raw.slice(start, end + 1)); } catch (e) { return sendJson(res, 500, { error: 'DATA_BROKEN' }); }
  return sendJson(res, 200, { data, issuedAt: nowIso() });
}

async function handleApi(req, res, url) {
  const p = url.pathname;
  const ip = ipOf(req);
  const fp = String(req.headers['x-fp'] || '');
  const session = auth.getSession(req);

  guard.securityHeaders(res, { cache: 'no-store' });

  // 全局限流：每 IP 每分钟 240 次
  const g = guard.hit(`ip:${ip}`, 240, 60000);
  if (!g.ok) return sendJson(res, 429, { error: 'RATE_LIMIT' });

  // 反爬：API 必须是浏览器 UA + 语言头
  const human = guard.looksHuman(req);
  if (!human.ok) {
    store.audit('BOT_BLOCK', { ip, ua: req.headers['user-agent'] || '', reason: human.reason, path: p });
    return sendJson(res, 403, { error: 'BLOCKED', reason: human.reason });
  }

  if (req.method === 'GET' && p === '/api/config') {
    return sendJson(res, 200, {
      free: FREE_MODE,
      alipay: FREE_MODE ? false : alipay.configured(),
      price: FREE_MODE ? { pdf: 0, sub: 0 } : { pdf: PRICE_PDF, sub: PRICE_SUB },
      base: BASE_URL,
      report: { name: REPORT_NAME, date: '2026-11-22' },
    });
  }

  if (req.method === 'GET' && p === '/api/captcha') {
    const c = guard.newCaptcha();
    return sendJson(res, 200, c);
  }

  // ---- 注册 ----
  if (req.method === 'POST' && p === '/api/register') {
    if (!guard.sameOrigin(req)) return sendJson(res, 403, { error: 'BAD_ORIGIN' });
    const rl = guard.hit(`reg:${ip}`, 8, 15 * 60 * 1000);
    if (!rl.ok) return sendJson(res, 429, { error: 'RATE_LIMIT' });
    const body = await guard.readJson(req);
    if (body.hp) return sendJson(res, 400, { error: 'BOT' }); // 蜜罐
    if (!guard.checkCaptcha(body.captchaId, body.captcha)) return sendJson(res, 400, { error: 'CAPTCHA' });
    const email = String(body.email || '').trim().toLowerCase();
    const pw = String(body.password || '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return sendJson(res, 400, { error: 'EMAIL' });
    if (pw.length < 8 || pw.length > 72) return sendJson(res, 400, { error: 'PASSWORD' });
    if (findUserByEmail(email)) return sendJson(res, 409, { error: 'EXISTS' });
    const db = store.get();
    const u = {
      id: 'u' + crypto.randomBytes(8).toString('hex'),
      email,
      pw: auth.hashPassword(pw),
      createdAt: Date.now(),
      fp: fp || null,
      subUntil: 0,
      pdfCredits: 0,
      lastIp: ip,
    };
    db.users.push(u);
    store.save();
    store.audit('REGISTER', { uid: u.id, ip });
    const cookie = auth.createSession(u.id, fp, ip);
    return sendJson(res, 200, { ok: true, user: userPublic(u) }, { 'Set-Cookie': auth.cookieHeader(cookie, auth.SESSION_TTL / 1000) });
  }

  // ---- 登录 ----
  if (req.method === 'POST' && p === '/api/login') {
    if (!guard.sameOrigin(req)) return sendJson(res, 403, { error: 'BAD_ORIGIN' });
    const body = await guard.readJson(req);
    const email = String(body.email || '').trim().toLowerCase();
    const pw = String(body.password || '');
    const ipRl = guard.hit(`login:${ip}`, 10, 15 * 60 * 1000);
    const accRl = guard.hit(`login:u:${email}`, 12, 60 * 60 * 1000);
    if (!ipRl.ok || !accRl.ok) return sendJson(res, 429, { error: 'RATE_LIMIT' });
    if (!guard.checkCaptcha(body.captchaId, body.captcha)) return sendJson(res, 400, { error: 'CAPTCHA' });
    const u = findUserByEmail(email);
    if (!u || !auth.verifyPassword(pw, u.pw)) {
      store.audit('LOGIN_FAIL', { email, ip });
      return sendJson(res, 401, { error: 'CREDENTIALS' });
    }
    if (u.banned) return sendJson(res, 403, { error: 'BANNED' });
    if (u.fp && fp && u.fp !== fp) store.audit('FP_CHANGED', { uid: u.id, ip });
    if (!u.fp && fp) u.fp = fp;
    u.lastIp = ip;
    u.lastLogin = Date.now();
    store.save();
    store.audit('LOGIN_OK', { uid: u.id, ip });
    const cookie = auth.createSession(u.id, fp, ip);
    return sendJson(res, 200, { ok: true, user: userPublic(u) }, { 'Set-Cookie': auth.cookieHeader(cookie, auth.SESSION_TTL / 1000) });
  }

  if (req.method === 'POST' && p === '/api/logout') {
    auth.destroySession(req);
    return sendJson(res, 200, { ok: true }, { 'Set-Cookie': auth.clearCookieHeader() });
  }

  // ---- 全免费模式：数据与报告凭证无需登录、无需付费 ----
  if (FREE_MODE && req.method === 'GET' && p === '/api/data') {
    const rl = guard.hit(`data:${ip}`, 120, 60 * 1000);
    if (!rl.ok) return sendJson(res, 429, { error: 'RATE_LIMIT' });
    return sendData(res);
  }
  // 全免费模式：支付/下单接口统一返回 410
  if (FREE_MODE && (p === '/api/order' || p === '/api/order/status')) {
    return sendJson(res, 410, { error: 'FREE_MODE', message: '本软件已全免费，支付与订单功能已关闭' });
  }
  if (FREE_MODE && req.method === 'POST' && p === '/api/pdf/ticket') {
    if (!guard.sameOrigin(req)) return sendJson(res, 403, { error: 'BAD_ORIGIN' });
    const rl = guard.hit(`pdf:${ip}`, 30, 60 * 60 * 1000);
    if (!rl.ok) return sendJson(res, 429, { error: 'RATE_LIMIT' });
    const db = store.get();
    const token = crypto.randomBytes(24).toString('hex');
    const uid = session ? session.user.id : 'guest';
    db.tickets.push({ token, uid, exp: Date.now() + 10 * 60 * 1000, used: false, createdAt: Date.now() });
    store.save();
    store.audit('PDF_TICKET', { uid, ip });
    return sendJson(res, 200, { ok: true, url: `/download/${token}`, expiresIn: 600 });
  }

  // 以下全部需要登录
  if (!session) return sendJson(res, 401, { error: 'NEED_LOGIN' });
  const u = session.user;

  // ---- 后台管理（仅管理员）----
  if (p.startsWith('/api/admin')) {
    if (!isAdmin(u)) {
      store.audit('ADMIN_DENIED', { uid: u.id, path: p, ip });
      return sendJson(res, 403, { error: 'NOT_ADMIN' });
    }
    if (req.method === 'GET' && p === '/api/admin/overview') {
      return sendJson(res, 200, { ok: true, me: u.email, ...adminOverview() });
    }
    if (req.method === 'GET' && p === '/api/admin/data') {
      const d = adminData();
      if (!d) return sendJson(res, 500, { error: 'DATA_BROKEN' });
      return sendJson(res, 200, { ok: true, data: d });
    }
    if (req.method === 'GET' && p === '/api/admin/users') {
      const db = store.get();
      const q = String(url.searchParams.get('q') || '').trim().toLowerCase();
      const list = (db.users || [])
        .filter((x) => !q || String(x.email || '').toLowerCase().includes(q))
        .sort((a, b) => (b.lastLogin || b.createdAt || 0) - (a.lastLogin || a.createdAt || 0))
        .slice(0, 200)
        .map((x) => {
          const os = (db.orders || []).filter((o) => o.uid === x.id);
          const paid = os.filter((o) => o.status === 'paid');
          return {
            id: x.id, email: x.email, createdAt: x.createdAt, lastLogin: x.lastLogin || 0,
            subUntil: x.subUntil || 0, subActive: auth.subActive(x), pdfCredits: x.pdfCredits || 0,
            banned: !!x.banned, isAdmin: isAdmin(x),
            orders: os.length, paid: paid.length,
            paidSum: +paid.reduce((s, o) => s + (Number(o.paidAmount != null ? o.paidAmount : o.amount) || 0), 0).toFixed(2),
          };
        });
      return sendJson(res, 200, { ok: true, users: list });
    }
    if (req.method === 'GET' && p === '/api/admin/orders') {
      const db = store.get();
      const status = String(url.searchParams.get('status') || '');
      const list = (db.orders || [])
        .filter((o) => !status || o.status === status)
        .sort((a, b) => b.createdAt - a.createdAt)
        .slice(0, 200)
        .map((o) => ({
          id: o.id, plan: o.plan, amount: o.amount, status: o.status, createdAt: o.createdAt,
          paidAt: o.paidAt || 0, tradeNo: o.tradeNo || '',
          email: (db.users.find((x) => x.id === o.uid) || {}).email || '',
        }));
      return sendJson(res, 200, { ok: true, orders: list });
    }
    if (req.method === 'GET' && p === '/api/admin/audit') {
      const db = store.get();
      const limit = Math.min(300, Math.max(10, Number(url.searchParams.get('limit') || 80)));
      const users = db.users || [];
      const list = (db.audit || []).slice(-limit).reverse().map((a) => {
        const { t, type, uid, email, ...rest } = a;
        return {
          t, type,
          who: email || (uid ? (users.find((x) => x.id === uid) || {}).email || uid : ''),
          meta: Object.keys(rest).filter((k) => ['reason', 'path', 'plan', 'amount', 'ip', 'orderId', 'err'].includes(k))
            .map((k) => k + '=' + String(rest[k]).slice(0, 60)).join(' '),
        };
      });
      return sendJson(res, 200, { ok: true, audit: list });
    }

    // ---- 后台写操作 ----
    if (req.method === 'POST') {
      if (!guard.sameOrigin(req)) return sendJson(res, 403, { error: 'BAD_ORIGIN' });
      const b = await guard.readJson(req);
      const clamp = (v, lo, hi, d) => {
        const n = Number(v);
        return Number.isFinite(n) ? Math.min(hi, Math.max(lo, Math.round(n))) : d;
      };
      const db = store.get();

      if (p === '/api/admin/users/create') {
        const email = String(b.email || '').trim().toLowerCase();
        const pw = String(b.password || '');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return sendJson(res, 400, { error: 'EMAIL' });
        if (pw.length < 8 || pw.length > 72) return sendJson(res, 400, { error: 'PASSWORD' });
        if (findUserByEmail(email)) return sendJson(res, 409, { error: 'EXISTS' });
        const nu = {
          id: 'u' + crypto.randomBytes(8).toString('hex'),
          email,
          pw: auth.hashPassword(pw),
          createdAt: Date.now(),
          fp: null,
          subUntil: 0,
          pdfCredits: 0,
          lastIp: ip,
        };
        if (b.plan === 'sub') nu.subUntil = Date.now() + clamp(b.days, 1, 3650, 30) * 86400000;
        if (b.plan === 'pdf') nu.pdfCredits = clamp(b.credits, 1, 9999, 1);
        if (b.admin === true) nu.isAdmin = true;
        db.users.push(nu);
        store.save();
        store.audit('ADMIN_USER_CREATE', { uid: nu.id, email, plan: b.plan || '', ip });
        return sendJson(res, 200, { ok: true, user: userPublic(nu) });
      }

      if (p === '/api/admin/users/update') {
        const t = db.users.find((x) => x.id === b.id);
        if (!t) return sendJson(res, 404, { error: 'USER_NOT_FOUND' });
        const act = String(b.action || '');
        if (act === 'grantSub') {
          t.subUntil = Math.max(Date.now(), t.subUntil || 0) + clamp(b.value, 1, 3650, 30) * 86400000;
        } else if (act === 'revokeSub') {
          t.subUntil = 0;
        } else if (act === 'grantPdf') {
          t.pdfCredits = Math.min(9999, (t.pdfCredits || 0) + clamp(b.value, 1, 9999, 1));
        } else if (act === 'setPdf') {
          t.pdfCredits = clamp(b.value, 0, 9999, 0);
        } else if (act === 'resetPw') {
          const ALPHA = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
          let np = '';
          for (let i = 0; i < 10; i++) np += ALPHA[crypto.randomInt(0, ALPHA.length)];
          t.pw = auth.hashPassword(np);
          store.save();
          store.audit('ADMIN_RESET_PW', { uid: t.id, ip });
          return sendJson(res, 200, { ok: true, password: np });
        } else if (act === 'ban') {
          t.banned = true;
        } else if (act === 'unban') {
          delete t.banned;
        } else if (act === 'makeAdmin') {
          t.isAdmin = true;
        } else if (act === 'removeAdmin') {
          if (t.id === u.id) return sendJson(res, 400, { error: 'CANNOT_DEMOTE_SELF' });
          delete t.isAdmin;
        } else {
          return sendJson(res, 400, { error: 'UNKNOWN_ACTION' });
        }
        store.save();
        store.audit('ADMIN_USER_UPDATE', { uid: t.id, action: act, ip });
        return sendJson(res, 200, { ok: true });
      }

      if (p === '/api/admin/orders/approve') {
        if (FREE_MODE) return sendJson(res, 410, { error: 'FREE_MODE', message: '全免费模式下已关闭订单/支付相关操作' });
        const o = db.orders.find((x) => x.id === b.id);
        if (!o) return sendJson(res, 404, { error: 'ORDER_NOT_FOUND' });
        if (o.status === 'paid') return sendJson(res, 200, { ok: true, already: true });
        const r = markPaid(o.id, 'ADMIN-' + Date.now(), o.amount);
        if (!r.ok) return sendJson(res, 400, { error: r.reason });
        store.audit('ADMIN_ORDER_APPROVE', { orderId: o.id, uid: o.uid, plan: o.plan, amount: o.amount, ip });
        return sendJson(res, 200, { ok: true });
      }

      if (p === '/api/admin/orders/close') {
        if (FREE_MODE) return sendJson(res, 410, { error: 'FREE_MODE', message: '全免费模式下已关闭订单/支付相关操作' });
        const o = db.orders.find((x) => x.id === b.id);
        if (!o) return sendJson(res, 404, { error: 'ORDER_NOT_FOUND' });
        if (o.status === 'paid') return sendJson(res, 400, { error: 'ALREADY_PAID' });
        o.status = 'closed';
        store.save();
        store.audit('ADMIN_ORDER_CLOSE', { orderId: o.id, uid: o.uid, ip });
        return sendJson(res, 200, { ok: true });
      }
    }

    return sendJson(res, 404, { error: 'NOT_FOUND' });
  }

  // 本地联调：仅 DEV_GRANT=1 且提供 DEV_GRANT_KEY 时生效，默认关闭；公网请勿开启
  if (req.method === 'POST' && p === '/api/dev/grant') {
    if (process.env.DEV_GRANT !== '1') return sendJson(res, 404, { error: 'NOT_FOUND' });
    if ((req.headers['x-dev-key'] || '') !== (process.env.DEV_GRANT_KEY || '')) {
      return sendJson(res, 403, { error: 'DEV_KEY' });
    }
    const body = await guard.readJson(req).catch(() => ({}));
    if (body.plan === 'sub') {
      u.subUntil = Math.max(Date.now(), u.subUntil || 0) + SUB_DAYS * 24 * 3600 * 1000;
    } else if (body.plan === 'pdf') {
      u.pdfCredits = (u.pdfCredits || 0) + Math.max(1, Number(body.count || 1));
    } else {
      return sendJson(res, 400, { error: 'PLAN' });
    }
    store.save();
    store.audit('DEV_GRANT', { uid: u.id, plan: body.plan, ip });
    return sendJson(res, 200, { ok: true, user: userPublic(u) });
  }

  if (req.method === 'GET' && p === '/api/me') {
    const db = store.get();
    const orders = db.orders
      .filter((o) => o.uid === u.id)
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 8)
      .map((o) => ({ id: o.id, plan: o.plan, amount: o.amount, status: o.status, createdAt: o.createdAt }));
    return sendJson(res, 200, { user: userPublic(u), orders });
  }

  // ---- 数据（订阅才可读）----
  if (req.method === 'GET' && p === '/api/data') {
    const rl = guard.hit(`data:${u.id}`, 30, 60 * 1000);
    if (!rl.ok) return sendJson(res, 429, { error: 'RATE_LIMIT' });
    if (!auth.subActive(u)) return sendJson(res, 402, { error: 'NEED_SUB', price: PRICE_SUB });
    // 设备指纹：换设备复用 cookie 会被拒
    if (session.fp && fp && session.fp !== fp) {
      store.audit('FP_MISMATCH_DATA', { uid: u.id, ip });
      return sendJson(res, 403, { error: 'FP_MISMATCH' });
    }
    const raw = fs.readFileSync(path.join(PRIVATE_DIR, 'data.js'), 'utf8');
    const start = raw.indexOf('{');
    const end = raw.lastIndexOf('}');
    let data;
    try { data = JSON.parse(raw.slice(start, end + 1)); } catch (e) { return sendJson(res, 500, { error: 'DATA_BROKEN' }); }
    return sendJson(res, 200, { data, issuedAt: nowIso() });
  }

  // ---- 下单（全免费模式下已关闭）----
  if (req.method === 'POST' && p === '/api/order') {
    if (FREE_MODE) return sendJson(res, 410, { error: 'FREE_MODE', message: '本软件已全免费，支付与下单功能已关闭' });
    if (!guard.sameOrigin(req)) return sendJson(res, 403, { error: 'BAD_ORIGIN' });
    const body = await guard.readJson(req);
    const plan = body.plan === 'sub' ? 'sub' : body.plan === 'pdf' ? 'pdf' : null;
    if (!plan) return sendJson(res, 400, { error: 'PLAN' });
    const rl = guard.hit(`order:${u.id}`, 6, 10 * 60 * 1000);
    if (!rl.ok) return sendJson(res, 429, { error: 'RATE_LIMIT' });
    const db = store.get();
    const amount = plan === 'pdf' ? PRICE_PDF : PRICE_SUB;
    const id = 'JC' + Date.now() + crypto.randomBytes(2).toString('hex').toUpperCase();
    const subject = plan === 'pdf' ? '竞彩/传足分析报告 单次下载' : 'jc-football-report 会员（30 天）';
    const order = { id, uid: u.id, plan, amount, status: 'created', createdAt: Date.now(), tradeNo: null, qr: null, payUrl: null, mock: false };
    db.orders.push(order);
    store.save();
    // 支付接口插槽：已接入优先当面付预下单扫码码；未接入返回 mock 占位（前端展示「待接入」，不收款）
    let payUrl = null, qrCode = null;
    const mock = !alipay.configured();
    if (!mock) {
      try { qrCode = await alipay.precreate({ outTradeNo: id, subject, totalAmount: amount }); }
      catch (e) { store.audit('PRECREATE_FAIL', { orderId: id, err: e.message }); }
      if (!qrCode) {
        try {
          payUrl = alipay.pagePayUrl({
            outTradeNo: id,
            subject,
            totalAmount: amount,
            returnUrl: `${BASE_URL}/pay/return`,
            notifyUrl: process.env.ALIPAY_NOTIFY_URL || undefined,
          });
        } catch (e) {
          return sendJson(res, 503, { error: 'ALIPAY_' + e.message });
        }
      }
    }
    order.qr = qrCode; order.payUrl = payUrl; order.mock = mock;
    store.save();
    store.audit('ORDER_CREATED', { orderId: id, uid: u.id, plan, amount, ip, mock });
    return sendJson(res, 200, { ok: true, orderId: id, payUrl, qrCode, mock, amount, plan });
  }

  if (req.method === 'GET' && p === '/api/order/status') {
    if (FREE_MODE) return sendJson(res, 410, { error: 'FREE_MODE', message: '本软件已全免费，支付与订单功能已关闭' });
    const id = url.searchParams.get('id') || '';
    const db = store.get();
    const o = db.orders.find((x) => x.id === id && x.uid === u.id);
    if (!o) return sendJson(res, 404, { error: 'NOT_FOUND' });
    if (o.status !== 'paid') {
      const r = await confirmOrder(id);
      return sendJson(res, 200, { status: r.paid ? 'paid' : o.status, alipay: r.status || r.reason || '', plan: o.plan, amount: o.amount, createdAt: o.createdAt, qr: o.qr || null, payUrl: o.payUrl || null, mock: !!o.mock });
    }
    return sendJson(res, 200, { status: 'paid', plan: o.plan, amount: o.amount, createdAt: o.createdAt, qr: o.qr || null, payUrl: o.payUrl || null, mock: !!o.mock });
  }

  // ---- PDF 下载凭证（每次下载消耗 1 次额度）----
  if (req.method === 'POST' && p === '/api/pdf/ticket') {
    if (!guard.sameOrigin(req)) return sendJson(res, 403, { error: 'BAD_ORIGIN' });
    const rl = guard.hit(`pdf:${u.id}`, 10, 60 * 60 * 1000);
    if (!rl.ok) return sendJson(res, 429, { error: 'RATE_LIMIT' });
    if (session.fp && fp && session.fp !== fp) return sendJson(res, 403, { error: 'FP_MISMATCH' });
    if ((u.pdfCredits || 0) <= 0) return sendJson(res, 402, { error: 'NEED_PDF', price: PRICE_PDF });
    u.pdfCredits -= 1;
    const db = store.get();
    const token = crypto.randomBytes(24).toString('hex');
    db.tickets.push({ token, uid: u.id, exp: Date.now() + 10 * 60 * 1000, used: false, createdAt: Date.now() });
    store.save();
    store.audit('PDF_TICKET', { uid: u.id, ip });
    return sendJson(res, 200, { ok: true, url: `/download/${token}`, expiresIn: 600 });
  }

  return sendJson(res, 404, { error: 'NOT_FOUND' });
}

// ---------- PDF 下载 ----------
function handleDownload(req, res, url) {
  guard.securityHeaders(res, { cache: 'no-store' });
  const token = url.pathname.split('/').pop();
  const session = auth.getSession(req);
  if (!session && !FREE_MODE) return send(res, 401, '请先登录');
  const db = store.get();
  const t = db.tickets.find((x) => x.token === token);
  if (!t || (!FREE_MODE && t.uid !== session.user.id)) return send(res, 403, '无效的下载凭证');
  if (t.used) return send(res, 410, '凭证已使用');
  if (t.exp < Date.now()) return send(res, 410, '凭证已过期');
  t.used = true;
  t.usedAt = Date.now();
  store.save();
  const who = session && session.user ? session.user.id : (t.uid || 'guest');
  const whoEmail = session && session.user ? session.user.email : '访客';
  store.audit('PDF_DOWNLOAD', { uid: who, ip: ipOf(req) });

  if (!fs.existsSync(REPORT_PDF)) {
    return send(res, 404, '本期报告尚未上传，请联系管理员', 'text/plain; charset=utf-8');
  }

  const stamp = nowIso().slice(0, 16);
  const mark = `${whoEmail} | ${stamp}`;
  const tmpOut = path.join(os.tmpdir(), 'jc-lic-' + crypto.randomBytes(6).toString('hex') + '.pdf');
  execFile(PYTHON, [path.join(__dirname, 'lib', 'watermark.py'), REPORT_PDF, tmpOut, mark], { timeout: 30000 }, (err) => {
    const file = err || !fs.existsSync(tmpOut) ? REPORT_PDF : tmpOut;
    if (err) console.error('[pdf] 水印失败，回退原文件:', err.message);
    const stat = fs.statSync(file);
    const encoded = encodeURIComponent(REPORT_NAME);
    res.writeHead(200, {
      'Content-Type': 'application/pdf',
      'Content-Length': stat.size,
      'Content-Disposition': `attachment; filename="report.pdf"; filename*=UTF-8''${encoded}`,
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
    });
    const rs = fs.createReadStream(file);
    rs.pipe(res);
    rs.on('end', () => { if (file !== REPORT_PDF) try { fs.unlinkSync(file); } catch (_) {} });
    rs.on('error', () => res.destroy());
  });
}

// ---------- 支付返回 / 异步通知 ----------
async function handlePayReturn(req, res, url) {
  const session = auth.getSession(req);
  const id = url.searchParams.get('out_trade_no') || '';
  if (!session) return redirect(res, '/login.html?next=pay');
  if (!id) return redirect(res, '/app.html?pay=fail');
  const r = await confirmOrder(id);
  if (r.paid) return redirect(res, '/app.html?paid=1');
  return redirect(res, '/pay.html?order=' + encodeURIComponent(id) + '&state=' + encodeURIComponent(r.status || r.reason || 'unknown'));
}

async function handleNotify(req, res) {
  guard.securityHeaders(res, { cache: 'no-store' });
  if (req.method !== 'POST') return send(res, 405, 'method');
  let form;
  try { form = await guard.readForm(req); } catch (e) { return send(res, 400, 'bad body'); }
  const v = alipay.verifyNotify(form);
  store.audit('ALIPAY_NOTIFY', { ok: v.ok, reason: v.reason || '', orderId: form.out_trade_no || '' });
  if (!v.ok) return send(res, 400, 'fail');
  if (v.status !== 'TRADE_SUCCESS' && v.status !== 'TRADE_FINISHED') return send(res, 200, 'success');
  const r = markPaid(form.out_trade_no, form.trade_no, form.total_amount);
  return send(res, 200, r.ok ? 'success' : 'fail');
}

// ---------- 路由分发 ----------
const PAGE_ROUTES = {
  '/': 'index.html',
  '/index.html': 'index.html',
  '/login': 'login.html',
  '/login.html': 'login.html',
  '/app': 'app.html',
  '/app.html': 'app.html',
  '/admin': 'admin.html',
  '/admin.html': 'admin.html',
  '/pay': 'pay.html',
  '/pay.html': 'pay.html',
};

async function router(req, res) {
  let url;
  try { url = new URL(req.url, 'http://' + (req.headers.host || 'localhost')); }
  catch (e) { return send(res, 400, 'bad url'); }

  const p = url.pathname;

  try {
    if (FREE_MODE && (p.startsWith('/api/alipay/notify') || p === '/pay/return' || p === '/pay' || p === '/pay.html')) {
      if (p.startsWith('/api/alipay/notify')) return send(res, 410, '本软件已全免费，支付已关闭');
      return redirect(res, '/app.html');
    }
    if (p.startsWith('/api/alipay/notify')) return await handleNotify(req, res);
    if (p === '/pay/return') return await handlePayReturn(req, res, url);
    if (p.startsWith('/download/')) return handleDownload(req, res, url);
    if (p.startsWith('/api/')) return await handleApi(req, res, url);

    if (req.method === 'GET' && PAGE_ROUTES[p]) {
      const abs = path.join(PUBLIC_DIR, PAGE_ROUTES[p]);
      guard.securityHeaders(res, { html: true });
      return send(res, 200, fs.readFileSync(abs), 'text/html; charset=utf-8');
    }

    if (req.method === 'GET') {
      const ok = serveStatic(req, res, p);
      if (ok !== false) return;
    }

    guard.securityHeaders(res, { html: true });
    send(res, 404, '<!doctype html><meta charset="utf-8"><title>404</title><p style="font-family:sans-serif;padding:40px">页面不存在</p>', 'text/html; charset=utf-8');
  } catch (e) {
    console.error('[500]', req.method, p, e.message);
    try { sendJson(res, 500, { error: 'SERVER', message: e.message }); } catch (_) {}
  }
}

// ---------- 启动 ----------
store.load();
const server = http.createServer((req, res) => { router(req, res); });
server.listen(PORT, HOST, () => {
  console.log(`jc-football-report 服务已启动: http://${HOST}:${PORT}`);
  if (FREE_MODE) {
    console.log('模式: 全免费（数据/传足/K线/PDF 全部免登录免费开放；支付与下单接口已关闭）');
  } else {
    console.log(`支付宝: ${alipay.configured() ? '已配置（真实收款）' : '未配置（.env 里填 ALIPAY_APP_ID / 私钥 / 支付宝公钥）'}`);
    console.log(`定价: 报告 ${PRICE_PDF} 元/次 · 会员 ${PRICE_SUB} 元/30 天`);
  }
  console.log(`数据: private/data.js · 报告: ${REPORT_PDF}`);
});
server.on('error', (e) => {
  console.error('启动失败:', e.code === 'EADDRINUSE' ? `端口 ${PORT} 被占用` : e.message);
  process.exit(1);
});
process.on('SIGINT', () => { try { store.flush(); } catch (_) {} process.exit(0); });