// ===== TAP GAMES: tir, simon, race =====

const tirGame = { active: false, score: 0, timeLeft: 10, targets: [], timer: null, countdown: null };
const simonGame = { active: false, sequence: [], playerIndex: 0, level: 1 };
const raceGame = { active: false, playerX: 100, oppX: 100, oppSpeed: 5, timer: null };

function startTirGame() {
  showScene(jTirScene);
  tirResult.style.display = 'none';
  tirGame.active = true; tirGame.score = 0; tirGame.timeLeft = 10; tirGame.targets = [];
  tirTargets.innerHTML = '';
  tirScore.textContent = 'Очки: 0 · Осталось: 10 сек';
  showPanel('tir');
  stopKamzoner(); playLepyestki();

  tirGame.timer = setInterval(spawnTirTarget, 800);
  tirGame.countdown = setInterval(() => {
    tirGame.timeLeft--;
    tirScore.textContent = `Очки: ${tirGame.score} · Осталось: ${tirGame.timeLeft} сек`;
    if (tirGame.timeLeft <= 0) endTirGame();
  }, 1000);
  spawnTirTarget();
}

function spawnTirTarget() {
  if (!tirGame.active) return;
  const x = 80 + Math.random() * 740;
  const y = 120 + Math.random() * 280;
  const size = 30 + Math.random() * 20;
  const target = { x, y, size, alive: true };
  tirGame.targets.push(target);

  const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  circle.setAttribute('cx', x); circle.setAttribute('cy', y);
  circle.setAttribute('r', size / 2);
  circle.setAttribute('fill', '#ffca28');
  circle.setAttribute('stroke', '#d84315');
  circle.setAttribute('stroke-width', '4');
  circle.style.cursor = 'pointer';
  circle.style.pointerEvents = 'all';
  const hit = (e) => {
    e.preventDefault(); e.stopPropagation();
    if (!target.alive || !tirGame.active) return;
    target.alive = false; tirGame.score += 10;
    tirScore.textContent = `Очки: ${tirGame.score} · Осталось: ${tirGame.timeLeft} сек`;
    circle.remove();
    if (soundEnabled && audioCtx && !audioBlocked) {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'square'; o.frequency.value = 800; g.gain.value = 0.1;
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
      o.connect(g).connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + 0.05);
    }
  };
  circle.addEventListener('pointerdown', hit);
  tirTargets.appendChild(circle);
  setTimeout(() => { if (target.alive && tirGame.active) { target.alive = false; circle.remove(); } }, 1500);
}

function endTirGame() {
  tirGame.active = false;
  clearInterval(tirGame.timer); clearInterval(tirGame.countdown);
  tirTargets.innerHTML = '';
  const win = tirGame.score >= 50;
  tirResult.style.display = 'block';
  if (win) {
    tirResultText.textContent = '🎯 ОТЛИЧНЫЙ ВЫСТРЕЛ!';
    tirResultText.setAttribute('fill', '#4caf50');
    tirResultHint.textContent = `Очки: ${tirGame.score} — Витя доволен…`;
    wins.tir = true;
    setTimeout(() => { tirResult.style.display = 'none'; hidePanel(); currentMiniGame = null; hideAllScenes(); fadeOff(); startNextMiniGame(); }, 3000);
  } else {
    tirResultText.textContent = '💥 ПРОМАХ!';
    tirResultText.setAttribute('fill', '#ff5252');
    tirResultHint.textContent = `Очки: ${tirGame.score}. Нужно минимум 50. Попробуй ещё раз…`;
    setTimeout(() => { tirResult.style.display = 'none'; startTirGame(); }, 2500);
  }
}

function startSimonGame() {
  showScene(jSimonScene);
  simonResult.style.display = 'none';
  simonGame.active = true;
  simonGame.sequence = []; simonGame.playerIndex = 0; simonGame.level = 1;
  simonInfo.textContent = 'Уровень 1 — запомни последовательность';
  showPanel('simon');
  stopKamzoner(); playLepyestki();
  setTimeout(nextSimonLevel, 800);
}

