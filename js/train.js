// ===== TRAIN: grab + chase =====

const grabGame = { active: false, speed: 0, progress: 0, stallTimer: 0, keys: { up: false, down: false } };
const chaseGame = { active: false, vityaY: 370, vityaVy: 0, dist: 100, progress: 0, obstacles: [], time: 0, lastSpawn: 0 };

function startGrabGame() {
  showScene(jGrabScene);
  grabResult.style.display = 'none';
  grabBg.classList.remove('fast', 'slow');
  grabBg.classList.add('bg-scroll');
  grabGame.active = true;
  grabGame.speed = 30; grabGame.progress = 0; grabGame.stallTimer = 0;
  grabGame.keys = { up: false, down: false };
  showPanel('train');
  stopKamzoner();
  playLepyestki();
  updateGrabUI();
  grabLoop();
}

function grabLoop() {
  if (!grabGame.active) return;
  if (grabGame.keys.up) grabGame.speed = Math.min(120, grabGame.speed + 2);
  else if (grabGame.keys.down) grabGame.speed = Math.max(0, grabGame.speed - 2);
  else grabGame.speed = Math.max(0, grabGame.speed - 0.4);

  if (grabGame.speed > 95) { endGrabGame(false, 'blown'); return; }
  if (grabGame.speed < 30) {
    grabGame.stallTimer += 0.1;
    if (grabGame.stallTimer > 2.5) { endGrabGame(false, 'stalled'); return; }
  } else grabGame.stallTimer = 0;

  if (grabGame.speed >= 40 && grabGame.speed <= 70) grabGame.progress = Math.min(100, grabGame.progress + 1.2);
  updateGrabUI();
  if (grabGame.progress >= 100) { endGrabGame(true); return; }
  setTimeout(grabLoop, 100);
}

function updateGrabUI() {
  const pct = (grabGame.speed / 120) * 100;
  grabSpeedFill.setAttribute('width', pct * 3.4 + 'px');
  grabSpeedLabel.textContent = Math.round(grabGame.speed) + ' км/ч';
  grabProgress.setAttribute('width', grabGame.progress * 3.4 + 'px');
  if (grabGame.speed > 95) grabSpeedFill.setAttribute('fill', '#ff1744');
  else if (grabGame.speed > 70) grabSpeedFill.setAttribute('fill', '#ff9800');
  else if (grabGame.speed < 30) grabSpeedFill.setAttribute('fill', '#ff9800');
  else grabSpeedFill.setAttribute('fill', '#4caf50');
  grabBg.classList.remove('fast', 'slow');
  if (grabGame.speed > 80) grabBg.classList.add('fast');
  else if (grabGame.speed < 30) grabBg.classList.add('slow');
}

function endGrabGame(success, reason) {
  grabGame.active = false;
  grabGame.keys.up = false; grabGame.keys.down = false;
  if (success) {
    grabResult.style.display = 'block';
    grabResultText.textContent = '✅ ПРИБЫЛИ НА СТАНЦИЮ!';
    grabResultText.setAttribute('fill', '#4caf50');
    grabResultHint.textContent = 'Витю аккуратно сдали ТБшникам на станции…';
    wins.grab = true;
    setTimeout(() => {
      grabResult.style.display = 'none';
      hidePanel(); currentMiniGame = null; hideAllScenes(); fadeOff();
      startNextMiniGame();
    }, 3000);
  } else {
    if (reason === 'blown') {
      showWasted(() => {
        grabResult.style.display = 'block';
        grabResultText.textContent = '💥 ПАДЕНИЕ С КРЫШИ!';
        grabResultText.setAttribute('fill', '#ff5252');
        grabResultHint.textContent = 'Слишком быстро… Попробуй ещё раз.';
        setTimeout(() => { grabResult.style.display = 'none'; startGrabGame(); }, 2200);
      });
    } else {
      grabResult.style.display = 'block';
      grabResultText.textContent = '🏃 ВИТЯ СПРЫГНУЛ И УБЕЖАЛ!';
      grabResultText.setAttribute('fill', '#ff9800');
      grabResultHint.textContent = 'Слишком медленно. Попробуй ещё раз.';
      setTimeout(() => { grabResult.style.display = 'none'; startGrabGame(); }, 2500);
    }
  }
}

// ---- CHASE ----
function startChaseGame() {
  showScene(jChaseScene);
  chaseResult.style.display = 'none';
  chaseGame.active = true;
  chaseGame.vityaY = 370; chaseGame.vityaVy = 0;
  chaseGame.dist = 100; chaseGame.progress = 0;
  chaseGame.obstacles = []; chaseGame.time = 0; chaseGame.lastSpawn = 0;
  chaseObstacles.innerHTML = '';
  chaseVitya.setAttribute('transform', 'translate(500, 370)');
  chaseBg.classList.remove('fast', 'slow');
  chaseBg.classList.add('bg-scroll');
  showPanel('chase');
  stopKamzoner();
  playLepyestki();
  chaseLoop();
}

