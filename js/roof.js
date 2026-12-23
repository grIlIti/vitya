// ===== ROOF + ESCAPE + DISPATCHER =====

const roofGame = { active: false, platforms: [], currentPlatform: 0, vityaX: 250, vityaY: 320, vy: 0, progress: 0, jumping: false };
const escapeGame = { active: false, vityaY: 360, vityaVy: 0, vityaX: 250, progress: 0, platforms: [], time: 0, lastSpawn: 0, jumping: false };
const dispatcherGame = { active: false, trainX: 100, trainY: 360, speed: 4, progress: 0, switches: [], currentSwitch: 0, correct: 0, wrong: 0, time: 0 };

function startRoofGame() {
  showScene(jRoofScene);
  roofResult.style.display = 'none';
  roofGame.active = true;
  roofGame.platforms = []; roofGame.currentPlatform = 0;
  roofGame.vityaX = 250; roofGame.vityaY = 320; roofGame.vy = 0;
  roofGame.progress = 0; roofGame.jumping = false;
  for (let i = 0; i < 6; i++) roofGame.platforms.push({ x: 200 + i * 150, y: 320, width: 100, passed: i === 0 });
  renderRoofPlatforms();
  roofVitya.setAttribute('transform', 'translate(250, 320)');
  roofProgress.setAttribute('width', '0px');
  showPanel('roof');
  stopKamzoner(); playLepyestki();
  roofLoop();
}
function renderRoofPlatforms() {
  let html = '';
  roofGame.platforms.forEach(p => {
    html += `<rect x="${p.x}" y="${p.y}" width="${p.width}" height="20" fill="#455a64" stroke="#263238" stroke-width="2" rx="2" />`;
    html += `<rect x="${p.x}" y="${p.y - 5}" width="${p.width}" height="5" fill="#607d8b" rx="1" />`;
  });
  roofPlatforms.innerHTML = html;
}
function roofJump() {
  if (!roofGame.active || roofGame.jumping) return;
  roofGame.jumping = true; roofGame.vy = -14;
}
function roofLoop() {
  if (!roofGame.active) return;
  if (roofGame.jumping) {
    roofGame.vy += 0.8; roofGame.vityaY += roofGame.vy; roofGame.vityaX += 5;
    if (roofGame.vityaY >= 320) {
      roofGame.vityaY = 320; roofGame.vy = 0; roofGame.jumping = false;
      const vl = roofGame.vityaX - 20, vr = roofGame.vityaX + 20;
      let landed = false;
      roofGame.platforms.forEach((p, idx) => {
        if (!p.passed && vr > p.x && vl < p.x + p.width) { p.passed = true; roofGame.currentPlatform = idx; roofGame.vityaX = p.x + p.width / 2; landed = true; }
      });
      if (!landed) { endRoofGame(false); return; }
      roofGame.progress = (roofGame.currentPlatform / (roofGame.platforms.length - 1)) * 100;
    }
  }
  roofVitya.setAttribute('transform', `translate(${roofGame.vityaX}, ${roofGame.vityaY})`);
  roofProgress.setAttribute('width', (roofGame.progress * 2.6) + 'px');
  if (roofGame.progress >= 100) { endRoofGame(true); return; }
  setTimeout(roofLoop, 33);
}
function endRoofGame(success) {
  roofGame.active = false;
  roofResult.style.display = 'block';
  if (success) {
    roofResultText.textContent = '🏆 ВСЕ КРЫШИ ПРОЙДЕНЫ!';
    roofResultText.setAttribute('fill', '#4caf50');
    roofResultHint.textContent = 'Витя перепрыгнул все вагоны и спрыгнул на станции…';
    wins.roof = true;
    setTimeout(() => { roofResult.style.display = 'none'; hidePanel(); currentMiniGame = null; hideAllScenes(); fadeOff(); startNextMiniGame(); }, 3000);
  } else {
    roofResultText.textContent = '💥 УПАЛ С КРЫШИ!';
    roofResultText.setAttribute('fill', '#ff5252');
    roofResultHint.textContent = 'Попробуй ещё раз…';
    setTimeout(() => { roofResult.style.display = 'none'; startRoofGame(); }, 2500);
  }
}

