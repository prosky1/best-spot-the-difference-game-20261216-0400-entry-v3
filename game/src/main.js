// Boot: canvas scaling, action table, animation loop, status announcements.
import { createState, loadChart, say, remaining, foundCount } from './game-state.js';
import { renderFrame } from './render-frame.js';
import { attachPointer } from './input-pointer.js';
import { attachKeyboard } from './input-keyboard.js';
import { createAudio } from './audio-synth.js';
import { useHint } from './hint-system.js';
import { toggleBlink } from './blink-compare.js';
import { tickTimer } from './timer-rush-mode.js';
import { tickParticles, burst } from './particles-confetti.js';
import { nextChart, restartChart, loseChart } from './level-progression.js';
import { dailyChartIndex, dailySeed, dailyLabel } from './daily-seed.js';
import { loadBest, saveBest } from './storage-best-score.js';
import { applyShotPreset } from './shot-presets.js';
import { auditCatalogue } from './fairness-audit.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const state = createState();
const audio = createAudio();
state.best = loadBest();

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) applyShotPreset(state, shot);
else if (params.get('chart')) loadChart(state, Number(params.get('chart')) || 0);

const audit = auditCatalogue();
if (!audit.ok) console.error('fairness audit problems', audit.problems);

const actions = {
  hint() { audio.unlock(); useHint(state, audio); },
  blink() { audio.click(); say(state, toggleBlink(state) ? 'Blink-compare ON: the AFTER picture flickers to BEFORE.' : 'Blink-compare off.', 3); },
  loupe() { audio.click(); state.loupe = !state.loupe; say(state, state.loupe ? 'Loupe ON: hover a picture to magnify it.' : 'Loupe off.', 3); },
  rush() {
    audio.unlock();
    state.mode = state.mode === 'rush' ? 'normal' : 'rush';
    if (state.mode === 'rush') { state.rushLeft = 120; say(state, '⚡ RUSH: clear all 13 before the clock dies!', 4); }
    else say(state, 'Rush off. Take your time, keeper-watcher.', 3);
  },
  daily() {
    audio.unlock();
    state.mode = 'normal';
    loadChart(state, dailyChartIndex(), dailySeed());
    say(state, `${dailyLabel()}: ${state.chart.title}. Same chart for everyone today!`, 5);
  },
  restart() { audio.click(); restartChart(state); },
  next() { audio.click(); nextChart(state); },
};

attachPointer(canvas, state, audio, actions);
attachKeyboard(state, audio, actions);

function fitCanvas() {
  const scale = Math.min(innerWidth / 1280, innerHeight / 800);
  canvas.style.width = `${Math.floor(1280 * scale)}px`;
  canvas.style.height = `${Math.floor(800 * scale)}px`;
}
addEventListener('resize', fitCanvas);
fitCanvas();

let last = performance.now();
let announced = '';
function frame(nowMs) {
  const dt = Math.min(0.05, (nowMs - last) / 1000);
  last = nowMs;
  if (!shot) {
    const event = tickTimer(state, dt);
    if (event === 'timeout') {
      loseChart(state, 'Rush clock ran out.', audio);
      state.best = saveBest(state.score);
      burst(state, 640, 280, 30);
    }
    tickParticles(state, dt);
    state.misses = state.misses.filter((m) => state.elapsed - m.born < 1);
  }
  renderFrame(ctx, state, nowMs / 1000);
  const line = `${foundCount(state)} found, ${remaining(state)} left. ${state.toast}`;
  if (line !== announced) { announced = line; status.textContent = line; }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Test hooks: headless playtests drive the real state through these.
window.__tideLedger = { state, actions, audit };
