// Confetti bursts on finds and wins, drawn as falling paper scraps.
import { OBJECT_COLOURS } from './palette-bright-harbour.js';

export function burst(state, x, y, count = 22) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 190;
    state.particles.push({
      x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 130,
      life: 0, ttl: 0.9 + Math.random() * 0.7,
      colour: OBJECT_COLOURS[i % OBJECT_COLOURS.length],
      size: 5 + Math.random() * 6, spin: Math.random() * 9,
    });
  }
}
export function tickParticles(state, dt) {
  for (const p of state.particles) {
    p.life += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 420 * dt; p.spin += dt * 7;
  }
  state.particles = state.particles.filter((p) => p.life < p.ttl);
}
export function drawParticles(ctx, state) {
  for (const p of state.particles) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.spin);
    ctx.globalAlpha = Math.max(0, 1 - p.life / p.ttl);
    ctx.fillStyle = p.colour; ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}