// ===== ПОБЕГ ПО КРЫШАМ (исправлено) =====
function startRoofEscapeGame() {
  showScene(jRoofEscapeScene);
  escapeResult.style.display = 'none';
  escapeGame.active = true;
  escapeGame.vityaY = 360; escapeGame.vityaVy = 0; escapeGame.vityaX = 250;  // старт на 1-й крыше
  escapeGame.progress = 0; escapeGame.platforms = []; escapeGame.jumping = false;
  for (let i = 0; i < 8; i++) escapeGame.platforms.push({ x: 200 + i * 150, y: 360, width: 100, passed: i === 0 });
  renderEscapePlatforms();
  escapeVitya.setAttribute('transform', 'translate(250, 360)');
  escapeTB.setAttribute('transform', 'translate(60, 360)');
  escapeProgress.setAttribute('width', '0px');
  showPanel('escape');
  stopKamzoner(); playLepyestki();
  escapeLoop();
}
function renderEscapePlatforms() {
  let html = '';
  escapeGame.platforms.forEach(p => {
    html += `<rect x="${p.x}" y="${p.y}" width="${p.width}" height="20" fill="#455a64" stroke="#263238" stroke-width="2" rx="2" />`;
    html += `<rect x="${p.x}" y="${p.y - 5}" width="${p.width}" height="5" fill="#607d8b" rx="1" />`;
  });
  escapePlatforms.innerHTML = html;
}
function escapeJump() {
  if (!escapeGame.active || escapeGame.jumping) return;
  escapeGame.jumping = true; escapeGame.vityaVy = -14;   // было -15 → слишком далеко
}
function escapeLoop() {
  if (!escapeGame.active) return;
  if (escapeGame.jumping) {
    escapeGame.vityaVy += 0.8; escapeGame.vityaY += escapeGame.vityaVy; escapeGame.vityaX += 5;  // было 6 → 222px вместо 170px
    if (escapeGame.vityaY >= 360) {
      escapeGame.vityaY = 360; escapeGame.vityaVy = 0; escapeGame.jumping = false;
      const vl = escapeGame.vityaX - 20, vr = escapeGame.vityaX + 20;
      let landed = false;
      escapeGame.platforms.forEach((p, idx) => {
        if (!p.passed && vr > p.x && vl < p.x + p.width) { p.passed = true; escapeGame.currentPlatform = idx; escapeGame.vityaX = p.x + p.width / 2; landed = true; }
      });
      if (!landed) { endEscapeGame(false); return; }
      escapeGame.progress = (escapeGame.currentPlatform / (escapeGame.platforms.length - 1)) * 100;
    }
  }
  if (!escapeGame.jumping && escapeGame.progress < 100) {
    const tbX = Math.max(60, escapeGame.vityaX - 60 - escapeGame.progress * 0.5);
    escapeTB.setAttribute('transform', `translate(${tbX}, 360)`);
  }
  escapeVitya.setAttribute('transform', `translate(${escapeGame.vityaX}, ${escapeGame.vityaY})`);
  escapeProgress.setAttribute('width', (escapeGame.progress * 2.6) + 'px');
  if (escapeGame.progress >= 100) { endEscapeGame(true); return; }
  setTimeout(escapeLoop, 33);
}
function endEscapeGame(success) {
  escapeGame.active = false;
  escapeResult.style.display = 'block';
  if (success) {
    escapeResultText.textContent = '🏆 УБЕЖАЛ ПО КРЫШАМ!';
    escapeResultText.setAttribute('fill', '#4caf50');
    escapeResultHint.textContent = 'Витя перепрыгнул все вагоны и скрылся от ТБшников…';
    wins.escape = true;
    setTimeout(() => { escapeResult.style.display = 'none'; hidePanel(); currentMiniGame = null; hideAllScenes(); fadeOff(); startNextMiniGame(); }, 3000);
  } else {
    escapeResultText.textContent = '💥 УПАЛ С КРЫШИ!';
    escapeResultText.setAttribute('fill', '#ff5252');
    escapeResultHint.textContent = 'Попробуй ещё раз…';
    setTimeout(() => { escapeResult.style.display = 'none'; startRoofEscapeGame(); }, 2500);
  }
}

