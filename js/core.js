// ===== CORE: DOM refs, state, music, helpers, school =====

const $ = id => document.getElementById(id);
const vityaRoot = $('vitya-root');
const sun = $('sun');
const slider = $('heatSlider');
const tempValue = $('tempValue');
const tanValue = $('tanValue');
const tanRate = $('tanRate');
const screamBtn = $('screamBtn');
const juiceBtn = $('juiceBtn');
const juiceGlass = $('juice-glass');
const coconutBtn = $('coconutBtn');
const leftCoconuts = $('left-coconuts');
const rightCoconuts = $('right-coconuts');
const leftDropNut = $('left-drop-nut');
const rightDropNut = $('right-drop-nut');
const soundToggleBtn = $('soundToggleBtn');
const coolBtn = $('coolBtn');
const eyesNormal = $('eyes-normal');
const eyesScream = $('eyes-scream');
const mouthChill = $('mouth-chill');
const mouthScream = $('mouth-scream');
const screamBubble = $('scream-bubble');
const screamText = $('scream-text');
const heatWaves = $('heat-waves');
const heatAura = $('heat-aura');
const sweatDrops = $('sweat-drops');
const fireGroup = $('fire-group');
const skinParts = [$('vitya-skin-head'), $('vitya-skin-arm'), $('vitya-skin-legs'), $('vitya-skin-legs-2')];
const journeyOverlay = $('journeyOverlay');
const jPlane = $('jPlane');
const jPlaneScene = $('jPlaneScene');
const jSchoolScene = $('jSchoolScene');
const jStairsScene = $('jStairsScene');
const jToiletScene = $('jToiletScene');
const jPoliceScene = $('jPoliceScene');
const jZatseperScene = $('jZatseperScene');
const jGrabScene = $('jGrabScene');
const jChaseScene = $('jChaseScene');
const jRoofScene = $('jRoofScene');
const jRoofEscapeScene = $('jRoofEscapeScene');
const jDispatcherScene = $('jDispatcherScene');
const jBombScene = $('jBombScene');
const jSchoolHideScene = $('jSchoolHideScene');
const jTirScene = $('jTirScene');
const jSimonScene = $('jSimonScene');
const jRaceScene = $('jRaceScene');
const jVictoryScene = $('jVictoryScene');
const jVitya = $('jVitya');
const jStairsVitya = $('jStairsVitya');
const jFade = $('jFade');
const jStick = $('jStick');
const jFriend1Arm = $('jFriend1Arm');
const jToiletVitya = $('jToiletVitya');
const jToiletVityaFace = $('jToiletVityaFace');
const jToiletVityaArm = $('jToiletVityaArm');
const jRunVitya = $('jRunVitya');
const grabBg = $('grabBg');
const grabSpeedFill = $('grabSpeedFill');
const grabSpeedLabel = $('grabSpeedLabel');
const grabProgress = $('grabProgress');
const grabResult = $('grabResult');
const grabResultText = $('grabResultText');
const grabResultHint = $('grabResultHint');
const chaseBg = $('chaseBg');
const chaseDistFill = $('chaseDistFill');
const chaseProgress = $('chaseProgress');
const chaseVitya = $('chaseVitya');
const tb1 = $('tb1');
const tb2 = $('tb2');
const chaseObstacles = $('chaseObstacles');
const chaseResult = $('chaseResult');
const chaseResultText = $('chaseResultText');
const chaseResultHint = $('chaseResultHint');
const mainControls = $('mainControls');
const minigameControls = $('minigameControls');
const trainPanel = $('trainPanel');
const chasePanel = $('chasePanel');
const roofPanel = $('roofPanel');
const escapePanel = $('escapePanel');
const dispatcherPanel = $('dispatcherPanel');
const bombPanel = $('bombPanel');
const tirPanel = $('tirPanel');
const simonPanel = $('simonPanel');
const racePanel = $('racePanel');
const kickedPanel = $('kickedPanel');
const wastedOverlay = $('wastedOverlay');
const roofVitya = $('roofVitya');
const roofPlatforms = $('roofPlatforms');
const roofProgress = $('roofProgress');
const roofResult = $('roofResult');
const roofResultText = $('roofResultText');
const roofResultHint = $('roofResultHint');
const decisionText = $('decisionText');
const escapeVitya = $('escapeVitya');
const escapeTB = $('escapeTB');
const escapePlatforms = $('escapePlatforms');
const escapeProgress = $('escapeProgress');
const escapeResult = $('escapeResult');
const escapeResultText = $('escapeResultText');
const escapeResultHint = $('escapeResultHint');
const dispatcherTrain = $('dispatcherTrain');
const dispatcherSwitches = $('dispatcherSwitches');
const dispatcherPath = $('dispatcherPath');
const dispatcherResult = $('dispatcherResult');
const dispatcherResultText = $('dispatcherResultText');
const dispatcherResultHint = $('dispatcherResultHint');
const bombText = $('bombText');
const bombRedLamp = $('bombRedLamp');
const bombEscapeGroup = $('bombEscapeGroup');
const bombVityaRun = $('bombVityaRun');
const hideText = $('hideText');
const hideVitya = $('hideVitya');
const hideChop = $('hideChop');
const hideResult = $('hideResult');
const hideResultText = $('hideResultText');
const hideResultHint = $('hideResultHint');
const tirScore = $('tirScore');
const tirTargets = $('tirTargets');
const tirResult = $('tirResult');
const tirResultText = $('tirResultText');
const tirResultHint = $('tirResultHint');
const simonInfo = $('simonInfo');
const simonBtn0 = $('simonBtn0');
const simonBtn1 = $('simonBtn1');
const simonBtn2 = $('simonBtn2');
const simonBtn3 = $('simonBtn3');
const simonResult = $('simonResult');
const simonResultText = $('simonResultText');
const simonResultHint = $('simonResultHint');
const raceInfo = $('raceInfo');
const racePlayer = $('racePlayer');
const raceOpponent = $('raceOpponent');
const raceResult = $('raceResult');
const raceResultText = $('raceResultText');
const raceResultHint = $('raceResultHint');
const victoryMenu = $('victoryMenu');
const bgm = $('bgm');
const kamzoner = $('kamzoner');
const finaleVideo = $('finaleVideo');
const goldaBubble = $('goldaBubble');
const kickBtn = $('kickBtn');