function chaseJump() {
  if (!chaseGame.active) return;
  if (chaseGame.vityaY >= 370) chaseGame.vityaVy = -16;
}

function chaseLoop() {
  if (!chaseGame.active) return;
  chaseGame.vityaVy += 0.9;
  chaseGame.vityaY += chaseGame.vityaVy;
  if (chaseGame.vityaY > 370) { chaseGame.vityaY = 370; chaseGame.vityaVy = 0; }
  chaseVitya.setAttribute('transform', `translate(500, ${chaseGame.vityaY})`);

  chaseGame.time += 0.033;
  if (chaseGame.time - chaseGame.lastSpawn > 1.0) {
    const types = ['bench', 'dog', 'trash'];
    const type = types[Math.floor(Math.random() * types.length)];
    chaseGame.obstacles.push({ x: 920, type, hit: false });
    chaseGame.lastSpawn = chaseGame.time + Math.random() * 0.6;
  }
  chaseGame.obstacles.forEach(o => { o.x -= 9; });
  chaseGame.obstacles = chaseGame.obstacles.filter(o => o.x > -60);

  let html = '';
  chaseGame.obstacles.forEach(o => {
    if (o.type === 'bench') html += `<g transform="translate(${o.x}, 385)"><rect x="0" y="0" width="60" height="12" fill="#8d6e63" /><rect x="0" y="12" width="60" height="8" fill="#6d4c41" /><rect x="5" y="20" width="6" height="10" fill="#5d4037" /><rect x="49" y="20" width="6" height="10" fill="#5d4037" /></g>`;
    else if (o.type === 'dog') html += `<g transform="translate(${o.x}, 380)"><ellipse cx="20" cy="10" rx="22" ry="12" fill="#8d6e63" /><circle cx="45" cy="0" r="10" fill="#8d6e63" /><circle cx="48" cy="-3" r="2" fill="#1c2529" /><rect x="4" y="18" width="6" height="12" fill="#6d4c41" /><rect x="30" y="18" width="6" height="12" fill="#6d4c41" /><path d="M -2,4 Q -14,-4 -8,-14" fill="none" stroke="#8d6e63" stroke-width="4" stroke-linecap="round" /></g>`;
    else html += `<g transform="translate(${o.x}, 385)"><rect x="0" y="0" width="36" height="44" fill="#546e7a" stroke="#37474f" stroke-width="2" /><rect x="-2" y="-4" width="40" height="8" fill="#37474f" /><line x1="12" y1="8" x2="12" y2="36" stroke="#37474f" stroke-width="2" /><line x1="24" y1="8" x2="24" y2="36" stroke="#37474f" stroke-width="2" /></g>`;
  });
  chaseObstacles.innerHTML = html;

  chaseGame.obstacles.forEach(o => {
    if (!o.hit && o.x < 530 && o.x > 460 && chaseGame.vityaY > 350) {
      o.hit = true;
      chaseGame.dist = Math.max(0, chaseGame.dist - 25);
    }
  });

  chaseGame.dist = Math.min(100, chaseGame.dist + 0.15);
  chaseGame.progress = Math.min(100, chaseGame.progress + 0.18);

  const guardX = 500 - 280 - (chaseGame.dist * 2.2);
  tb1.setAttribute('transform', `translate(${Math.max(-50, guardX)}, 370)`);
  tb2.setAttribute('transform', `translate(${Math.max(-120, guardX - 70)}, 370)`);

  updateChaseUI();

  if (chaseGame.dist <= 0) { endChaseGame(false); return; }
  if (chaseGame.progress >= 100) { endChaseGame(true); return; }
  setTimeout(chaseLoop, 33);
}

function updateChaseUI() {
  chaseDistFill.setAttribute('width', chaseGame.dist * 3.4 + 'px');
  chaseDistFill.setAttribute('fill', chaseGame.dist > 60 ? '#4caf50' : chaseGame.dist > 30 ? '#ff9800' : '#f44336');
  chaseProgress.setAttribute('width', chaseGame.progress * 3.4 + 'px');
}

function endChaseGame(success) {
  chaseGame.active = false;
  chaseResult.style.display = 'block';
  if (success) {
    chaseResultText.textContent = '🏃 УБЕЖАЛ!';
    chaseResultText.setAttribute('fill', '#4caf50');
    chaseResultHint.textContent = 'Витя оторвался от ТБшников…';
    wins.chase = true;
    setTimeout(() => {
      chaseResult.style.display = 'none';
      hidePanel(); currentMiniGame = null; hideAllScenes(); fadeOff();
      startNextMiniGame();
    }, 3000);
  } else {
    chaseResultText.textContent = '🚔 ПОЙМАЛИ!';
    chaseResultText.setAttribute('fill', '#ff5252');
    chaseResultHint.textContent = 'ТБшники схватили Витю. Попробуй ещё раз…';
    setTimeout(() => { chaseResult.style.display = 'none'; startChaseGame(); }, 2500);
  }
}
