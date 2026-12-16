// Tiny WebAudio synth: no audio files, everything is oscillator notes.
export function createAudio() {
  let ctx = null;
  function ensure() {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { ctx = null; } }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, dur = 0.14, type = 'sine', delay = 0, gain = 0.12) {
    const ac = ensure(); if (!ac) return;
    const osc = ac.createOscillator(), g = ac.createGain();
    const t = ac.currentTime + delay;
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g).connect(ac.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  }
  return {
    unlock: ensure,
    find() { tone(660, 0.12, 'triangle'); tone(880, 0.16, 'triangle', 0.09); tone(1320, 0.2, 'sine', 0.18, 0.08); },
    miss() { tone(180, 0.2, 'sawtooth', 0, 0.06); tone(140, 0.24, 'sawtooth', 0.08, 0.06); },
    hint() { tone(1046, 0.12, 'sine'); tone(1046, 0.12, 'sine', 0.16); },
    click() { tone(520, 0.06, 'triangle', 0, 0.07); },
    win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'triangle', i * 0.13)); },
    lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.26, 'triangle', i * 0.16)); },
  };
}
