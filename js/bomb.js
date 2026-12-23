// ===== BOMB SHELTER + SCHOOL HIDE =====

const bombGame = { active: false, stage: 'shelter', chopTimer: null, escapeTimer: null, hideTimer: null, chopLooking: false, hideProgress: 0 };

function startBombGame() {
  showScene(jBombScene);
  bombEscapeGroup.style.display = 'none';
  bombGame.active = true; bombGame.stage = 'shelter';
  bombGame.chopLooking = false; bombGame.hideProgress = 0;
  bombText.textContent = 'Сидим в убежище…';
  bombRedLamp.setAttribute('fill', '#444');
  bombRedLamp.classList.remove('flash-red');
  bombVityaRun.setAttribute('transform', 'translate(150, 340)');
  showPanel('bomb');
  stopKamzoner(); playLepyestki();
  $('bombShuherBtn').disabled = false;

  clearTimeout(bombGame.chopTimer);
  clearInterval(bombGame.escapeTimer);
  clearInterval(bombGame.hideTimer);

  bombGame.chopTimer = setTimeout(() => {
    if (!bombGame.active) return;
    bombRedLamp.setAttribute('fill', '#ff1744');
    bombRedLamp.classList.add('flash-red');
    bombText.textContent = '⚠️ ЧОПы у входа! Жми ШУХЕР!';
    bombGame.chopTimer = setTimeout(() => {
      if (bombGame.active && bombGame.stage === 'shelter') {
        bombRedLamp.classList.remove('flash-red');
        bombRedLamp.setAttribute('fill', '#444');
        bombText.textContent = '💥 Витя не успел крикнуть… ЧОПы вошли!';
        setTimeout(startHideStage, 1500);
      }
    }, 2500);
  }, 3000 + Math.random() * 2000);
}

function pressShuher() {
  if (!bombGame.active || bombGame.stage !== 'shelter') return;
  $('bombShuherBtn').disabled = true;
  clearTimeout(bombGame.chopTimer);
  bombRedLamp.classList.remove('flash-red');
  bombRedLamp.setAttribute('fill', '#444');
  bombGame.stage = 'escape';
  bombEscapeGroup.style.display = 'block';
  let x = 150;
  bombGame.escapeTimer = setInterval(() => {
    x += 6;
    bombVityaRun.setAttribute('transform', `translate(${x}, 340)`);
    if (x > 760) { clearInterval(bombGame.escapeTimer); setTimeout(startHideStage, 1200); }
  }, 30);
}

function startHideStage() {
  bombGame.stage = 'schoolHide';
  showScene(jSchoolHideScene);
  hideResult.style.display = 'none';
  hideText.textContent = 'На следующий день. ЧОПы патрулируют школу…';
  bombGame.hideProgress = 0; bombGame.chopLooking = false;
  hideChop.setAttribute('transform', 'translate(700, 340)');
  hideVitya.setAttribute('transform', 'translate(250, 340)');
  clearInterval(bombGame.hideTimer);
  bombGame.hideTimer = setInterval(() => {
    if (!bombGame.active || bombGame.stage !== 'schoolHide') return;
    bombGame.chopLooking = !bombGame.chopLooking;
    if (bombGame.chopLooking) {
      hideChop.setAttribute('transform', 'translate(250, 340)');
      hideText.textContent = '👀 ЧОП смотрит! Жми ПРЯТАТЬСЯ!';
      setTimeout(() => {
        if (bombGame.active && bombGame.stage === 'schoolHide' && bombGame.chopLooking) {
          hideText.textContent = '💥 Витю заметили!';
          bombGame.chopLooking = false;
          setTimeout(() => { if (bombGame.active && bombGame.stage === 'schoolHide') startHideStage(); }, 1500);
        }
      }, 1200);
    } else {
      hideChop.setAttribute('transform', 'translate(700, 340)');
      hideText.textContent = 'ЧОП отвернулся…';
    }
  }, 2200);
}

function pressHide() {
  if (!bombGame.active || bombGame.stage !== 'schoolHide') return;
  if (bombGame.chopLooking) {
    bombGame.chopLooking = false;
    hideChop.setAttribute('transform', 'translate(700, 340)');
    hideText.textContent = '✅ Спрятался! Продолжай…';
    bombGame.hideProgress++;
    if (bombGame.hideProgress >= 3) {
      bombGame.stage = 'win';
      clearInterval(bombGame.hideTimer);
      hideText.textContent = '🏆 Витя пережил день и ушёл домой!';
      hideVitya.setAttribute('transform', 'translate(800, 340)');
      wins.bomb = true;
      hideResult.style.display = 'block';
      hideResultText.textContent = '🏆 УБЕЖАЛ ОТ ЧОПОВ!';
      hideResultText.setAttribute('fill', '#4caf50');
      hideResultHint.textContent = 'Витя спрятался от ЧОПов и пережил день…';
      setTimeout(() => { hideResult.style.display = 'none'; hidePanel(); bombGame.active = false; currentMiniGame = null; hideAllScenes(); fadeOff(); startNextMiniGame(); }, 3000);
    }
  }
}
