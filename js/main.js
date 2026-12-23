// ===== MAIN: dispatcher, victory, listeners, init =====

function startNextMiniGame() {
  const allWon = wins.grab && wins.chase && wins.roof && wins.escape && wins.dispatcher &&
                 wins.bomb && wins.tir && wins.simon && wins.race;
  if (allWon) { startVictoryScreen(); return; }
  const remaining = [];
  if (!wins.grab) remaining.push('grab');
  if (!wins.chase) remaining.push('chase');
  if (!wins.roof) remaining.push('roof');
  if (!wins.escape) remaining.push('escape');
  if (!wins.dispatcher) remaining.push('dispatcher');
  if (!wins.bomb) remaining.push('bomb');
  if (!wins.tir) remaining.push('tir');
  if (!wins.simon) remaining.push('simon');
  if (!wins.race) remaining.push('race');
  const nextGame = remaining[Math.floor(Math.random() * remaining.length)];
  currentMiniGame = nextGame;
  journeyOverlay.classList.add('active');
  fadeOff();
  if (nextGame === 'grab') startGrabGame();
  else if (nextGame === 'chase') startChaseGame();
  else if (nextGame === 'roof') startRoofGame();
  else if (nextGame === 'escape') startRoofEscapeGame();
  else if (nextGame === 'dispatcher') startDispatcherGame();
  else if (nextGame === 'bomb') startBombGame();
  else if (nextGame === 'tir') startTirGame();
  else if (nextGame === 'simon') startSimonGame();
  else if (nextGame === 'race') startRaceGame();
}

function startVictoryScreen() {
  stopLepyestki();
  stopKamzoner();
  audioBlocked = true;
  currentMiniGame = null;
  journeyOverlay.classList.add('active');
  fadeOff();
  showScene(jVictoryScene);

  let menuShown = false;
  const showMenu = () => {
    if (menuShown) return;
    menuShown = true;
    audioBlocked = false;
    finaleVideo.style.display = 'none';
    finaleVideo.onended = null;
    finaleVideo.onerror = null;
    if (kickedOnce) playKamzoner();
    victoryMenu.classList.add('show');
  };

  finaleVideo.style.display = 'block';
  finaleVideo.currentTime = 0;
  finaleVideo.onended = showMenu;
  finaleVideo.onerror = showMenu;
  const tryPlay = finaleVideo.play();
  if (tryPlay && tryPlay.catch) tryPlay.catch(() => showMenu());
  setTimeout(() => {
    if (!menuShown && (!finaleVideo.duration || finaleVideo.duration === 0)) showMenu();
  }, 2000);
  setTimeout(showMenu, 30000);
}

function startGameFromMenu(game) {
  victoryMenu.classList.remove('show');
  audioBlocked = false;
  currentMiniGame = game;
  journeyOverlay.classList.add('active');
  fadeOff();
  if (game === 'grab') startGrabGame();
  else if (game === 'chase') startChaseGame();
  else if (game === 'roof') startRoofGame();
  else if (game === 'escape') startRoofEscapeGame();
  else if (game === 'dispatcher') startDispatcherGame();
  else if (game === 'bomb') startBombGame();
  else if (game === 'tir') startTirGame();
  else if (game === 'simon') startSimonGame();
  else if (game === 'race') startRaceGame();
  else if (game === 'restart') resetAll();
}

function resetAll() {
  stopLepyestki(); stopKamzoner();
  victoryMenu.classList.remove('show');
  journeyOverlay.classList.remove('active');
  hideAllScenes(); fadeOff(); hidePanel();
  playthroughCount = 0;
  wins = { grab: false, chase: false, roof: false, escape: false, dispatcher: false, bomb: false, tir: false, simon: false, race: false };
  tanProgress = 0; currentMiniGame = null; journeyRunning = false;
  kickedOnce = false;
  audioBlocked = false;
  slider.value = 26; updateHeat(26);
}

// ===== KEYBOARD =====
document.addEventListener('keydown', e => {
  if (currentMiniGame === 'grab') {
    if (e.key === 'ArrowUp') { grabGame.keys.up = true; e.preventDefault(); }
    if (e.key === 'ArrowDown') { grabGame.keys.down = true; e.preventDefault(); }
  } else if (currentMiniGame === 'chase') {
    if (e.code === 'Space') { chaseJump(); e.preventDefault(); }
  } else if (currentMiniGame === 'roof') {
    if (e.code === 'Space') { roofJump(); e.preventDefault(); }
  } else if (currentMiniGame === 'escape') {
    if (e.code === 'Space') { escapeJump(); e.preventDefault(); }
  } else if (currentMiniGame === 'dispatcher') {
    if (e.key === 'ArrowLeft') { dispatcherChoose('left'); e.preventDefault(); }
    if (e.key === 'ArrowRight') { dispatcherChoose('right'); e.preventDefault(); }
  } else if (currentMiniGame === 'race') {
    if (e.code === 'Space') { raceTap(); e.preventDefault(); }
  }
});
document.addEventListener('keyup', e => {
  if (e.key === 'ArrowUp') grabGame.keys.up = false;
  if (e.key === 'ArrowDown') grabGame.keys.down = false;
});

