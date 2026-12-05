const clips = {
  idle:  { el: document.getElementById('v-idle'),  loop: true,  speed: 0 },
  walk:  { el: document.getElementById('v-walk'),  loop: true,  speed: 220 },
  run:   { el: document.getElementById('v-walk'),  loop: true,  speed: 520, rate: 1.7 },
  face:  { el: document.getElementById('v-face'),  loop: false, speed: 0 },
  crawl: { el: document.getElementById('v-crawl'), loop: false, speed: 90 },
  side:  { el: document.getElementById('v-side'),  loop: false, speed: 110 },
  eat:   { el: document.getElementById('v-eat'),   loop: false, speed: 0 }
};

let actsSinceEat = 0;

const stage = document.getElementById('stage');
const tip = document.getElementById('tip');
let current = null;
let dir = -1;
let rafId = null;
let lastTs = 0;
let idleTimer = null;
let dragState = null;
let tipTimer = null;

function showTip(text, ms = 1600) {
  tip.textContent = text;
  tip.classList.add('on');
  clearTimeout(tipTimer);
  tipTimer = setTimeout(() => tip.classList.remove('on'), ms);
}

function stopAll() {
  Object.values(clips).forEach(c => {
    try { c.el.pause(); } catch (e) {}
    c.el.classList.remove('on');
    c.el.playbackRate = 1;
    c.el.loop = false;
  });
}

function play(name) {
  const c = clips[name];
  if (!c) return;
  stopAll();
  current = name;
  const el = c.el;
  el.loop = !!c.loop;
  el.playbackRate = c.rate || 1;
  el.currentTime = 0;
  el.classList.add('on');
  const p = el.play();
  if (p && p.catch) p.catch(() => {});
  stage.style.transform = dir < 0 ? 'scaleX(-1)' : 'scaleX(1)';
  startLoop();
}

function endAction() {
  current = null;
  stage.style.transform = 'scaleX(1)';
  play('idle');
  scheduleNext();
}

function startLoop() {
  if (rafId) cancelAnimationFrame(rafId);
  lastTs = 0;
  const step = (ts) => {
    const c = clips[current];
    if (!c) { rafId = null; return; }
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    if (c.speed > 0) {
      window.petApi.walk(Math.round(dir * c.speed * dt)).then(res => {
        if (res && res.edge) dir = -dir;
      });
    }
    rafId = requestAnimationFrame(step);
  };
  rafId = requestAnimationFrame(step);
}

function scheduleNext(delay) {
  clearTimeout(idleTimer);
  const wait = delay != null ? delay : 2600 + Math.random() * 3400;
  idleTimer = setTimeout(() => {
    actsSinceEat++;
    if (actsSinceEat >= 4 && Math.random() < 0.45) {
      actsSinceEat = 0;
      startAction('eat');
      return;
    }
    const r = Math.random();
    if (r < 0.34) startAction('walk');
    else if (r < 0.56) startAction('run');
    else if (r < 0.76) startAction('face');
    else if (r < 0.92) startAction('crawl');
    else startAction('side');
  }, wait);
}

function startAction(name) {
  clearTimeout(idleTimer);
  play(name);
  if (name === 'eat') showTip('（嚼香肠）· 双击我可以再喂一根', 2000);
  const c = clips[name];
  if (c.loop) {
    const dur = name === 'run' ? 4200 : 6600;
    idleTimer = setTimeout(() => { if (current === name) endAction(); }, dur);
  } else {
    const el = c.el;
    el.onended = () => { el.onended = null; if (current === name) endAction(); };
  }
}

window.petApi.onAction((name) => {
  if (name === 'next') {
    const list = ['walk', 'run', 'face', 'crawl', 'side', 'eat'];
    startAction(list[Math.floor(Math.random() * list.length)]);
  } else if (name === 'idle') {
    clearTimeout(idleTimer);
    current = null;
    play('idle');
  } else {
    startAction(name);
  }
});

// 双击 = 喂香肠（需在托盘里关掉"鼠标穿透"）
stage.addEventListener('dblclick', () => {
  actsSinceEat = 0;
  startAction('eat');
});

// 拖拽（需要在托盘里关掉"鼠标穿透"）
stage.addEventListener('mousedown', (e) => {
  if (e.button !== 0) return;
  dragState = { x: e.screenX, y: e.screenY };
});

window.addEventListener('mousemove', (e) => {
  if (!dragState) return;
  const dx = e.screenX - dragState.x;
  const dy = e.screenY - dragState.y;
  if (dx === 0 && dy === 0) return;
  dragState = { x: e.screenX, y: e.screenY };
  window.petApi.drag(dx, dy);
});

window.addEventListener('mouseup', () => { dragState = null; });

window.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  showTip('托盘图标里可以换动作 / 关穿透 / 退出');
});

// 兜底：素材缺失时提示
window.addEventListener('DOMContentLoaded', () => {
  const v = document.getElementById('v-idle');
  v.addEventListener('error', () => showTip('素材缺失：assets/idle.webm 没找到，先跑 npm run fetch:assets', 4000));
  play('idle');
  scheduleNext(3200);
});
