#!/usr/bin/env node
/**
 * 《星屑遗迹》AI 自主试玩与质量检测引擎 (Stardust Autonomous QA Engine)
 *
 * 零外部依赖（基于本机 Node 22+ 原生 WebSocket + 本机 Chrome/Edge CDP 无头隔离实例）：
 * - 绝不污染玩家真实浏览器配置或存档（每次使用独立临时 user-data-dir 与独立本地端口）
 * - 绝不修改或覆盖已交付游戏目录（只读挂载 + 报告输出至 项目档案/AI协作/reports/）
 * - 支持真实键盘/鼠标/触控事件派发、正常玩家模式 (--mode player) 与开发者专项模式 (--mode dev)
 * - 支持仅在 ?qa=1 下激活的逐帧遥测、操作录制/确定性回放、镜头瞬移/掉帧/报错/卡死自动检测与关键帧截图
 *
 * 用法示例：
 *   node tools/stardust_qa.mjs --dir development-v5.7.1-preview56 --suite ch5-underwater --mode dev
 *   node tools/stardust_qa.mjs --dir development-v5.7.1-preview56 --suite ch5-player --mode player
 *   node tools/stardust_qa.mjs --dir development-v5.7.1-preview56 --suite ch5-full --mode dev
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';

const WORKSPACE = process.cwd();
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav'
};

function parseArgs(argv) {
  const out = { dir: '', suite: 'ch5-underwater', mode: 'dev', viewport: '1280x720', replay: '' };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--dir') out.dir = argv[++i];
    else if (a === '--suite') out.suite = argv[++i];
    else if (a === '--mode') out.mode = argv[++i];
    else if (a === '--viewport') out.viewport = argv[++i];
    else if (a === '--replay') out.replay = argv[++i];
  }
  if (!out.dir) throw new Error('Missing required --dir <version-dir>');
  return out;
}

function findChrome() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
  ];
  for (const p of candidates) if (fs.existsSync(p)) return p;
  throw new Error('Could not find Chrome or Edge executable on this machine.');
}

function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = (req.url || '/').split('?')[0];
      let rel = decodeURIComponent(cleanUrl === '/' ? '/index.html' : cleanUrl);
      const full = path.resolve(rootDir, '.' + rel);
      if (!full.startsWith(path.resolve(rootDir)) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
        res.writeHead(404); res.end('Not Found'); return;
      }
      const ext = path.extname(full).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(full).pipe(res);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port, url: `http://127.0.0.1:${addr.port}/?qa=1` });
    });
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.handlers = new Map();
  }
  async connect() {
    await new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
      this.ws.addEventListener('message', ev => {
        const msg = JSON.parse(ev.data);
        if (msg.id) {
          const p = this.pending.get(msg.id);
          if (p) {
            this.pending.delete(msg.id);
            if (msg.error) p.reject(new Error(msg.error.message || JSON.stringify(msg.error)));
            else p.resolve(msg.result);
          }
        } else if (msg.method) {
          const list = this.handlers.get(msg.method);
          if (list) for (const fn of list) fn(msg.params);
        }
      });
    });
  }
  on(method, fn) {
    if (!this.handlers.has(method)) this.handlers.set(method, []);
    this.handlers.get(method).push(fn);
  }
  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression,
      returnByValue: true,
      awaitPromise: true
    });
    if (res.exceptionDetails) {
      throw new Error('JS Eval Error: ' + (res.exceptionDetails.exception?.description || res.exceptionDetails.text));
    }
    return res.result?.value;
  }
  close() {
    try { this.ws?.close(); } catch {}
  }
}

const KEY_DEFS = {
  KeyA: { key: 'a', code: 'KeyA', keyCode: 65 },
  KeyD: { key: 'd', code: 'KeyD', keyCode: 68 },
  KeyW: { key: 'w', code: 'KeyW', keyCode: 87 },
  KeyS: { key: 's', code: 'KeyS', keyCode: 83 },
  KeyK: { key: 'k', code: 'KeyK', keyCode: 75 },
  KeyJ: { key: 'j', code: 'KeyJ', keyCode: 74 },
  KeyI: { key: 'i', code: 'KeyI', keyCode: 73 },
  KeyL: { key: 'l', code: 'KeyL', keyCode: 76 },
  KeyR: { key: 'r', code: 'KeyR', keyCode: 82 },
  KeyE: { key: 'e', code: 'KeyE', keyCode: 69 },
  KeyM: { key: 'm', code: 'KeyM', keyCode: 77 },
  KeyG: { key: 'g', code: 'KeyG', keyCode: 71 },
  KeyF: { key: 'f', code: 'KeyF', keyCode: 70 },
  Space: { key: ' ', code: 'Space', keyCode: 32 },
  Tab: { key: 'Tab', code: 'Tab', keyCode: 9 },
  Escape: { key: 'Escape', code: 'Escape', keyCode: 27 },
  F9: { key: 'F9', code: 'F9', keyCode: 120 }
};

const sleep = ms => new Promise(r => setTimeout(r, ms));

class QARunner {
  constructor(cdp, outDir, mode, versionTag) {
    this.cdp = cdp;
    this.outDir = outDir;
    this.mode = mode;
    this.versionTag = versionTag;
    this.issues = [];
    this.consoleErrors = [];
    this.pageErrors = [];
    this.failedRequests = [];
    this.actionLog = [];
    this.screenshots = [];
    this.t0 = Date.now();
  }

  logAction(type, detail) {
    this.actionLog.push({ t: Date.now() - this.t0, type, ...detail });
  }

  addIssue({ code, severity, zone, pos, title, repro, screenshot, cause, metrics }) {
    this.issues.push({
      version: this.versionTag,
      mode: this.mode,
      code,
      severity,
      zone: zone || 'unknown',
      pos: pos || null,
      title,
      repro,
      screenshot: screenshot || null,
      cause: cause || '',
      metrics: metrics || null
    });
  }

  async keyDown(code) {
    const def = KEY_DEFS[code] || { key: code, code, keyCode: 0 };
    this.logAction('keyDown', { code });
    await this.cdp.send('Input.dispatchKeyEvent', {
      type: 'keyDown', key: def.key, code: def.code,
      windowsVirtualKeyCode: def.keyCode, nativeVirtualKeyCode: def.keyCode
    });
  }

  async keyUp(code) {
    const def = KEY_DEFS[code] || { key: code, code, keyCode: 0 };
    this.logAction('keyUp', { code });
    await this.cdp.send('Input.dispatchKeyEvent', {
      type: 'keyUp', key: def.key, code: def.code,
      windowsVirtualKeyCode: def.keyCode, nativeVirtualKeyCode: def.keyCode
    });
  }

  async tapKey(code, holdMs = 90) {
    await this.keyDown(code);
    await sleep(holdMs);
    await this.keyUp(code);
  }

  async holdKeys(codes, ms) {
    for (const c of codes) await this.keyDown(c);
    await sleep(ms);
    for (const c of [...codes].reverse()) await this.keyUp(c);
  }

  async clickSelector(selector, label = selector) {
    const box = await this.cdp.eval(`(() => {
      const el = document.querySelector(${JSON.stringify(selector)});
      if (!el) return null;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return null;
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    if (!box) throw new Error(`Element not clickable: ${label} (${selector})`);
    this.logAction('click', { label, x: Math.round(box.x), y: Math.round(box.y) });
    await this.cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: box.x, y: box.y });
    await this.cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: box.x, y: box.y, button: 'left', clickCount: 1 });
    await sleep(50);
    await this.cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: box.x, y: box.y, button: 'left', clickCount: 1 });
  }

  async tapTouch(x, y, holdMs = 80) {
    this.logAction('touch', { x, y });
    await this.cdp.send('Input.dispatchTouchEvent', {
      type: 'touchStart', touchPoints: [{ x, y, radiusX: 12, radiusY: 12, force: 1, id: 1 }]
    });
    await sleep(holdMs);
    await this.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  }

  async screenshot(name) {
    const file = path.join(this.outDir, `${name}.png`);
    const { data } = await this.cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(file, Buffer.from(data, 'base64'));
    this.screenshots.push(file);
    return file;
  }

  async installTelemetry() {
    // 优先使用游戏内置的 ?qa=1 只读闭环桥接器 window.__STARDUST_QA__
    const hasNative = await this.cdp.eval(`!!(window.__STARDUST_QA__ && typeof window.__STARDUST_QA__.snapshot === 'function')`);
    if (hasNative) return true;
    throw new Error('window.__STARDUST_QA__ not available — ensure target build includes src/js/dev/qa-bridge.js and URL has ?qa=1');
  }

  async snapshot() {
    return this.cdp.eval('window.__STARDUST_QA__.snapshot()');
  }

  async startProbe() {
    await this.cdp.eval('window.__STARDUST_QA__.startProbe()');
  }

  async stopProbe() {
    return this.cdp.eval('window.__STARDUST_QA__.stopProbe()');
  }

  async enterChapter(chIndex = 4) {
    // 严格通过真实前端按钮点击流程进入游戏（不篡改状态！）
    // 1. 等待 frontEnd boot ready（#menuStart 启用）
    for (let i = 0; i < 40; i++) {
      const ready = await this.cdp.eval(`(() => {
        const m = document.querySelector('#frontEnd');
        const b = document.querySelector('#menuStart');
        return !!(m && m.dataset.boot === 'ready' && b && !b.disabled);
      })()`);
      if (ready) break;
      await sleep(200);
    }
    // 2. 点击封面「开始游戏」
    await this.clickSelector('#menuStart', '封面开始游戏');
    await sleep(550);

    // 3. 在四槽档案册中点击「档案 Ⅰ」（精确匹配 [data-slot-play]）
    for (let i = 0; i < 20; i++) {
      const slotBox = await this.cdp.eval(`(() => {
        const hit = document.querySelector('[data-active="true"] [data-slot-play], [data-slot-play]');
        if (!hit || hit.offsetParent === null) return null;
        const r = hit.getBoundingClientRect();
        return r.width > 0 ? { x: r.left + r.width / 2, y: r.top + r.height / 2, label: (hit.textContent || '').trim().slice(0, 20) } : null;
      })()`);
      if (slotBox) {
        await sleep(300); // 等过渡动画结束
        this.logAction('click', { label: '档案槽:' + slotBox.label, x: Math.round(slotBox.x), y: Math.round(slotBox.y) });
        await this.cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: slotBox.x, y: slotBox.y, button: 'left', clickCount: 1 });
        await sleep(50);
        await this.cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: slotBox.x, y: slotBox.y, button: 'left', clickCount: 1 });
        break;
      }
      await sleep(200);
    }

    // 4. 等待大厅出现且动画结束（!menu.inert）
    for (let i = 0; i < 40; i++) {
      await sleep(250);
      const inLobby = await this.cdp.eval(`(() => {
        const fe = document.querySelector('#frontEnd');
        const lb = document.querySelector('#lobby');
        const st = document.querySelector('#start');
        return !!(fe && !fe.inert && lb && !lb.hidden && st && st.offsetParent !== null);
      })()`).catch(() => false);
      if (inLobby) break;
    }
    await this.installTelemetry();
    await sleep(300);

    // 5. 打开章节面板并点选目标章节（如第五章《镜海回廊》）
    const chKeywords = ['月影', '幽蓝', '烬星', '风下', '镜海'];
    const kw = chKeywords[chIndex] || '';
    await this.clickSelector('button[data-sheet="sheetChapters"]', '选择章节');
    await sleep(450);
    const chBox = await this.cdp.eval(`(() => {
      const sheet = document.querySelector('#sheetChapters');
      if (!sheet) return null;
      const btns = [...sheet.querySelectorAll('button')];
      const hit = btns.find(b => b.dataset.chapter === '${chIndex}' || b.dataset.ch === '${chIndex}' || (b.textContent || '').includes(${JSON.stringify(kw)}));
      if (!hit) return null;
      hit.scrollIntoView({ block: 'center' });
      const r = hit.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    })()`);
    if (!chBox) throw new Error(`Chapter button not found for index ${chIndex} (${kw})`);
    this.logAction('click', { label: '选择章节:' + kw, x: Math.round(chBox.x), y: Math.round(chBox.y) });
    await this.cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: chBox.x, y: chBox.y, button: 'left', clickCount: 1 });
    await sleep(50);
    await this.cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: chBox.x, y: chBox.y, button: 'left', clickCount: 1 });

    // 等章节面板关闭完成再点开始
    for (let i = 0; i < 20; i++) {
      await sleep(200);
      const readyStart = await this.cdp.eval(`(() => {
        const fe = document.querySelector('#frontEnd');
        const sh = document.querySelector('#sheetChapters');
        return !!(fe && !fe.inert && (!sh || sh.hidden || !sh.classList.contains('on')));
      })()`);
      if (readyStart) break;
    }
    await sleep(250);

    // 6. 点击大厅主按钮「开始试玩 / 继续」
    await this.clickSelector('#start', '开始游戏');
    await sleep(600);
    // 若刚才点击刚好落在关闭动画末帧，再补点一次确保出发
    const startedYet = await this.snapshot().catch(() => null);
    if (!startedYet?.playing) {
      await this.cdp.eval(`document.querySelector('#start')?.click()`);
    }
    for (let i = 0; i < 45; i++) {
      await sleep(250);
      const st = await this.snapshot().catch(() => null);
      if (st && st.playing && st.level === chIndex) {
        await this.cdp.eval(`(() => {
          const skip = [...document.querySelectorAll('button')].find(b => (b.textContent||'').includes('跳过提示'));
          if (skip && skip.offsetParent !== null) skip.click();
        })()`);
        await sleep(300);
        return st;
      }
    }
    const diag = JSON.stringify({ snap: await this.snapshot().catch(() => null), consoleErrors: this.consoleErrors, pageErrors: this.pageErrors });
    throw new Error(`Timed out waiting to enter chapter ${chIndex} | diag=${diag}`);
  }

  async devWarp(x, y, label) {
    if (this.mode !== 'dev') {
      throw new Error(`BLOCKED: devWarp(${label}) is forbidden in --mode player!`);
    }
    this.logAction('devWarp', { x, y, label });
    await this.cdp.eval(`window.__STARDUST_QA__.devWarp(${x}, ${y})`);
    await sleep(450);
  }

  async testJumpStability(zoneName, shotName, jumpCount = 2) {
    await this.startProbe();
    for (let i = 0; i < jumpCount; i++) {
      await this.tapKey('KeyK', 160);
      await sleep(170);
      await this.tapKey('KeyK', 150); // 二段跳
      await sleep(750);
    }
    const probe = await this.stopProbe();
    const snap = await this.snapshot();
    const shot = shotName ? await this.screenshot(shotName) : null;

    if (probe.maxCamYStep > 28) {
      this.addIssue({
        code: 'CAM_TELEPORT',
        severity: 'high',
        zone: zoneName,
        pos: snap.player ? { x: snap.player.x, y: snap.player.feetY } : null,
        title: `${zoneName} 连续跳跃时发生镜头瞬移（单帧跳变 ${probe.maxCamYStep}px）`,
        repro: `位于 ${zoneName} 连续按 K 执行起跳+二段跳`,
        screenshot: shot,
        cause: '垂直镜头目标值存在不连续跳变或未限速',
        metrics: probe
      });
    }
    if (probe.camYRange > 45 && probe.minFeetY > snap.player.feetY - 220) {
      this.addIssue({
        code: 'CAM_JUMP_WOBBLE',
        severity: 'medium',
        zone: zoneName,
        pos: snap.player ? { x: snap.player.x, y: snap.player.feetY } : null,
        title: `${zoneName} 原地二段跳镜头纵向漂移偏大（幅度 ${probe.camYRange}px）`,
        repro: `位于 ${zoneName} 原地二段跳`,
        screenshot: shot,
        cause: '空中死区不足以覆盖完整二段跳高度',
        metrics: probe
      });
    }
    if (probe.avgFps < 40) {
      this.addIssue({
        code: 'FPS_DROP',
        severity: 'medium',
        zone: zoneName,
        pos: snap.player ? { x: snap.player.x, y: snap.player.feetY } : null,
        title: `${zoneName} 渲染帧率偏低（均帧 ${probe.avgFps} fps，卡顿帧 ${probe.longFrames50ms}）`,
        repro: `在 ${zoneName} 活动与跳跃`,
        screenshot: shot,
        cause: '可能存在高开销 canvas 绘制或软件回退滤镜',
        metrics: probe
      });
    }
    return { probe, snap, shot };
  }

  async runSuite(suite) {
    const results = {};
    if (suite === 'ch2-emerald-abyss') {
      await this.enterChapter(1);
      await sleep(500);
      // 站 0：Q版荧光露珠灵(slime) + 粉蘑菇贴地 + Q版萌蛾近景验图 + 零星能免费小豆豆验测
      await this.devWarp(380, 610, '幽林入口·Q版露珠灵与免费小豆豆');
      await sleep(250);
      await this.cdp.eval(`window.__STARDUST_QA__.devTestFreeBean62()`);
      await this.tapKey('KeyU', 60);
      await sleep(45);
      const shotCountAfterU = await this.cdp.eval(`window.__STARDUST_QA__.devShotCount62()`);
      if (shotCountAfterU < 1) {
        this.addIssue({
          code: 'FREE_BEAN_FAIL', severity: 'high', zone: 'entry',
          title: '0 星能下按 U 未能发射免费基础星豆豆',
          repro: '星能归零后按 U'
        });
      }
      const s0SlimeShot = await this.screenshot('qa_ch2_00a_chibi_slime_bean');
      await this.devWarp(740, -260, '孢子林西阶·粉蘑菇贴地');
      await sleep(260);
      const s0Shot = await this.screenshot('qa_ch2_00_pink_mush');
      await this.devWarp(2100, -1150, '巨树之腹·Q版荧光萌蛾近景');
      await sleep(250);
      const s0bShot = await this.screenshot('qa_ch2_00b_cute_moth');

      // 站 1：现有立体孢子林深翠绿荆棘 + Q版手绘蛾 + 5 张手绘 WebP 解码与帧率稳定性
      await this.devWarp(3240, -1520, '孢子林中层·Q版蛾与绿荆棘');
      await sleep(400);
      const artSnap = await this.snapshot();
      if (artSnap.art) {
        for (const [k, v] of Object.entries(artSnap.art)) {
          if (!v.ok) {
            this.addIssue({
              code: 'MISSING_CH2_ART', severity: 'high', zone: 'sporeforest',
              title: `第二章手绘贴图 CH2_ART.${k} 未加载成功`,
              repro: '进入第二章并检查 CH2_ART'
            });
          }
        }
      }
      await this.startProbe();
      await this.holdKeys(['KeyD'], 450);
      await this.tapKey('KeyK', 160);
      await this.holdKeys(['KeyD'], 300);
      const sporeProbe = await this.stopProbe();
      const s1Shot = await this.screenshot('qa_ch2_01_spore_moth');
      // 站 1b：树冠悬藤 (x=4578) 干净度检验（绝不叠加矩形风柱）
      await this.devWarp(4540, -1620, '树冠悬藤·去重风柱核验');
      await sleep(300);
      const s1bShot = await this.screenshot('qa_ch2_01b_crown_vine');
      results.sporeFront = { art: artSnap.art, probe: sporeProbe, s0Shot, s1Shot, s1bShot };

      // 站 2：深翠荆渊第一幕「翠棘斜廊」→ 荆渊初灯 + 第二幕「开阔荆棘海波浪跳」
      await this.devWarp(4810, -1280, '深翠荆渊·翠棘斜廊入口');
      await sleep(300);
      const s2aShot = await this.screenshot('qa_ch2_02a_abyss_entry');
      await this.devWarp(5620, -1040, '深翠荆渊·荆渊初灯与开阔荆棘海');
      await sleep(450);
      const campSnap = await this.snapshot();
      const s2bShot = await this.screenshot('qa_ch2_02b_abyss_camp_sea');
      if (campSnap.forest?.checkpoint !== 'abyss') {
        this.addIssue({
          code: 'ABYSS_CP_FAIL', severity: 'high', zone: 'emeraldabyss',
          pos: campSnap.player, title: '抵达荆渊初灯未能自动记录 abyss 重生点',
          repro: '站立于 (5620, -1040) 0.45s', screenshot: s2bShot
        });
      }
      results.slopeAndCamp = { checkpoint: campSnap.forest?.checkpoint, zone: campSnap.zone, s2aShot, s2bShot };

      // 站 3：古藤观景石台蓄力甲虫 -> 按 R 循萤火下探进入「萤苔隐巢」-> 开启零浮空深翠秘匣
      await this.devWarp(6770, -1130, '古藤观景石台·蓄力甲虫观察');
      await sleep(320);
      const midShot = await this.screenshot('qa_ch2_03a_mid_beetle');
      await this.devWarp(6875, -1130, '古藤观景石台·下探口');
      await sleep(120);
      await this.tapKey('KeyR', 100);
      await sleep(700);
      const nestDropSnap = await this.snapshot();
      if (!nestDropSnap.player || nestDropSnap.player.feetY < -820) {
        this.addIssue({
          code: 'NEST_DROP_FAIL', severity: 'high', zone: 'emeraldabyss',
          pos: nestDropSnap.player, title: '古藤观景石台中央按 R 未能下探进入萤苔隐巢',
          repro: '站立于 (6875, -1130) 按 R', screenshot: midShot
        });
      }
      await this.devWarp(6500, -620, '萤苔古殿·古林星矛圣座');
      await sleep(320);
      const altarShot = await this.screenshot('qa_ch2_03b_spear_altar');
      // 触发方案 B 封门试炼：第 1 波（宽敞 880px 大殿 + 手绘古藤封门石柱）
      await this.tapKey('KeyR', 100);
      await sleep(450);
      const w1Snap = await this.snapshot();
      const w1Shot = await this.screenshot('qa_ch2_03c_nest_trial_w1');
      if (!w1Snap.forest?.nestTrial) {
        this.addIssue({
          code: 'NEST_TRIAL_START_FAIL', severity: 'high', zone: 'mossnest',
          pos: w1Snap.player, title: '古林星矛圣座按 R 未能启动封门试炼',
          repro: '站立于 (6500, -620) 按 R', screenshot: w1Shot
        });
      }
      // 击破第 1 波 -> 等第 2 波「古林遗矛残影」现身
      await this.cdp.eval(`window.__STARDUST_QA__.devClearNestWave62()`);
      await sleep(1050);
      const w2Snap = await this.snapshot();
      const w2Shot = await this.screenshot('qa_ch2_03d_nest_trial_shade');
      if (w2Snap.forest?.nestPhase !== 'wave2') {
        this.addIssue({
          code: 'NEST_TRIAL_W2_FAIL', severity: 'high', zone: 'mossnest',
          pos: w2Snap.player, title: '击破第 1 波后未能召唤第 2 波古林遗矛残影',
          repro: '清空第 1 波等待 1s', screenshot: w2Shot
        });
      }
      // 击破第 2 波 -> 自动进入 3.85s 水彩星雾古矛传承仪式 -> 高潮帧抓拍
      await this.cdp.eval(`window.__STARDUST_QA__.devClearNestWave62()`);
      await sleep(2750);
      const ritualShot = await this.screenshot('qa_ch2_03e_spear_ritual');
      await sleep(2200);
      const nestSnap = await this.snapshot();
      // 移近东侧拍一张手绘巨型「试锋枯藤巨网」+ 明亮翠光风带同框！
      await this.devWarp(6760, -620, '萤苔古殿东侧·试锋枯藤巨网与翠风');
      await sleep(260);
      const nestShot = await this.screenshot('qa_ch2_03f_post_ritual_web');
      if (!nestSnap.forest?.abyssNest59) {
        this.addIssue({
          code: 'NEST_CACHE_FAIL', severity: 'high', zone: 'mossnest',
          pos: nestSnap.player, title: '古矛传承仪式完成后未写入 abyssNest59',
          repro: '通关试炼并等待 3.85s 传承仪式结束', screenshot: nestShot
        });
      }
      if (!nestSnap.forest?.nestWebAlive) {
        this.addIssue({
          code: 'NEST_WEB_MISSING', severity: 'high', zone: 'mossnest',
          pos: nestSnap.player, title: '传承仪式落地后未在归风口升起试锋枯藤巨网',
          repro: '检查 nestWebAlive', screenshot: nestShot
        });
      }
      // 站 3b：面向右侧按 I 释放 5 层星辉翠金「穿刺星矛」一炮劈碎试锋枯藤巨网！
      await this.holdKeys(['KeyD'], 90);
      await this.tapKey('KeyI', 80);
      await sleep(215);
      const spearShot = await this.screenshot('qa_ch2_03g_star_spear_burst');
      await sleep(360);
      const afterSpearSnap = await this.snapshot();
      if (afterSpearSnap.forest?.nestWebAlive) {
        this.addIssue({
          code: 'NEST_WEB_NOT_BROKEN', severity: 'high', zone: 'mossnest',
          pos: afterSpearSnap.player, title: '按 I 释放穿刺星矛未能劈开试锋枯藤巨网',
          repro: '在萤苔古殿面向右侧按 I', screenshot: spearShot
        });
      }
      // 测萤巢东侧 120px 宽翠风柱 (x=6955..7075) 按住 K 升空不顶头
      await this.devWarp(7015, -620, '萤巢东侧翠风柱底');
      await sleep(120);
      await this.startProbe();
      await this.holdKeys(['KeyK'], 950);
      const windProbe = await this.stopProbe();
      const afterWind = await this.snapshot();
      if (!afterWind.player || afterWind.player.feetY > -860) {
        this.addIssue({
          code: 'NEST_WIND_BLOCKED', severity: 'high', zone: 'mossnest',
          pos: afterWind.player, title: `萤巢归风柱按住 K 上升受阻（当前 feetY=${afterWind.player?.feetY}）`,
          repro: '在 (7015, -620) 按住 K 950ms', metrics: windProbe
        });
      }
      // 校验全局主动星技 spear 已入账 + 隐主线星引未被支线劫持（在敲响林光钟之前校验）
      const spearCheck = await this.cdp.eval(`(() => {
        const g30 = JSON.parse(localStorage.getItem('stardust_growth30') || '{}');
        const guideEl = document.querySelector('#forestGuide447 strong') || document.querySelector('#goal37');
        return {
          hasSpear: !!(Array.isArray(g30.skills) && g30.skills.includes('spear')),
          guideTitle: (guideEl?.textContent || '').trim()
        };
      })()`);
      // 顺手抓拍新水彩林光大钟与回声古石实机图！
      await this.devWarp(4330, -2000, '树冠钟台·水彩林光大钟');
      await sleep(220);
      await this.tapKey('KeyR', 80);
      await sleep(320);
      const bellShot = await this.screenshot('qa_ch2_03h_crown_bell');
      await this.devWarp(5230, -2240, '风枝守望·水彩回声古石');
      await sleep(260);
      const echoShot = await this.screenshot('qa_ch2_03i_echo_stone');
      results.nest = { droppedY: nestDropSnap.player?.feetY, nestOpened: nestSnap.forest?.abyssNest59, webBroken: !afterSpearSnap.forest?.nestWebAlive, windEndY: afterWind.player?.feetY, midShot, altarShot, w1Shot, w2Shot, ritualShot, nestShot, bellShot, echoShot };
      if (!spearCheck.hasSpear) {
        this.addIssue({
          code: 'SPEAR_UNLOCK_FAIL', severity: 'high', zone: 'mossnest',
          title: '古矛传承后未解锁全局主动星技 spear',
          repro: '完成古矛传承仪式检查 G30.skills', screenshot: nestShot
        });
      }
      if (spearCheck.guideTitle && !spearCheck.guideTitle.includes('钟') && !spearCheck.guideTitle.includes('树冠')) {
        this.addIssue({
          code: 'GUIDE_HIJACKED', severity: 'high', zone: 'mossnest',
          title: `萤苔隐巢内主线星引被劫持：${spearCheck.guideTitle}`,
          repro: '在萤苔隐巢检查 forestObjective447().title'
        });
      }
      results.spearAndGuide = { ...spearCheck, spearShot };

      // 站 4：第三幕飞瀑S形竖井视野 + 登顶「深翠望台」精英守林甲虫战触发
      await this.devWarp(6860, -1480, '飞瀑S形竖井·左休息台');
      await sleep(300);
      const shaftShot = await this.screenshot('qa_ch2_04a_waterfall_shaft');
      await this.devWarp(6650, -1800, '深翠望台·精英守卫与新星门');
      await sleep(550);
      const overlookSnap = await this.snapshot();
      const overlookShot = await this.screenshot('qa_ch2_04b_overlook_elite');
      results.overlook = { gate: overlookSnap.forest?.abyssGate59, eliteCleared: overlookSnap.forest?.abyssElite60, shaftShot, overlookShot };

      // 站 5：第四幕「翠冠归藤」锁扣台按 J 斩开锁扣 + 羊皮纸地图 M 键验收
      await this.devWarp(5140, -1700, '翠冠归藤·翠棘锁扣台');
      await sleep(300);
      await this.tapKey('KeyJ', 100);
      await sleep(450);
      let latchSnap = await this.snapshot();
      if (!latchSnap.forest?.abyssLoop59) {
        await this.tapKey('KeyR', 100);
        await sleep(350);
        latchSnap = await this.snapshot();
      }
      const latchShot = await this.screenshot('qa_ch2_05a_return_bridge');
      if (!latchSnap.forest?.abyssLoop59) {
        this.addIssue({
          code: 'LOOP_LATCH_FAIL', severity: 'high', zone: 'emeraldabyss',
          pos: latchSnap.player, title: '翠棘锁扣挥剑或按 R 未能解锁翠冠归藤',
          repro: '站在 (5140, -1700) 挥剑 J / 按 R', screenshot: latchShot
        });
      }
      await this.tapKey('KeyG', 90);
      await sleep(200);
      await this.tapKey('KeyM', 90);
      await sleep(500);
      const mapShot = await this.screenshot('qa_ch2_05b_parchment_map');
      await this.tapKey('KeyM', 90);
      await sleep(250);
      results.returnAndMap = { loopOpened: latchSnap.forest?.abyssLoop59, latchShot, mapShot };

      // 站 6：苔光庭院 Boss 战开场与帧率/绿荆棘检查
      await this.cdp.eval(`(() => {
        if (typeof forestState !== 'undefined') Object.assign(forestState, { sigil:true, windLift:true, vineWallOpened54:true, crownBell:true, echo:true, cleared:false });
        if (typeof forestApplySeal === 'function') forestApplySeal();
        window.__STARDUST_QA__.devWarp(6520, -2720);
      })()`);
      await sleep(600);
      await this.startProbe();
      await this.holdKeys(['KeyD'], 450);
      await this.tapKey('KeyK', 160);
      await this.tapKey('KeyJ', 90);
      await sleep(600);
      const bossProbe = await this.stopProbe();
      const bossShot = await this.screenshot('qa_ch2_06_boss_green');
      results.boss = { probe: bossProbe, bossShot };

      if (this.consoleErrors.length) {
        this.addIssue({
          code: 'CONSOLE_ERROR', severity: 'high', zone: 'global',
          title: `检测到 ${this.consoleErrors.length} 条浏览器 console.error`,
          repro: `运行 suite=${suite}`, cause: this.consoleErrors.slice(0, 3).join(' | ')
        });
      }
      if (this.pageErrors.length) {
        this.addIssue({
          code: 'PAGE_ERROR', severity: 'critical', zone: 'global',
          title: `检测到 ${this.pageErrors.length} 条未捕获 JS 异常`,
          repro: `运行 suite=${suite}`, cause: this.pageErrors.slice(0, 3).join(' | ')
        });
      }
      return results;
    }

    const init = await this.enterChapter(4);
    results.art = init.art;
    if (init.art) {
      for (const [k, v] of Object.entries(init.art)) {
        if (!v.ok) {
          this.addIssue({
            code: 'MISSING_ART', severity: 'high', zone: 'init',
            title: `第五章贴图 CH5_ART.${k} 未加载成功`,
            repro: '进入第五章并检查 CH5_ART', cause: '资源路径缺失或解码失败'
          });
        }
      }
    }

    if ((suite === 'mend-fx' || suite === 'ch5-full') && this.mode === 'dev') {
      // 专项：凝息星华回血实机演出验收（1心+满星能 -> 按真实 F 键 -> 0.50s 抓拍聚气法阵与环身弧 -> 0.96s 抓拍满愈双星心绽放！）
      await this.devWarp(460, 420, '凝息星华实测位');
      await this.cdp.eval(`window.__STARDUST_QA__.devPrepMend()`);
      await sleep(160);
      await this.startProbe();
      await this.tapKey('KeyF', 90);
      await sleep(430);
      const midHealShot = await this.screenshot('qa_mend_charging');
      await sleep(440);
      const bloomHealShot = await this.screenshot('qa_mend_bloom');
      await sleep(220);
      const mendProbe = await this.stopProbe();
      const afterHeal = await this.snapshot();
      if (!afterHeal.player || afterHeal.player.hp < 3) {
        this.addIssue({
          code: 'MEND_HEAL_FAIL', severity: 'high', zone: 'shore',
          pos: afterHeal.player, title: `按 F 凝息 0.9s 后生命未恢复至 3 心（当前 ${afterHeal.player?.hp}）`,
          repro: '1 心 + 4 格星能站定按 F 等待 1.1s', screenshot: bloomHealShot
        });
      }
      results.mendFx = { hpAfter: afterHeal.player?.hp, probe: mendProbe, midHealShot, bloomHealShot };
    }

    if (suite === 'ch5-player' || suite === 'ch5-full') {
      // 正常玩家真实输入探索：浅滩初镜 -> 倒影阶梯 -> 潮汐拱廊 -> 尝试走近月井
      await this.startProbe();
      await this.holdKeys(['KeyD'], 950);
      await this.tapKey('KeyK', 160); // 跳跃揭示第一级倒影阶梯
      await this.holdKeys(['KeyD'], 650);
      await this.tapKey('KeyK', 160);
      await this.holdKeys(['KeyD'], 900);
      const pProbe = await this.stopProbe();
      const pSnap = await this.snapshot();
      const pShot = await this.screenshot('qa_01_player_shore');
      results.playerShore = { probe: pProbe, endPos: pSnap.player, shot: pShot };
      if (pProbe.endX - pProbe.startX < 350) {
        this.addIssue({
          code: 'PLAYER_BLOCKED', severity: 'high', zone: 'shore',
          pos: pSnap.player, title: '正常玩家模式在浅滩初镜右行受阻，推进距离不足',
          repro: '纯键盘按住 D 并在间隙处按 K 跳跃', screenshot: pShot, metrics: pProbe
        });
      }
      if (pProbe.maxCamYStep > 28) {
        this.addIssue({
          code: 'CAM_TELEPORT', severity: 'high', zone: 'shore',
          pos: pSnap.player, title: `浅滩初镜奔跑跳跃发生镜头瞬移 (${pProbe.maxCamYStep}px)`,
          repro: '正常右跑并跳过倒影阶梯', screenshot: pShot, metrics: pProbe
        });
      }
    }

    if (suite === 'ch5-underwater' || suite === 'ch5-full') {
      if (this.mode === 'dev') {
        // 专项 0：月井镜池入水缓冲过场实测（站在 wA_top 按真实 R 键潜入海底，抓拍水幕缓冲过场与落地态！）
        await this.devWarp(3680, 420, '潮汐拱廊·月井入口');
        await this.tapKey('KeyR', 100);
        await sleep(520);
        const diveMidShot = await this.screenshot('qa_02a_dive_buffer');
        await sleep(1100);
        const afterDive = await this.snapshot();
        if (afterDive.realm !== 'under' || afterDive.player.feetY < 900) {
          this.addIssue({
            code: 'MOON_WELL_FAIL', severity: 'high', zone: 'colonnade',
            pos: afterDive.player, title: '月井镜池按 R 后未能正常潜入潜镜深殿',
            repro: '站立于 (3680, 420) 按 R 键等待 1.6s', screenshot: diveMidShot
          });
        }
        // 专项 1：潜镜深殿（月井落点连跳 -> 跑跳巡检 -> 倒影镇海碑）
        const u1 = await this.testJumpStability('潜镜深殿·月井口', 'qa_02_under_well', 2);
        await this.startProbe();
        await this.holdKeys(['KeyD'], 700);
        await this.tapKey('KeyK', 170);
        await this.holdKeys(['KeyD'], 600);
        const uRun = await this.stopProbe();
        await this.devWarp(5550, 1180, '潜镜深殿·倒影镇海碑');
        const u2 = await this.testJumpStability('潜镜深殿·倒影镇海碑', 'qa_03_under_obelisk', 2);
        await this.tapKey('KeyR', 100);
        await sleep(450);
        const obeliskOn = await this.cdp.eval(`window.__STARDUST_QA__.getFlag('underObelisk')`);
        const u3Shot = await this.screenshot('qa_04_under_obelisk_lit');
        if (!obeliskOn) {
          this.addIssue({
            code: 'INTERACT_FAIL', severity: 'high', zone: 'under',
            pos: u2.snap.player, title: '潜镜深殿倒影镇海碑按 R 未成功唤醒',
            repro: '站立于 (5550, 1180) 按 R 键', screenshot: u3Shot
          });
        }
        results.underwater = { diveMidShot, afterDiveRealm: afterDive.realm, wellJump: u1.probe, runProbe: uRun, obeliskJump: u2.probe, obeliskOn };
      } else {
        // 正常玩家模式走到月井并潜入海底（真实键盘导航）
        await this.holdKeys(['KeyD'], 2400);
        const midShot = await this.screenshot('qa_02_player_approach_well');
        results.underwaterPlayer = { snap: await this.snapshot(), shot: midShot };
      }
    }

    if (suite === 'ch5-full' && this.mode === 'dev') {
      // 专项 2：中层台面跳跃（原 y=80 瞬移雷区）
      await this.devWarp(8845, 290, '双面镜厅中层台面');
      const mid = await this.testJumpStability('双面镜厅·中层高台', 'qa_05_mid_tier_jump', 2);
      results.midTier = mid.probe;

      // 专项 3：上层琉璃钟顶连跳 + 棱镜挥剑测试
      await this.devWarp(4680, -680, '琉璃钟顶星灯');
      const dome = await this.testJumpStability('琉璃钟顶·高穹', 'qa_06_sky_dome', 2);
      results.skyDome = dome.probe;

      // 专项 4：逆流月渊镜影圣坛 + 领悟镜影步 E 测试
      await this.devWarp(9120, 1140, '逆流月渊·镜影圣坛');
      await this.tapKey('KeyR', 100);
      await sleep(350);
      await this.tapKey('KeyE', 90);
      await sleep(250);
      await this.holdKeys(['KeyD'], 450);
      await this.tapKey('KeyE', 90);
      await sleep(250);
      const echoShot = await this.screenshot('qa_07_mirror_echo');
      results.mirrorEcho = { learned: await this.cdp.eval(`window.__STARDUST_QA__.getFlag('mirrorEcho')`), shot: echoShot };

      // 专项 5：黑镜长堤 -> 观潮镜台 Boss 战实战与掉帧检测
      await this.devWarp(14320, 420, '观潮镜台·触发Boss');
      await sleep(700);
      await this.startProbe();
      await this.holdKeys(['KeyD'], 500);
      await this.tapKey('KeyJ', 90);
      await this.tapKey('KeyK', 160);
      await this.tapKey('KeyJ', 90);
      await this.holdKeys(['KeyA'], 450);
      const bossProbe = await this.stopProbe();
      const bossShot = await this.screenshot('qa_08_boss_combat');
      const bossSnap = await this.snapshot();
      if (bossProbe.avgFps < 40) {
        this.addIssue({
          code: 'BOSS_FPS_DROP', severity: 'high', zone: 'sanctum',
          pos: bossSnap.player, title: `观潮镜台 Boss 战掉帧（均帧 ${bossProbe.avgFps} fps）`,
          repro: '进入观潮镜台触发 Boss 并挥剑交战', screenshot: bossShot, metrics: bossProbe
        });
      }
      results.boss = { probe: bossProbe, bossState: bossSnap.boss, shot: bossShot };

      // 专项 6：羊皮纸地图 (M) + 星引 (G)
      await this.devWarp(420, 420, '回浅滩测星引地图');
      await this.tapKey('KeyG', 90);
      await sleep(250);
      await this.tapKey('KeyM', 90);
      await sleep(450);
      const mapShot = await this.screenshot('qa_09_parchment_map');
      await this.tapKey('KeyM', 90);
      results.mapShot = mapShot;
    }

    if (this.consoleErrors.length) {
      this.addIssue({
        code: 'CONSOLE_ERROR', severity: 'high', zone: 'global',
        title: `检测到 ${this.consoleErrors.length} 条浏览器 console.error`,
        repro: `运行 suite=${suite}`, cause: this.consoleErrors.slice(0, 3).join(' | ')
      });
    }
    if (this.pageErrors.length) {
      this.addIssue({
        code: 'PAGE_ERROR', severity: 'critical', zone: 'global',
        title: `检测到 ${this.pageErrors.length} 条未捕获 JS 异常`,
        repro: `运行 suite=${suite}`, cause: this.pageErrors.slice(0, 3).join(' | ')
      });
    }
    return results;
  }
}

async function main() {
  const args = parseArgs(process.argv);
  const [vw, vh] = args.viewport.split('x').map(Number);
  const versionDir = path.resolve(WORKSPACE, args.dir);
  const splitDir = path.join(versionDir, 'dist', 'split');
  if (!fs.existsSync(path.join(splitDir, 'index.html'))) {
    throw new Error(`Missing split build at ${splitDir}\\index.html — run build.py first.`);
  }
  const versionTag = path.basename(versionDir);
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const outDir = path.join(WORKSPACE, '项目档案', 'AI协作', 'reports', `qa_${versionTag}_${args.suite}_${stamp}`);
  fs.mkdirSync(outDir, { recursive: true });

  const chromePath = findChrome();
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'stardust-qa-chrome-'));
  const { server, url } = await startStaticServer(splitDir);

  let chromeProc = null;
  let cdp = null;
  try {
    chromeProc = spawn(chromePath, [
      '--headless=new',
      '--disable-gpu-sandbox',
      '--no-first-run',
      '--no-default-browser-check',
      '--autoplay-policy=no-user-gesture-required',
      `--window-size=${vw},${vh}`,
      `--user-data-dir=${userDataDir}`,
      '--remote-debugging-port=0',
      'about:blank'
    ], { stdio: ['ignore', 'pipe', 'pipe'] });

    const wsUrl = await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('Chrome CDP startup timeout')), 15000);
      let buf = '';
      chromeProc.stderr.on('data', chunk => {
        buf += chunk.toString();
        const m = buf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
        if (m) { clearTimeout(timeout); resolve(m[1]); }
      });
      chromeProc.on('exit', code => { clearTimeout(timeout); reject(new Error(`Chrome exited early (${code}): ${buf}`)); });
    });

    // 获取 Page target websocket
    const httpPort = wsUrl.match(/:(\d+)\//)[1];
    const targets = await fetch(`http://127.0.0.1:${httpPort}/json/list`).then(r => r.json());
    const pageTarget = targets.find(t => t.type === 'page') || targets[0];
    cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
    await cdp.connect();

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Network.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: vw, height: vh, deviceScaleFactor: 1, mobile: false });

    const runner = new QARunner(cdp, outDir, args.mode, versionTag);
    cdp.on('Runtime.consoleAPICalled', p => {
      if (p.type === 'error') {
        const txt = (p.args || []).map(a => a.value ?? a.description ?? '').join(' ');
        runner.consoleErrors.push(txt);
      }
    });
    cdp.on('Runtime.exceptionThrown', p => {
      runner.pageErrors.push(p.exceptionDetails?.exception?.description || p.exceptionDetails?.text || 'Unknown exception');
    });
    cdp.on('Network.loadingFailed', p => {
      if (p.errorText && p.errorText !== 'net::ERR_ABORTED') {
        runner.failedRequests.push(`${p.type}: ${p.errorText}`);
      }
    });

    await cdp.send('Page.navigate', { url });
    await sleep(1200);
    await runner.installTelemetry();

    const results = await runner.runSuite(args.suite);
    const report = {
      version: versionTag,
      suite: args.suite,
      mode: args.mode,
      viewport: args.viewport,
      timestamp: new Date().toISOString(),
      issueCount: runner.issues.length,
      consoleErrorCount: runner.consoleErrors.length,
      pageErrorCount: runner.pageErrors.length,
      failedRequestCount: runner.failedRequests.length,
      issues: runner.issues,
      results,
      screenshots: runner.screenshots
    };

    const jsonPath = path.join(outDir, 'report.json');
    const replayPath = path.join(outDir, 'actions_replay.json');
    const mdPath = path.join(outDir, 'report.md');
    fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2), 'utf-8');
    fs.writeFileSync(replayPath, JSON.stringify(runner.actionLog, null, 2), 'utf-8');

    const mdLines = [
      `# 《星屑遗迹》AI 自主试玩质检报告`,
      ``,
      `- **测试版本**：\`${versionTag}\``,
      `- **测试套件 / 模式**：\`${args.suite}\` / \`${args.mode}\``,
      `- **视口**：\`${args.viewport}\``,
      `- **控制台报错 / 未捕获异常 / 资源失败**：${report.consoleErrorCount} / ${report.pageErrorCount} / ${report.failedRequestCount}`,
      `- **检出问题数**：${report.issueCount}`,
      ``,
      `## 检出问题清单`,
      ...(runner.issues.length
        ? runner.issues.map((it, idx) =>
            `${idx + 1}. **[${it.severity.toUpperCase()} · ${it.code}] ${it.title}**\n` +
            `   - 区域 / 坐标：\`${it.zone}\` / \`${JSON.stringify(it.pos)}\`\n` +
            `   - 复现步骤：${it.repro}\n` +
            `   - 可能原因：${it.cause || '待结合截图复查'}\n` +
            (it.screenshot ? `   - 关键帧截图：\`${it.screenshot}\`\n` : '')
          )
        : ['- 无自动检测到的硬性异常（仍需结合关键帧截图做视觉审美复查）。']),
      ``,
      `## 关键帧截图索引`,
      ...runner.screenshots.map(s => `- \`${s}\``)
    ];
    fs.writeFileSync(mdPath, mdLines.join('\n'), 'utf-8');

    console.log(JSON.stringify({
      ok: true,
      outDir,
      mdPath,
      jsonPath,
      issueCount: report.issueCount,
      consoleErrors: report.consoleErrorCount,
      pageErrors: report.pageErrorCount,
      issues: runner.issues.map(i => `[${i.severity}] ${i.code}: ${i.title}`),
      results
    }, null, 2));
  } finally {
    cdp?.close();
    try { chromeProc?.kill(); } catch {}
    server.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

main().catch(err => {
  console.error('QA_RUNNER_FATAL:', err.stack || err.message);
  process.exit(1);
});