// ===== STATE =====
let screamTimeout = null;
let soundEnabled = true;
let audioCtx = null;
let nextSide = 'left';
let journeyRunning = false;
let playthroughCount = 0;
let tanProgress = 0;
let reddenInterval = null;
let kickedOnce = false;
let audioBlocked = false;
let currentMiniGame = null;
let wins = { grab: false, chase: false, roof: false, escape: false, dispatcher: false, bomb: false, tir: false, simon: false, race: false };

// ===== MUSIC =====
function playLepyestki() {
  if (!soundEnabled || audioBlocked || !bgm) return;
  bgm.volume = 0.55;
  try { const p = bgm.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
}
function stopLepyestki() {
  if (!bgm) return;
  try { bgm.pause(); } catch (e) {}
}
function playKamzoner() {
  if (!soundEnabled || audioBlocked || !kickedOnce || !kamzoner) return;
  kamzoner.volume = 0.2;
  try { const p = kamzoner.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
}
function stopKamzoner() {
  if (!kamzoner) return;
  try { kamzoner.pause(); } catch (e) {}
}
function resumeContextMusic() {
  if (!soundEnabled || audioBlocked) return;
  if (currentMiniGame) { stopKamzoner(); playLepyestki(); }
  else { stopLepyestki(); playKamzoner(); }
}

let audioUnlocked = false;
function unlockAudio() {
  if (audioUnlocked) return;
  audioUnlocked = true;
  if (!audioCtx) { const AC = window.AudioContext || window.webkitAudioContext; if (AC) audioCtx = new AC(); }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  if (currentMiniGame) playLepyestki();
  else if (kickedOnce) playKamzoner();
}
document.addEventListener('pointerdown', unlockAudio);
document.addEventListener('touchstart', unlockAudio, { passive: true });

function playScreamSound(pitchScale = 1) {
  if (!soundEnabled || audioBlocked) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  if (!audioCtx) audioCtx = new AudioContextClass();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const now = audioCtx.currentTime, dur = 0.72;
  const osc = audioCtx.createOscillator(), vib = audioCtx.createOscillator();
  const vibGain = audioCtx.createGain(), filter = audioCtx.createBiquadFilter(), gain = audioCtx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(520 * pitchScale, now);
  osc.frequency.exponentialRampToValueAtTime(760 * pitchScale, now + 0.14);
  osc.frequency.exponentialRampToValueAtTime(430 * pitchScale, now + dur);
  vib.type = 'sine'; vib.frequency.setValueAtTime(24, now); vibGain.gain.setValueAtTime(38, now);
  filter.type = 'bandpass'; filter.frequency.setValueAtTime(1150 * pitchScale, now); filter.Q.setValueAtTime(2.4, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.2, now + 0.06);
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
  vib.connect(vibGain); vibGain.connect(osc.frequency);
  osc.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
  osc.start(now); vib.start(now); osc.stop(now + dur); vib.stop(now + dur);
}

// ===== HELPERS =====
function lerpColor(hexA, hexB, t) {
  const a = parseInt(hexA.slice(1), 16), b = parseInt(hexB.slice(1), 16);
  const rA = (a >> 16) & 255, gA = (a >> 8) & 255, bA = a & 255;
  const rB = (b >> 16) & 255, gB = (b >> 8) & 255, bB = b & 255;
  return `rgb(${Math.round(rA + (rB - rA) * t)}, ${Math.round(gA + (gB - gA) * t)}, ${Math.round(bA + (bB - bA) * t)})`;
}
function updateTanVisual() {
  const t = Math.max(0, Math.min(1, tanProgress / 100));
  const color = lerpColor('#ffd8b1', '#7a4a2a', t);
  skinParts.forEach(el => { if (el) { if (el.tagName === 'path') el.setAttribute('stroke', color); else el.setAttribute('fill', color); } });
  tanValue.textContent = Math.round(tanProgress) + '%';
  const heat = Number(slider.value);
  if (heat <= 25) tanRate.textContent = '(жары нет — загар стоит)';
  else if (heat >= 45) tanRate.textContent = '(жара макс — загар идёт быстро)';
  else tanRate.textContent = `(скорость ×${((heat - 25) / 20).toFixed(2)})`;
}
function tickTan() {
  if (victoryMenu.classList.contains('show')) return;
  if (journeyRunning || currentMiniGame) return;
  const heat = Number(slider.value);
  if (heat <= 25) return;
  const rate = ((heat - 25) / 20) * 1.0;
  tanProgress = Math.min(100, tanProgress + rate);
  updateTanVisual();
  if (tanProgress >= 100) startJourney();
}
function updateHeat(temp) {
  const t = Math.max(0, Math.min(1, (temp - 25) / 20));
  tempValue.textContent = `+${temp}°C`;
  heatWaves.style.opacity = (0.25 + t * 0.75).toFixed(2);
  heatAura.setAttribute('opacity', (0.1 + t * 0.75).toFixed(2));
  sweatDrops.style.opacity = t > 0.2 ? '1' : '0.25';
  updateTanVisual();
}
function triggerScream(duration = 1650, phrase = 'А-А-А! ЖАРКО!', withSound = true, pitchScale = 1) {
  screamText.textContent = phrase;
  vityaRoot.classList.add('screaming');
  eyesNormal.style.display = 'none'; eyesScream.style.display = 'block';
  mouthChill.style.display = 'none'; mouthScream.style.display = 'block';
  screamBubble.style.display = 'block';
  if (withSound) playScreamSound(pitchScale);
  clearTimeout(screamTimeout);
  screamTimeout = setTimeout(() => {
    vityaRoot.classList.remove('screaming');
    eyesNormal.style.display = 'block'; eyesScream.style.display = 'none';
    mouthChill.style.display = 'block'; mouthScream.style.display = 'none';
    screamBubble.style.display = 'none';
  }, duration);
}
function drinkJuice() {
  if (journeyRunning || currentMiniGame) return;
  const next = Math.max(25, Number(slider.value) - 5);
  slider.value = next; updateHeat(next);
  screamText.textContent = 'М-М-М! ХОЛОДНЫЙ!';
  vityaRoot.classList.remove('screaming');
  eyesNormal.style.display = 'block'; eyesScream.style.display = 'none';
  mouthChill.style.display = 'block'; mouthScream.style.display = 'none';
  screamBubble.style.display = 'block';
  clearTimeout(screamTimeout);
  screamTimeout = setTimeout(() => screamBubble.style.display = 'none', 1300);
}
function dropCoconut(side) {
  if (journeyRunning || currentMiniGame) return;
  const targetNut = side === 'right' ? rightDropNut : leftDropNut;
  targetNut.classList.remove('falling-coconut');
  void targetNut.getBBox();
  targetNut.classList.add('falling-coconut');
  setTimeout(() => triggerScream(1400, side === 'right' ? 'ОЙ! КОКОС!' : 'АЙ! ПАДАЕТ!', true, 1.15), 720);
  setTimeout(() => targetNut.classList.remove('falling-coconut'), 2400);
}
function hideAllScenes() {
  [jPlaneScene, jSchoolScene, jStairsScene, jToiletScene, jPoliceScene,
   jZatseperScene, jGrabScene, jChaseScene, jRoofScene, jRoofEscapeScene,
   jDispatcherScene, jBombScene, jSchoolHideScene, jTirScene, jSimonScene,
   jRaceScene, jVictoryScene].forEach(s => { if (s) s.style.display = 'none'; });
}
function showScene(el) { hideAllScenes(); if (el) el.style.display = 'block'; }
function fadeOn() { jFade.style.opacity = '1'; }
function fadeOff() { jFade.style.opacity = '0'; }
function showPanel(which) {
  mainControls.style.display = 'none';
  minigameControls.classList.add('show');
  [trainPanel, chasePanel, roofPanel, escapePanel, dispatcherPanel,
   bombPanel, tirPanel, simonPanel, racePanel, kickedPanel].forEach(p => { if (p) p.classList.remove('show'); });
  const map = { train: trainPanel, chase: chasePanel, roof: roofPanel, escape: escapePanel,
    dispatcher: dispatcherPanel, bomb: bombPanel, tir: tirPanel, simon: simonPanel,
    race: racePanel, kicked: kickedPanel };
  if (map[which]) map[which].classList.add('show');
}
function hidePanel() {
  mainControls.style.display = 'flex';
  minigameControls.classList.remove('show');
  [trainPanel, chasePanel, roofPanel, escapePanel, dispatcherPanel,
   bombPanel, tirPanel, simonPanel, racePanel, kickedPanel].forEach(p => { if (p) p.classList.remove('show'); });
}
function showWasted(callback) {
  wastedOverlay.classList.add('show');
  setTimeout(() => { wastedOverlay.classList.remove('show'); if (callback) callback(); }, 1800);
}

// ===== JOURNEY ENTRY =====
function startJourney() {
  if (journeyRunning || currentMiniGame) return;
  journeyRunning = true;
  if (playthroughCount === 0) startSchoolJourney();
  else if (playthroughCount === 1) startFireEnding();
  else startNextMiniGame();
}

// ===== SCHOOL JOURNEY =====
function startSchoolJourney() {
  journeyOverlay.classList.add('active');
  fadeOff();
  showScene(jPlaneScene);
  jPlane.classList.remove('plane-fly');
  setTimeout(() => jPlane.classList.add('plane-fly'), 200);

  setTimeout(() => {
    showScene(jSchoolScene);
    jVitya.classList.remove('walking');
    setTimeout(() => jVitya.classList.add('walking'), 50);
    setTimeout(() => startGoldaJoke(), 1200);
  }, 3300);
  setTimeout(fadeOn, 5700);

  setTimeout(() => {
    showScene(jStairsScene);
    jStairsVitya.classList.remove('walking');
    setTimeout(() => jStairsVitya.classList.add('walking'), 60);
    fadeOff();
  }, 6150);
  setTimeout(fadeOn, 8400);

  setTimeout(() => { showScene(jToiletScene); resetToiletScene(); fadeOff(); }, 8850);

  setTimeout(() => { jFriend1Arm.classList.add('offering'); jStick.classList.add('shown'); }, 10200);
  setTimeout(() => { jStick.classList.remove('shown'); jStick.classList.add('taken'); jStick.setAttribute('transform', 'translate(300, 340)'); }, 11200);
  setTimeout(() => { jStick.classList.remove('taken'); jStick.classList.add('in-mouth'); jStick.setAttribute('transform', 'translate(280, 320) rotate(-35deg)'); }, 12100);
  setTimeout(startReddening, 12600);
  setTimeout(() => {
    jToiletVitya.classList.add('fainting');
    jStick.classList.remove('in-mouth');
    jStick.classList.add('dropped');
    jStick.setAttribute('transform', 'translate(300, 420) rotate(45deg)');
    clearInterval(reddenInterval);
  }, 19900);
  setTimeout(fadeOn, 21400);
  setTimeout(() => { showScene(jPoliceScene); fadeOff(); }, 21900);
  setTimeout(fadeOn, 26000);
  setTimeout(() => {
    journeyOverlay.classList.remove('active');
    hideAllScenes(); fadeOff();
    playthroughCount++;
    journeyRunning = false;
    tanProgress = 0; slider.value = 26; updateHeat(26);
    playKamzoner();
  }, 26600);
}

function startGoldaJoke() {
  goldaBubble.style.display = 'block';
  setTimeout(() => {
    showPanel('kicked');
    window.__kickGame = { active: true, kicked: false };
  }, 1200);
  setTimeout(() => {
    if (!window.__kickGame || !window.__kickGame.kicked) {
      goldaBubble.style.display = 'none';
      hidePanel();
      window.__kickGame = null;
    }
  }, 5000);
}

function kickVitya() {
  const kg = window.__kickGame;
  if (!kg || !kg.active || kg.kicked) return;
  kg.kicked = true;
  kickedOnce = true;
  jVitya.classList.add('kicked');
  playScreamSound(0.7);
  playKamzoner();
  for (let i = 0; i < 6; i++) {
    const star = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    star.setAttribute('class', 'star-poop');
    star.textContent = ['💥', '⭐', '💫', '⭐'][i % 4];
    star.setAttribute('x', 450 + (Math.random() * 100 - 50));
    star.setAttribute('y', 340 + (Math.random() * 60 - 30));
    star.style.setProperty('--dx', (Math.random() * 80 - 40) + 'px');
    star.style.setProperty('--dy', (-40 - Math.random() * 40) + 'px');
    jSchoolScene.appendChild(star);
    setTimeout(() => star.remove(), 800);
  }
  goldaBubble.style.display = 'none';
  setTimeout(() => { jVitya.classList.remove('kicked'); hidePanel(); }, 1500);
}

function resetToiletScene() {
  jFriend1Arm.classList.remove('offering');
  jStick.classList.remove('shown', 'taken', 'in-mouth', 'dropped');
  jStick.setAttribute('transform', 'translate(520, 340)');
  jToiletVitya.classList.remove('fainting');
  const skinColor = '#7a4a2a';
  jToiletVityaFace.setAttribute('fill', skinColor);
  document.querySelectorAll('.toilet-skin').forEach(el => el.setAttribute('fill', skinColor));
}
function startReddening() {
  let sec = 0;
  clearInterval(reddenInterval);
  reddenInterval = setInterval(() => {
    sec++;
    const t = Math.min(1, sec / 7);
    const color = lerpColor('#7a4a2a', '#ff2222', t);
    jToiletVityaFace.setAttribute('fill', color);
    document.querySelectorAll('.toilet-skin').forEach(el => el.setAttribute('fill', color));
    if (sec >= 7) clearInterval(reddenInterval);
  }, 1000);
}

function startFireEnding() {
  fireGroup.style.display = 'block';
  vityaRoot.classList.add('on-fire');
  triggerScream(4500, 'А-А-А! ГОРЮ!', true, 1.5);
  setTimeout(() => {
    fireGroup.style.display = 'none';
    vityaRoot.classList.remove('on-fire');
    journeyRunning = false;
    playthroughCount++;
    startNextMiniGame();
  }, 5000);
}