function nextSimonLevel() {
  simonGame.sequence = [];
  for (let i = 0; i < simonGame.level + 2; i++) simonGame.sequence.push(Math.floor(Math.random() * 4));
  simonGame.playerIndex = 0;
  simonInfo.textContent = `Уровень ${simonGame.level} — запомни последовательность`;
  let i = 0;
  const playSeq = () => {
    if (i >= simonGame.sequence.length) { simonInfo.textContent = `Уровень ${simonGame.level} — повтори!`; return; }
    const idx = simonGame.sequence[i];
    const btn = [simonBtn0, simonBtn1, simonBtn2, simonBtn3][idx];
    const orig = btn.getAttribute('fill');
    btn.setAttribute('fill', '#ffffff');
    setTimeout(() => btn.setAttribute('fill', orig), 300);
    i++; setTimeout(playSeq, 550);
  };
  playSeq();
}

function simonClick(idx) {
  if (!simonGame.active) return;
  const btn = [simonBtn0, simonBtn1, simonBtn2, simonBtn3][idx];
  const orig = btn.getAttribute('fill');
  btn.setAttribute('fill', '#ffffff');
  setTimeout(() => btn.setAttribute('fill', orig), 200);
  if (simonGame.sequence[simonGame.playerIndex] === idx) {
    simonGame.playerIndex++;
    if (simonGame.playerIndex >= simonGame.sequence.length) {
      simonGame.level++;
      if (simonGame.level > 4) { endSimonGame(true); return; }
      simonInfo.textContent = `Уровень ${simonGame.level} — запомни новую последовательность`;
      setTimeout(nextSimonLevel, 800);
    }
  } else { endSimonGame(false); }
}

function endSimonGame(success) {
  simonGame.active = false;
  simonResult.style.display = 'block';
  if (success) {
    simonResultText.textContent = '🧩 ВСЕ УРОВНИ ПРОЙДЕНЫ!';
    simonResultText.setAttribute('fill', '#4caf50');
    simonResultHint.textContent = 'Витя запомнил всё до последнего сигнала…';
    wins.simon = true;
    setTimeout(() => { simonResult.style.display = 'none'; hidePanel(); currentMiniGame = null; hideAllScenes(); fadeOff(); startNextMiniGame(); }, 3000);
  } else {
    simonResultText.textContent = '❌ ОШИБКА!';
    simonResultText.setAttribute('fill', '#ff5252');
    simonResultHint.textContent = 'Последовательность не совпала. Попробуй ещё раз…';
    setTimeout(() => { simonResult.style.display = 'none'; startSimonGame(); }, 2500);
  }
}

function startRaceGame() {
  showScene(jRaceScene);
  raceResult.style.display = 'none';
  raceGame.active = true;
  raceGame.playerX = 100; raceGame.oppX = 100;
  raceGame.oppSpeed = 4 + Math.random() * 2;
  raceInfo.textContent = 'Жми «ТАПОК» быстро! Первый до финиша (x=760) — победа.';
  racePlayer.setAttribute('transform', 'translate(100, 160)');
  raceOpponent.setAttribute('transform', 'translate(100, 250)');
  showPanel('race');
  stopKamzoner(); playLepyestki();
  raceGame.timer = setInterval(() => {
    if (!raceGame.active) return;
    raceGame.oppX += raceGame.oppSpeed;
    raceOpponent.setAttribute('transform', `translate(${raceGame.oppX}, 250)`);
    if (raceGame.oppX >= 760) endRaceGame(false);
  }, 50);
}

function raceTap() {
  if (!raceGame.active) return;
  raceGame.playerX += 15;
  racePlayer.setAttribute('transform', `translate(${raceGame.playerX}, 160)`);
  if (raceGame.playerX >= 760) endRaceGame(true);
}

function endRaceGame(success) {
  raceGame.active = false;
  clearInterval(raceGame.timer);
  raceResult.style.display = 'block';
  if (success) {
    raceResultText.textContent = '🏁 ПОБЕДА В ГОНКЕ!';
    raceResultText.setAttribute('fill', '#4caf50');
    raceResultHint.textContent = 'Витя обогнал соперника на тапках…';
    wins.race = true;
    setTimeout(() => { raceResult.style.display = 'none'; hidePanel(); currentMiniGame = null; hideAllScenes(); fadeOff(); startNextMiniGame(); }, 3000);
  } else {
    raceResultText.textContent = '🏁 ПРОИГРАЛ!';
    raceResultText.setAttribute('fill', '#ff5252');
    raceResultHint.textContent = 'Соперник оказался быстрее. Попробуй ещё раз…';
    setTimeout(() => { raceResult.style.display = 'none'; startRaceGame(); }, 2500);
  }
}