// ===== ДИСПЕТЧЕР (без изменений) =====
function startDispatcherGame() {
  showScene(jDispatcherScene);
  dispatcherResult.style.display = 'none';
  dispatcherGame.active = true;
  dispatcherGame.trainX = 100; dispatcherGame.speed = 4;
  dispatcherGame.switches = [];
  for (let i = 0; i < 4; i++) dispatcherGame.switches.push({ x: 300 + i * 200, y: 360, correct: Math.random() < 0.5 ? 'left' : 'right', passed: false });
  renderDispatcherSwitches();
  dispatcherTrain.setAttribute('transform', 'translate(100, 360)');
  dispatcherPath.textContent = '?';
  showPanel('dispatcher');
  stopKamzoner(); playLepyestki();
  dispatcherLoop();
}
function renderDispatcherSwitches() {
  let html = '';
  dispatcherGame.switches.forEach((s, idx) => {
    const color = s.passed ? '#4caf50' : '#ffeb3b';
    html += `<g transform="translate(${s.x}, ${s.y})"><circle cx="0" cy="0" r="12" fill="${color}" stroke="#1c2529" stroke-width="2" /><text x="0" y="5" text-anchor="middle" font-size="12" font-weight="900" fill="#1c2529">${idx + 1}</text><path d="M -18,-10 L 18,-10" stroke="${color}" stroke-width="3" opacity="0.7" /></g>`;
  });
  dispatcherSwitches.innerHTML = html;
}
function dispatcherChoose(direction) {
  if (!dispatcherGame.active) return;
  const next = dispatcherGame.switches.find(s => !s.passed);
  if (!next) return;
  if (direction === next.correct) {
    next.passed = true; dispatcherPath.textContent = '✅';
    dispatcherPath.setAttribute('fill', '#4caf50');
    renderDispatcherSwitches();
  } else {
    dispatcherPath.textContent = '❌';
    dispatcherPath.setAttribute('fill', '#ff5252');
    setTimeout(() => { if (dispatcherGame.active) { dispatcherPath.textContent = '?'; dispatcherPath.setAttribute('fill', '#ffeb3b'); } }, 800);
  }
}
function dispatcherLoop() {
  if (!dispatcherGame.active) return;
  dispatcherGame.trainX += dispatcherGame.speed;
  dispatcherTrain.setAttribute('transform', `translate(${dispatcherGame.trainX}, ${dispatcherGame.trainY})`);
  if (dispatcherGame.trainX > 800) { endDispatcherGame(dispatcherGame.switches.every(s => s.passed)); return; }
  setTimeout(dispatcherLoop, 33);
}
function endDispatcherGame(success) {
  dispatcherGame.active = false;
  dispatcherResult.style.display = 'block';
  if (success) {
    dispatcherResultText.textContent = '🚂 ПОЕЗД ДОЕХАЛ!';
    dispatcherResultText.setAttribute('fill', '#4caf50');
    dispatcherResultHint.textContent = 'Диспетчер справился — все стрелки переключены верно…';
    wins.dispatcher = true;
    setTimeout(() => { dispatcherResult.style.display = 'none'; hidePanel(); currentMiniGame = null; hideAllScenes(); fadeOff(); startNextMiniGame(); }, 3000);
  } else {
    dispatcherResultText.textContent = '💥 КРУШЕНИЕ!';
    dispatcherResultText.setAttribute('fill', '#ff5252');
    dispatcherResultHint.textContent = 'Не все стрелки были переключены. Попробуй ещё раз…';
    setTimeout(() => { dispatcherResult.style.display = 'none'; startDispatcherGame(); }, 2500);
  }
}