// ===== SPEED BUTTONS (hold + tap) =====
function bindSpeedButton(btn, key, deltaOnTap) {
  let holdTimer = null, longHold = false;
  const startHold = () => {
    if (!grabGame.active) return;
    grabGame.keys[key] = true; longHold = false;
    clearTimeout(holdTimer);
    holdTimer = setTimeout(() => { longHold = true; }, 200);
  };
  const endHold = () => { grabGame.keys[key] = false; clearTimeout(holdTimer); };
  btn.addEventListener('pointerdown', startHold);
  btn.addEventListener('pointerup', endHold);
  btn.addEventListener('pointerleave', endHold);
  btn.addEventListener('pointercancel', endHold);
  btn.addEventListener('click', () => {
    if (!grabGame.active) return;
    if (longHold) { longHold = false; return; }
    grabGame.speed = Math.max(0, Math.min(120, grabGame.speed + deltaOnTap));
    updateGrabUI();
  });
}
bindSpeedButton($('speedUpBtn'), 'up', 12);
bindSpeedButton($('speedDownBtn'), 'down', -12);

// ===== BUTTON LISTENERS =====
$('jumpBtn').addEventListener('click', () => chaseJump());
$('roofJumpBtn').addEventListener('click', () => roofJump());
$('escapeJumpBtn').addEventListener('click', () => escapeJump());
$('dispatcherLeftBtn').addEventListener('click', () => dispatcherChoose('left'));
$('dispatcherRightBtn').addEventListener('click', () => dispatcherChoose('right'));
$('bombShuherBtn').addEventListener('click', pressShuher);
$('bombHideBtn').addEventListener('click', pressHide);
$('tirStartBtn').addEventListener('click', () => { if (!tirGame.active) startTirGame(); });
$('simonStartBtn').addEventListener('click', () => { if (!simonGame.active) startSimonGame(); });
const simonHit = (idx) => (e) => { e.preventDefault(); simonClick(idx); };
simonBtn0.addEventListener('pointerdown', simonHit(0));
simonBtn1.addEventListener('pointerdown', simonHit(1));
simonBtn2.addEventListener('pointerdown', simonHit(2));
simonBtn3.addEventListener('pointerdown', simonHit(3));
$('raceTapBtn').addEventListener('click', raceTap);
kickBtn.addEventListener('click', kickVitya);

victoryMenu.addEventListener('click', e => {
  const btn = e.target.closest('button[data-game]');
  if (!btn) return;
  startGameFromMenu(btn.dataset.game);
});

// ===== MAIN LISTENERS =====
slider.addEventListener('input', e => updateHeat(Number(e.target.value)));
screamBtn.addEventListener('click', () => triggerScream(1800, 'А-А-А! ЖАРКО!', true, 1));
vityaRoot.addEventListener('click', () => {
  if (!journeyRunning && !currentMiniGame) triggerScream(1800, 'А-А-А! ЖАРКО!', true, 1);
});
juiceBtn.addEventListener('click', drinkJuice);
juiceGlass.addEventListener('click', drinkJuice);
coconutBtn.addEventListener('click', () => {
  dropCoconut(nextSide);
  nextSide = nextSide === 'left' ? 'right' : 'left';
});
leftCoconuts.addEventListener('click', e => { e.stopPropagation(); dropCoconut('left'); });
rightCoconuts.addEventListener('click', e => { e.stopPropagation(); dropCoconut('right'); });
sun.addEventListener('click', () => {
  const next = Math.min(45, Number(slider.value) + 4);
  slider.value = next; updateHeat(next);
});
soundToggleBtn.addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  soundToggleBtn.textContent = soundEnabled ? 'Звук: ВКЛ' : 'Звук: ВЫКЛ';
  soundToggleBtn.classList.toggle('muted', !soundEnabled);
  if (!soundEnabled) { stopLepyestki(); stopKamzoner(); }
  else resumeContextMusic();
});
coolBtn.addEventListener('click', () => { slider.value = 26; updateHeat(26); });

// ===== LOOPS =====
setInterval(tickTan, 100);
setInterval(() => {
  if (victoryMenu.classList.contains('show')) return;
  if (journeyRunning || currentMiniGame) return;
  const current = Number(slider.value);
  if (current >= 45) return;
  const next = current + 1;
  slider.value = next; updateHeat(next);
}, 2400);

// ===== INIT =====
updateHeat(Number(slider.value));
updateTanVisual();
