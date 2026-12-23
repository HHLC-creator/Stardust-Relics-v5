// ================= 预览42：星环圆形槽位 · 蓄力斩免耗星能 · 镶嵌动效与音效 =================
(() => {
  // 1) WebAudio 镶嵌/卸下/刻印合成音效（复用游戏轻混响通道，尊重静音开关）
  function v42EnsureAudio() {
    try {
      if (typeof muted !== 'undefined' && muted) return false;
      if (typeof initAudio === 'function' && (typeof music === 'undefined' || !music)) initAudio();
      if (typeof music !== 'undefined' && music && music.state === 'suspended') {
        music.resume().catch(() => {});
      }
      return typeof g30Out === 'function' && !!g30Out();
    } catch { return false; }
  }

  const V42S = {
    socketIn(kind) {
      if (!v42EnsureAudio()) return;
      try {
        // v5.10.1 预览70：大幅增强星纹/星技镶嵌质感与清晰响度（约 2.8x，受游戏音效总滑杆控制）
        g30Voice(kind === 'spear' ? 659.3 : kind === 'double' ? 523.3 : 587.3, 0, 0.28, 0.044, [1, 2], [1, 0.32], 0.012, 'sine');
        g30Noise(0.008, 0.14, 0.024, 2400, 1.5, 'bandpass');
        g30Noise(0.115, 0.06, 0.105, 3900, 4.0, 'bandpass');
        g30Voice(kind === 'spear' ? 1568 : 1318.5, 0.115, 0.52, 0.072, [1, 2.76, 5.4], [1, 0.44, 0.16], 0.002, 'sine');
        g30Voice(kind === 'spear' ? 246.9 : 196, 0.115, 0.18, 0.088, [1, 2], [1, 0.25], 0.002, 'triangle');
        const chord = kind === 'spear'
          ? [659.3, 987.8, 1318.5, 1975.5]
          : kind === 'double'
            ? [587.3, 880, 1174.7, 1760]
            : [659.3, 987.8, 1318.5, 1975.5];
        chord.forEach((f, idx) => {
          g30Voice(f, 0.15 + idx * 0.035, 1.35 - idx * 0.12, 0.044, [1, 2], [1, 0.24], 0.01, 'sine');
        });
      } catch {}
    },
    socketOut() {
      if (!v42EnsureAudio()) return;
      try {
        g30Noise(0, 0.13, 0.036, 1800, 1.8, 'bandpass');
        g30Voice(880, 0, 0.26, 0.052, [1, 2], [1, 0.22], 0.004, 'sine');
        g30Voice(523.3, 0.065, 0.38, 0.046, [1, 2], [1, 0.18], 0.008, 'sine');
      } catch {}
    },
    equip(kind) { this.socketIn(kind); },
    unequip() { this.socketOut(); },
    engrave() {
      if (!v42EnsureAudio()) return;
      try {
        g30Noise(0, 0.08, 0.078, 4400, 3.8, 'bandpass');
        [523.3, 659.3, 784, 1046.5, 1568].forEach((f, i) => {
          g30Voice(f, i * 0.045, 1.45, 0.048, [1, 2, 3], [1, 0.28, 0.1], 0.01, 'sine');
        });
      } catch {}
    },
    tick() {
      if (!v42EnsureAudio()) return;
      try {
        g30Voice(1661.2, 0, 0.075, 0.016, [1, 2], [1, 0.16], 0.003, 'sine');
      } catch {}
    }
  };
  window.__v42Sfx = V42S;

  // 2) 槽位镶嵌叠加 Canvas 粒子与星光轨迹动效
  let v42FxRAF = 0;
  let v42FxParticles = [];
  let v42FxRings = [];
  let v42FxBeam = null;

  function v42EnsureCanvas() {
    const folio = bag459.querySelector('.folio4510');
    if (!folio) return null;
    let cv = document.getElementById('v42FxCanvas');
    if (!cv) {
      cv = document.createElement('canvas');
      cv.id = 'v42FxCanvas';
      cv.setAttribute('aria-hidden', 'true');
      folio.appendChild(cv);
    }
    const r = folio.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.round(r.width * dpr));
    const h = Math.max(1, Math.round(r.height * dpr));
    if (cv.width !== w || cv.height !== h) {
      cv.width = w;
      cv.height = h;
    }
    return { cv, folioRect: r, dpr };
  }

  function v42StartFxLoop() {
    if (v42FxRAF) return;
    let last = performance.now();
    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const cv = document.getElementById('v42FxCanvas');
      if (!cv || !bagOpen459) {
        v42FxRAF = 0;
        v42FxParticles = [];
        v42FxRings = [];
        v42FxBeam = null;
        return;
      }
      const ctx = cv.getContext('2d');
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cv.width / dpr, cv.height / dpr);

      if (v42FxBeam) {
        const b = v42FxBeam;
        b.t += dt;
        const p = Math.min(1, b.t / b.dur);
        const ease = 1 - Math.pow(1 - p, 3);
        const mx = (b.sx + b.tx) * 0.5;
        const my = Math.min(b.sy, b.ty) - 42;
        const inv = 1 - ease;
        const x = inv * inv * b.sx + 2 * inv * ease * mx + ease * ease * b.tx;
        const y = inv * inv * b.sy + 2 * inv * ease * my + ease * ease * b.ty;
        b.trail.push({ x, y });
        if (b.trail.length > 16) b.trail.shift();
        for (let i = 0; i < b.trail.length; i++) {
          const pt = b.trail[i];
          const k = (i + 1) / b.trail.length;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2 + k * 5, 0, Math.PI * 2);
          ctx.fillStyle = b.color;
          ctx.globalAlpha = k * (1 - p * 0.35) * 0.78;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(x, y, 6.2, 0, Math.PI * 2);
        ctx.fillStyle = '#fff9e6';
        ctx.fill();
        if (p >= 1) {
          if (b.onArrive) b.onArrive();
          v42FxBeam = null;
        }
      }

      for (const rg of v42FxRings) {
        rg.t += dt;
        const p = Math.min(1, rg.t / rg.dur);
        const ease = 1 - Math.pow(1 - p, 3);
        const rad = rg.r0 + (rg.r1 - rg.r0) * ease;
        ctx.save();
        ctx.globalAlpha = (1 - p) * rg.alpha;
        ctx.strokeStyle = rg.color;
        ctx.lineWidth = Math.max(0.8, rg.lw * (1 - p * 0.65));
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, rad, 0, Math.PI * 2);
        ctx.stroke();
        if (rg.dashed) {
          ctx.setLineDash([4, 6]);
          ctx.beginPath();
          ctx.arc(rg.x, rg.y, rad * 0.84, p * 1.4, p * 1.4 + Math.PI * 1.7);
          ctx.stroke();
        }
        ctx.restore();
      }
      v42FxRings = v42FxRings.filter(r => r.t < r.dur);

      for (const pt of v42FxParticles) {
        pt.t += dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= Math.pow(0.08, dt);
        pt.vy *= Math.pow(0.08, dt);
        pt.vy += pt.g * dt;
        const a = Math.max(0, 1 - pt.t / pt.dur);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = pt.color;
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.rot + pt.t * 4);
        if (pt.star) {
          const s = pt.size * (0.4 + 0.6 * a);
          ctx.beginPath();
          ctx.moveTo(0, -s * 1.6);
          ctx.lineTo(s * 0.45, -s * 0.45);
          ctx.lineTo(s * 1.6, 0);
          ctx.lineTo(s * 0.45, s * 0.45);
          ctx.lineTo(0, s * 1.6);
          ctx.lineTo(-s * 0.45, s * 0.45);
          ctx.lineTo(-s * 1.6, 0);
          ctx.lineTo(-s * 0.45, -s * 0.45);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, pt.size * (0.4 + 0.6 * a), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      v42FxParticles = v42FxParticles.filter(p => p.t < p.dur);
      ctx.restore();

      if (v42FxBeam || v42FxRings.length || v42FxParticles.length) {
        v42FxRAF = requestAnimationFrame(step);
      } else {
        v42FxRAF = 0;
      }
    };
    v42FxRAF = requestAnimationFrame(step);
  }

  function v42SpawnBurst(x, y, color, count, outward = true) {
    v42FxRings.push({ x, y, r0: 18, r1: 70, dur: 0.48, t: 0, color: '#fff3ce', lw: 2.4, alpha: 0.9, dashed: false });
    v42FxRings.push({ x, y, r0: 24, r1: 90, dur: 0.62, t: 0, color, lw: 1.5, alpha: 0.72, dashed: true });
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
      const spd = outward ? (95 + Math.random() * 165) : (40 + Math.random() * 70);
      v42FxParticles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (outward ? 0 : 45),
        g: outward ? 24 : -35,
        size: 2.2 + Math.random() * 2.6,
        color: i % 3 === 0 ? '#fff7dc' : color,
        dur: 0.42 + Math.random() * 0.32,
        t: 0,
        rot: Math.random() * Math.PI,
        star: i % 2 === 0
      });
    }
    v42StartFxLoop();
  }

  function v42PlaySocketAnim(mode, relicId, originEl) {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const col = (lore4510[relicId] && lore4510[relicId].color) || '#f1dc9c';
    const slotKey = relicId === 'spear' ? 'art1' : 'ranged';
    const targetNode = document.querySelector('#loadout4510 [data-crest42="' + slotKey + '"]');

    if (mode === 'in') V42S.socketIn(relicId);
    else V42S.socketOut();
    if (reduce || !targetNode) return;

    const setup = v42EnsureCanvas();
    if (!setup) return;
    const { folioRect } = setup;
    const tr = targetNode.getBoundingClientRect();
    const tx = tr.left + tr.width * 0.5 - folioRect.left;
    const ty = tr.top + tr.height * 0.5 - folioRect.top;

    if (mode === 'out') {
      targetNode.classList.remove('socket-out');
      void targetNode.offsetWidth;
      targetNode.classList.add('socket-out');
      v42SpawnBurst(tx, ty, '#9eb99e', 10, false);
      return;
    }

    const triggerImpact = () => {
      const node = document.querySelector('#loadout4510 [data-crest42="' + slotKey + '"]');
      const line = document.querySelector('#loadout4510 .crest42-conduit[data-c="' + slotKey + '"]');
      if (node) {
        node.classList.remove('socket-slam');
        void node.offsetWidth;
        node.classList.add('socket-slam');
      }
      if (line) {
        line.classList.remove('pulse');
        void line.offsetWidth;
        line.classList.add('pulse');
      }
      setTimeout(() => {
        const c2 = document.querySelector('#loadout4510 .crest42-core');
        if (!c2) return;
        c2.classList.remove('pulse');
        void c2.offsetWidth;
        c2.classList.add('pulse');
      }, 120);
      v42SpawnBurst(tx, ty, col, 18, true);
    };

    if (originEl && originEl.getBoundingClientRect) {
      const or = originEl.getBoundingClientRect();
      if (or.width > 0 && or.height > 0) {
        const sx = or.left + or.width * 0.5 - folioRect.left;
        const sy = or.top + or.height * 0.5 - folioRect.top;
        v42FxBeam = { sx, sy, tx, ty, t: 0, dur: 0.16, color: col, trail: [], onArrive: triggerImpact };
        v42StartFxLoop();
        return;
      }
    }
    triggerImpact();
  }

  // 3) 丝之歌式圆形星环纹章图标
  const V42_ICONS = {
    spear:'<svg viewBox="0 0 40 40" width="32" height="32"><path d="M5 35L26 14" stroke="#afffe1" stroke-width="3"/><path d="M36 4L29 19L21 20L22 12Z" fill="#ffe096"/><path d="M36 4L21 20L22 12Z" fill="#8efad6"/></svg>',
    needle: '<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="#f4e6bd" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 50L50 14"/><path d="M40 14h10v10"/><path d="M22 36l6 6"/><circle cx="15" cy="49" r="3" fill="#f4e6bd"/></g></svg>',
    mend: '<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="#9cead2" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 14c8 10 12 18 0 34-12-16-8-24 0-34Z" fill="#9cead228"/><circle cx="32" cy="34" r="4" fill="#e6fff6"/></g></svg>',
    lock: '<svg class="crest42-lock" viewBox="0 0 32 32" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M16 5l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" opacity=".7"/></g></svg>'
  };

  let v42InspectNode = null;

  function v42RenderNodeDetail(kind) {
    const detail = document.getElementById('detail4510');
    if (!detail) return;
    if (kind === 'core') {
      const lv = (typeof G30 !== 'undefined' && G30.needle) ? G30.needle : 1;
      const N = (typeof NEEDLE30 !== 'undefined' && NEEDLE30[lv - 1]) ? NEEDLE30[lv - 1] : { roman: 'I', name: '旧星针', line: '一线星光磨出锋芒。' };
      const [k, f] = typeof g30Stats === 'function' ? g30Stats(lv) : [1, 2.5];
      detail.innerHTML =
        '<div class="det42-emblem">' + V42_ICONS.needle + '</div>' +
        '<small>近战核心 · 星针 ' + N.roman + '</small>' +
        '<h3>' + N.name + '</h3>' +
        '<p>' + N.line + '</p>' +
        '<p class="effect4510">普通挥砍伤害 ' + Math.round(k * 10) + '；按住攻击蓄满松开可释放蓄力斩（伤害 ' + Math.round(f * 10) + '，<b>不消耗星能</b>，以蓄力前摇取舍）。</p>' +
        '<p class="trade4510">普通近战命中积攒星能，可用于站定凝息回心或后续星技。按 B 打开星针与生命锻造。</p>';
    } else if (kind === 'mend') {
      detail.innerHTML =
        '<div class="det42-emblem" style="border-color:#8fe3c877">' + V42_ICONS.mend + '</div>' +
        '<small>常驻共鸣 · 不占槽位</small>' +
        '<h3>凝息</h3>' +
        '<p>「停下脚步，把散在刃口上的星光收回胸口。」</p>' +
        '<p class="effect4510">落地站定 0.9 秒，消耗 4 格星能恢复 2 颗心（按 F 或点击星能旁的凝息键）。</p>' +
        '<p class="trade4510">与主动星技共享星能池，不占用星环上的任何装备槽位；移动或受击会中断。</p>';
    } else if (kind === 'art1' || kind === 'art2') {
      const slotIdx = kind === 'art1' ? 0 : 1;
      const equippedActives = (Array.isArray(G30.equippedSkills) ? G30.equippedSkills : []).filter(id => G30.skills.includes(id));
      const slottedId = equippedActives[slotIdx] || null;
      if (slottedId && lore4510[slottedId]) {
        const info = lore4510[slottedId];
        detail.innerHTML =
          '<div class="det42-emblem">' + (V42_ICONS[slottedId] || sigilIcon4510(slottedId)) + '</div>' +
          '<small>主动星技槽 ' + (slotIdx === 0 ? 'I' : 'II') + ' · 已镶嵌</small>' +
          '<h3>' + info.name + '</h3>' +
          '<p>「' + info.story + '」</p>' +
          '<p class="effect4510">' + info.effect + '</p>' +
          '<p class="trade4510">' + info.trade + '</p>' +
          '<button type="button" id="toggleActiveSlot71">卸下「' + info.name + '」</button>';
        const tbtn = document.getElementById('toggleActiveSlot71');
        if (tbtn) tbtn.onclick = () => {
          g30ToggleSkill(slottedId);
          v42PlaySocketAnim('out', slottedId, tbtn);
          v42InspectNode = kind;
          renderBag459();
          v42RenderNodeDetail(kind);
          srToast21('已从主动星技槽 ' + (slotIdx === 0 ? 'I' : 'II') + ' 卸下「' + info.name + '」', 2200);
        };
      } else {
        const label = slotIdx === 0 ? '主动星技槽 · I' : '主动星技槽 · II';
        detail.innerHTML =
          '<div class="det42-emblem" style="border-color:#78989466"><span style="font-size:26px;color:#9cead2">◇</span></div>' +
          '<small>自由星技槽 · 空槽</small>' +
          '<h3>' + label + '</h3>' +
          '<p>「星环侧翼的通用空座，可自由承托任意已习得的主动星技，不绑定特定技能。」</p>' +
          '<p class="effect4510">在中间「主动星技」栏选中任意已习得星技（如穿刺星矛及后续版本新增星技），按 K 或点击按钮即可镶嵌至此空槽。</p>' +
          '<p class="trade4510">与 12 点远射星纹槽相互独立，可随时自由装卸与更换。</p>';
      }
    } else if (kind === 'ranged') {
      const eq = relics459.equip, eqInfo = eq !== 'none' ? lore4510[eq] : null;
      detail.innerHTML = '<div class="det42-emblem">'+(eqInfo?sigilIcon4510(eq):'<span style="font-size:28px;color:#9ceaff">◇</span>')+'</div>'+
        '<small>12点远射槽 · '+(eqInfo?'已镶嵌':'空槽（免费基础小豆豆）')+'</small>'+
        '<h3>'+(eqInfo?eqInfo.name:'原初星豆')+'</h3>'+
        '<p>'+(eqInfo?eqInfo.story:'零星能消耗的基础轻灵星弹，随时可用。')+'</p>'+
        '<p class="effect4510">'+(eqInfo?eqInfo.effect:'点按 U 随时发射基础星豆，保留 W/S 上下瞄准；装备月轮/苔光后可耗 1 格星能释放强化远程。')+'</p>'+
        (eqInfo?'<button type="button" id="unequipRanged63">卸下当前远射星纹</button>':'');
      const ubtn = document.getElementById('unequipRanged63');
      if (ubtn) ubtn.onclick = () => {
        const prev = relics459.equip;
        relics459.equip = 'none'; saveRelics459();
        v42PlaySocketAnim('out', prev, ubtn);
        renderBag459(); v42RenderNodeDetail('ranged');
        srToast21('已卸下「' + (lore4510[prev]?.name || '远射星纹') + '」· 恢复原初星豆', 2000);
      };
    }
  }

  function v42RenderCrest() {
    const aside = document.getElementById('loadout4510');
    if (!aside) return;
    const eq = relics459.equip;
    const eqInfo = eq !== 'none' ? lore4510[eq] : null;
    const eqColor = eqInfo ? eqInfo.color : '#9ceaff';
    const hasLeaf = forgeBagOwns15('leaf');
    const hasLantern = forgeBagOwns15('lantern');
    const lv = (typeof G30 !== 'undefined' && G30.needle) ? G30.needle : 1;
    const roman = (typeof NEEDLE30 !== 'undefined' && NEEDLE30[lv - 1]) ? NEEDLE30[lv - 1].roman : 'I';

    // 通用主动星技槽：只显示当前已镶嵌的技能；空槽始终保持通用无绑定空位，留给未来所有主动星技！
    const equippedActives = (Array.isArray(G30.equippedSkills) ? G30.equippedSkills : []).filter(id => G30.skills.includes(id));
    const slot1 = equippedActives[0] || null;
    const slot2 = equippedActives[1] || null;
    const slot1Info = slot1 ? lore4510[slot1] : null;
    const slot2Info = slot2 ? lore4510[slot2] : null;
    // 12点远射(129,40), 10点星技I(40,91), 2点星技II(218,91), 8点晨叶(40,191), 4点提灯(218,191), 6点凝息(129,242)
    const svg = `
      <svg class="crest42-svg" viewBox="0 0 258 282" aria-hidden="true">
        <defs>
          <radialGradient id="crestGlow42" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${eqInfo ? eqColor : '#e3cf9a'}" stop-opacity=".22"/>
            <stop offset="65%" stop-color="#193b42" stop-opacity=".06"/>
            <stop offset="100%" stop-color="#08161c" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <circle cx="129" cy="141" r="114" fill="url(#crestGlow42)"/>
        <ellipse cx="129" cy="141" rx="89" ry="101" fill="none" stroke="#9eb99e28" stroke-width="1"/>
        <circle cx="129" cy="141" r="64" fill="none" stroke="#e3cf9a30" stroke-width="1" stroke-dasharray="3 6" class="crest42-ring-spin"/>
        <circle cx="129" cy="141" r="96" fill="none" stroke="#9eb99e22" stroke-width="1" stroke-dasharray="2 9" class="crest42-ring-spin rev"/>
        <path d="M129 8 L133 15 L129 21 L125 15 Z" fill="#e3cf9a55"/>
        <path d="M129 274 L133 267 L129 261 L125 267 Z" fill="#8fe3c855"/>
        <path class="crest42-conduit ${eqInfo ? 'ranged-lit' : ''}" data-c="ranged" d="M129 71 L129 100"/>
        <path class="crest42-conduit ${slot1 ? 'lit' : ''}" data-c="art1" d="M64 104 Q92 117 92 124"/>
        <path class="crest42-conduit ${slot2 ? 'lit' : ''}" data-c="art2" d="M194 104 Q166 117 166 124"/>
        <path class="crest42-conduit ${hasLeaf ? 'lit' : ''}" data-c="leaf" d="M64 178 Q92 165 92 158"/>
        <path class="crest42-conduit ${hasLantern ? 'lit' : ''}" data-c="lantern" d="M194 178 Q166 165 166 158"/>
        <path class="crest42-conduit lit" data-c="mend" d="M129 182 L129 216"/>
      </svg>
    `;

    aside.innerHTML =
      '<div class="crest42-head"><small>星环纹章</small><span class="crest42-badge">自由镶嵌 · 通用槽位</span></div>' +
      '<div class="crest42-stage">' +
        svg +
        '<button type="button" class="crest42-core' + (v42InspectNode === 'core' ? ' active-inspect' : '') + '" data-crest42="core" aria-label="星针核心 ' + roman + '">' +
          V42_ICONS.needle +
          '<span class="crest42-core-lv">星针 ' + roman + '</span>' +
        '</button>' +
        '<button type="button" class="crest42-node ranged' + (eqInfo ? ' filled' : '') + '" style="left:129px;top:40px;--slot-col:' + eqColor + '" data-crest42="ranged" aria-label="远射星纹槽：' + (eqInfo ? eqInfo.name : '空槽') + '">' +
          (eqInfo ? sigilIcon4510(eq) : '<span class="crest42-empty-dot"></span>') +
          '<span class="crest42-tag">' + (eqInfo ? eqInfo.name : '远射星纹槽') + '</span>' +
        '</button>' +
        '<button type="button" class="crest42-node ' + (slot1 ? 'mend filled' : 'gift') + (v42InspectNode === 'art1' ? ' active-inspect' : '') + '" style="left:40px;top:91px" data-crest42="art1" aria-label="' + (slot1Info ? '主动星技槽 I：' + slot1Info.name + '（已镶嵌）' : '主动星技槽 I（空槽）') + '">' +
          (slot1 ? (V42_ICONS[slot1] || sigilIcon4510(slot1)) : '<span class="crest42-empty-dot"></span>') +
          '<span class="crest42-tag">' + (slot1Info ? slot1Info.name : '星技槽 I') + '</span>' +
        '</button>' +
        '<button type="button" class="crest42-node ' + (slot2 ? 'mend filled' : 'art-locked') + (v42InspectNode === 'art2' ? ' active-inspect' : '') + '" style="left:218px;top:91px" data-crest42="art2" aria-label="' + (slot2Info ? '主动星技槽 II：' + slot2Info.name + '（已镶嵌）' : '主动星技槽 II（空槽）') + '">' +
          (slot2 ? (V42_ICONS[slot2] || sigilIcon4510(slot2)) : '<span class="crest42-empty-dot"></span>') +
          '<span class="crest42-tag">' + (slot2Info ? slot2Info.name : '星技槽 II') + '</span>' +
        '</button>' +
        '<button type="button" class="crest42-node gift' + (hasLeaf ? ' lit' : '') + '" style="left:40px;top:191px" data-crest42="leaf" aria-label="探索馈赠：晨叶徽记' + (hasLeaf ? '（已生效）' : '（未获得）') + '">' +
          (hasLeaf ? sigilIcon4510('leaf') : '<span class="crest42-empty-dot"></span>') +
          '<span class="crest42-tag">' + (hasLeaf ? '晨叶' : '馈赠') + '</span>' +
        '</button>' +
        '<button type="button" class="crest42-node gift' + (hasLantern ? ' lit' : '') + '" style="left:218px;top:191px" data-crest42="lantern" aria-label="探索馈赠：萤火提灯' + (hasLantern ? '（已生效）' : '（未获得）') + '">' +
          (hasLantern ? sigilIcon4510('lantern') : '<span class="crest42-empty-dot"></span>') +
          '<span class="crest42-tag">' + (hasLantern ? '提灯' : '馈赠') + '</span>' +
        '</button>' +
        '<button type="button" class="crest42-node mend' + (v42InspectNode === 'mend' ? ' active-inspect' : '') + '" style="left:129px;top:242px" data-crest42="mend" aria-label="凝息常驻核（4格星能回2心）">' +
          V42_ICONS.mend +
          '<span class="crest42-tag">凝息 · 常驻</span>' +
        '</button>' +
      '</div>' +
      '<small class="crest42-sub">' + (eqInfo ? '点击任意已镶嵌星纹或星技节点均可自由卸下' : '点击星环槽位可随时自由镶嵌或卸下星纹与星技') + '</small>';

    aside.querySelectorAll('[data-crest42]').forEach(btn => {
      btn.onclick = () => {
        const key = btn.dataset.crest42;
        V42S.tick();
        if (key === 'art1' && slot1) {
          v42InspectNode = null;
          tab4510 = 0;
          selected4510 = slot1;
          renderBag459();
        } else if (key === 'art2' && slot2) {
          v42InspectNode = null;
          tab4510 = 0;
          selected4510 = slot2;
          renderBag459();
        } else if (key === 'ranged' && relics459.equip !== 'none') {
          v42InspectNode = null;
          tab4510 = 0;
          selected4510 = relics459.equip;
          renderBag459();
        } else if (key === 'ranged') {
          v42InspectNode = 'ranged';
          renderBag459();
          v42RenderNodeDetail('ranged');
        } else if (key === 'leaf' || key === 'lantern') {
          v42InspectNode = null;
          if (forgeBagOwns15(key)) {
            tab4510 = 3;
            selected4510 = key;
            renderBag459();
          } else {
            srToast21('尚未获得此探索馈赠 · 深入幽蓝深林寻找');
          }
        } else {
          v42InspectNode = key;
          renderBag459();
          v42RenderNodeDetail(key);
        }
      };
    });
  }

  // 4) 包装 renderBag459：在「武器与星技」页改用丝之歌式分级分区栏目（上：主动星技，下：远射星纹）
  const oldRender42 = renderBag459;
  renderBag459 = function () {
    const prevTab = tab4510;
    oldRender42.apply(this, arguments);
    if (tab4510 === groups4510.length) {
      v42InspectNode = null;
      return;
    }

    v42RenderCrest();

    const eq = relics459.equip;
    const isItemEquipped = id => id === 'spear' ? g30SkillEquipped('spear') : id === eq;

    // Tab 0 丝之歌式分级分区渲染：主动星技 ── 分隔饰线 ── 远射星纹
    const grid = document.getElementById('orbSlots459');
    if (tab4510 === 0 && grid) {
      const existing = new Map([...grid.querySelectorAll('.relic4510')].map(b => [b.dataset.relic, b]));
      if (existing.size) {
        grid.classList.add('is-tiered70');
        grid.replaceChildren();
        const tiers = [
          { key: 'active', icon: '✦', title: '主动星技', sub: '独立槽位 · 自由装卸', ids: ['spear'], empty: '尚未习得主动星技 · 深入幽蓝深林探索' },
          { key: 'ranged', icon: '◈', title: '远射星纹', sub: '互斥单槽 · 随时切换', ids: ['fan', 'double'], empty: '击败章节守卫即可收录远射星纹' }
        ];
        for (const tier of tiers) {
          const sec = document.createElement('section');
          sec.className = 'sr70-crest-tier';
          sec.dataset.tier = tier.key;
          sec.innerHTML =
            '<div class="sr70-tier-divider" aria-label="' + tier.title + '">'
              + '<span></span><b><i>' + tier.icon + '</i>' + tier.title + '</b><small>' + tier.sub + '</small><span></span>'
            + '</div><div class="sr70-tier-grid"></div>';
          const row = sec.querySelector('.sr70-tier-grid');
          let count = 0;
          for (const id of tier.ids) {
            const btn = existing.get(id);
            if (!btn) continue;
            count++;
            row.appendChild(btn);
          }
          if (!count) {
            row.innerHTML = '<p class="sr70-tier-empty">' + tier.empty + '</p>';
          }
          grid.appendChild(sec);
        }
      } else {
        grid.classList.remove('is-tiered70');
      }
    } else if (grid) {
      grid.classList.remove('is-tiered70');
    }

    document.querySelectorAll('#orbSlots459 .relic4510').forEach(btn => {
      const id = btn.dataset.relic;
      const isEq = isItemEquipped(id);
      btn.classList.toggle('is-equipped', isEq);
      const small = btn.querySelector('small');
      if (small && tab4510 === 0) {
        small.textContent = isEq ? '已镶嵌' : (lore4510[id]?.name || small.textContent);
      }
      const svg = btn.querySelector('svg');
      if (svg && !svg.parentElement.classList.contains('relic42-orb')) {
        const orb = document.createElement('span');
        orb.className = 'relic42-orb';
        svg.parentElement.insertBefore(orb, svg);
        orb.appendChild(svg);
      }
      const oldClick = btn.onclick;
      btn.onclick = () => {
        v42InspectNode = null;
        V42S.tick();
        if (oldClick) oldClick();
      };
    });

    const detail = document.getElementById('detail4510');
    if (detail) {
      const topSvg = detail.querySelector(':scope > svg');
      if (topSvg) {
        const wrap = document.createElement('div');
        wrap.className = 'det42-emblem';
        topSvg.parentElement.insertBefore(wrap, topSvg);
        wrap.appendChild(topSvg);
      }
      const eqBtn = document.getElementById('equip4510');
      if (eqBtn && selected4510) {
        const targetId = selected4510;
        if (targetId === 'spear') {
          const isUnequip = g30SkillEquipped('spear');
          eqBtn.classList.toggle('is-unequip', isUnequip);
          eqBtn.innerHTML = (isUnequip ? '卸下穿刺星矛' : '镶嵌穿刺星矛') + ' <kbd>J / K</kbd>';
          eqBtn.onclick = () => {
            const originBtn = document.querySelector('#orbSlots459 .relic4510[data-relic="spear"]');
            const nowOn = g30ToggleSkill('spear');
            v42InspectNode = null;
            renderBag459();
            const newOrigin = document.querySelector('#orbSlots459 .relic4510[data-relic="spear"]') || originBtn;
            v42PlaySocketAnim(nowOn ? 'in' : 'out', 'spear', newOrigin);
            srToast21(nowOn ? '已镶嵌「穿刺星矛」至主动星技槽 I' : '已卸下「穿刺星矛」· I 键与快捷按钮已收起', 2200);
          };
        } else {
          const isUnequip = eq === targetId;
          const isSwap = !isUnequip && eq !== 'none';
          eqBtn.classList.toggle('is-unequip', isUnequip);
          eqBtn.innerHTML = (isUnequip ? '卸下星纹' : isSwap ? '替换镶嵌到远射槽' : '镶嵌到远射槽') + ' <kbd>J / K</kbd>';
          eqBtn.onclick = () => {
            const originBtn = document.querySelector('#orbSlots459 .relic4510[data-relic="' + targetId + '"]');
            const willEquip = relics459.equip !== targetId;
            relics459.equip = willEquip ? targetId : 'none';
            saveRelics459();
            v42InspectNode = null;
            renderBag459();
            const newOrigin = document.querySelector('#orbSlots459 .relic4510[data-relic="' + targetId + '"]') || originBtn;
            v42PlaySocketAnim(willEquip ? 'in' : 'out', targetId, newOrigin);
            if (willEquip) {
              srToast21('已镶嵌「' + lore4510[targetId].name + '」至远射星纹槽', 2200);
            } else {
              srToast21('已卸下「' + lore4510[targetId].name + '」· 恢复原初星豆', 2000);
            }
          };
        }
      }
    }

    if (v42InspectNode && prevTab === tab4510) {
      v42RenderNodeDetail(v42InspectNode);
    }
    if (tab4510 === 0 && typeof bagFocus37 === 'function' && (!document.activeElement || document.activeElement === document.body || !bag459.contains(document.activeElement))) {
      bagFocus37();
    }
  };

  // 5) 包装星灯刻印确认
  if (typeof srLampConfirm21 === 'function') {
    const oldLampConfirm42 = srLampConfirm21;
    srLampConfirm21 = function () {
      const target = srLampSel21;
      const before = srHas21(target);
      oldLampConfirm42.apply(this, arguments);
      if (!before && srHas21(target)) {
        V42S.engrave();
        const facet = document.querySelector('#lampPanel21 .facet21.sel');
        if (facet) {
          facet.classList.add('just-lit');
          const setup = v42EnsureCanvas();
          if (setup) {
            const r = facet.getBoundingClientRect();
            const x = r.left + r.width * 0.5 - setup.folioRect.left;
            const y = r.top + r.height * 0.5 - setup.folioRect.top;
            v42SpawnBurst(x, y, '#f6e3a8', 14, true);
          }
        }
      }
    };
  }
})();

