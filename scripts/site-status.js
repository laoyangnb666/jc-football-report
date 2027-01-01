#!/usr/bin/env node
'use strict';
/**
 * 官网数据中心「正在更新」开关（零依赖）
 * 用法：
 *   node scripts/site-status.js on ["自定义提示"]   # 更新数据前：数据中心只显示「正在更新」，不展示任何具体内容
 *   node scripts/site-status.js off                # 更新完成后：恢复正常显示
 *   node scripts/site-status.js status             # 查看当前状态
 * 原理：写入 docs/assets/status.js（window.JC_STATUS），GitHub Pages 发布后 app.html 据此切换。
 */
const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, '..', 'docs', 'assets', 'status.js');
const DEFAULT_MSG = '数据中心正在更新新一期比赛资料，暂时不展示具体内容，请稍后再来。';

function nowCst() {
  const d = new Date(Date.now() + 8 * 3600 * 1000);
  return d.toISOString().replace('T', ' ').slice(0, 16);
}

function read() {
  let cur = { updating: false, message: '', updatedAt: '' };
  if (fs.existsSync(FILE)) {
    try {
      const raw = fs.readFileSync(FILE, 'utf8');
      const m = raw.match(/window\.JC_STATUS\s*=\s*(\{[\s\S]*?\})\s*;?/);
      if (m) cur = Object.assign(cur, JSON.parse(m[1]));
    } catch (e) { /* 损坏时按默认值重建 */ }
  }
  return cur;
}

function write(obj) {
  const body = JSON.stringify(obj, null, 2);
  fs.writeFileSync(FILE, '/* 官网状态开关：由 scripts/site-status.js 写入；updating=true 时数据中心只显示「正在更新」 */\nwindow.JC_STATUS = ' + body + ';\n', 'utf8');
}

const cmd = String(process.argv[2] || 'status').toLowerCase();
const cur = read();

if (cmd === 'on') {
  cur.updating = true;
  cur.message = process.argv.slice(3).join(' ').trim() || DEFAULT_MSG;
  cur.startedAt = nowCst();
  delete cur.updatedAt;
  write(cur);
  console.log('[site-status] ON  数据中心将显示「正在更新」（' + cur.startedAt + '）');
  console.log('下一步：git add docs/assets/status.js && git commit && git push');
} else if (cmd === 'off') {
  cur.updating = false;
  cur.message = '';
  delete cur.startedAt;
  cur.updatedAt = nowCst();
  write(cur);
  console.log('[site-status] OFF 数据中心恢复正常显示（' + cur.updatedAt + '）');
  console.log('下一步：git add docs/assets/status.js && git commit && git push');
} else if (cmd === 'status') {
  console.log(cur.updating ? '[site-status] 正在更新：' + (cur.message || DEFAULT_MSG) : '[site-status] 正常显示 · 上次更新 ' + (cur.updatedAt || '—'));
} else {
  console.error('用法: node scripts/site-status.js <on|off|status> [消息]');
  process.exit(1);
}
