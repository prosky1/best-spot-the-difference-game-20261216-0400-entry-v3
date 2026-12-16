// Renders one twin panel; the right panel applies each registered change.
import { colourAt, shiftedColour } from './palette-bright-harbour.js';
import { drawBackdrop, drawTideVeil } from './draw-sea-tide-waves.js';
import { drawSun, drawCloud, drawGull, drawKite } from './draw-sky-sun-clouds.js';
import { drawLighthouse } from './draw-lighthouse.js';
import { drawBoat } from './draw-boats-sails.js';
import { drawHouse, drawAwning, drawTree } from './draw-houses-roofs.js';
import { drawCrane, drawCrate } from './draw-cranes-cargo.js';
import { drawBuoy, drawBarrel, drawLifeRing, drawAnchor, drawWheel } from './draw-buoys-barrels-crates.js';
import { drawFlag, drawLamp } from './draw-gulls-flags-lamps.js';
import { differenceForObject } from './chart-generator.js';

function paintObject(ctx, obj, x, y, s, colour, pattern) {
  switch (obj.kind) {
    case 'sun': return drawSun(ctx, x, y, s, colour, pattern);
    case 'cloud': return drawCloud(ctx, x, y, s, colour, pattern);
    case 'gull': return drawGull(ctx, x, y, s, colour);
    case 'kite': return drawKite(ctx, x, y, s, colour, pattern);
    case 'flag': return drawFlag(ctx, x, y, s, colour, pattern, obj.flip);
    case 'lighthouse': return drawLighthouse(ctx, x, y, s, colour, pattern);
    case 'house': return drawHouse(ctx, x, y, s, colour, pattern);
    case 'crane': return drawCrane(ctx, x, y, s, colour, pattern);
    case 'tree': return drawTree(ctx, x, y, s, colour, pattern);
    case 'lamp': return drawLamp(ctx, x, y, s, colour, pattern);
    case 'awning': return drawAwning(ctx, x, y, s, colour, pattern);
    case 'boat': return drawBoat(ctx, x, y, s, colour, pattern, obj.flip, obj.harbourHull);
    case 'buoy': return drawBuoy(ctx, x, y, s, colour, pattern);
    case 'barrel': return drawBarrel(ctx, x, y, s, colour, pattern);
    case 'crate': return drawCrate(ctx, x, y, s, colour, pattern);
    case 'wheel': return drawWheel(ctx, x, y, s, colour, pattern);
    case 'anchor': return drawAnchor(ctx, x, y, s, colour, pattern);
    case 'lifeRing': return drawLifeRing(ctx, x, y, s, colour, pattern);
    default: return drawBuoy(ctx, x, y, s, colour, pattern);
  }
}

export function drawScenePanel(ctx, rect, chart, side, tide) {
  ctx.save();
  ctx.beginPath(); ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 18); ctx.clip();
  drawBackdrop(ctx, rect, tide);
  for (const obj of chart.objects) {
    const diff = side === 'right' ? differenceForObject(chart, obj.id) : null;
    if (diff && diff.type === 'missing') continue;
    let nx = obj.x, ny = obj.y, scale = obj.scale;
    let colour = colourAt(obj.colourIndex);
    if (obj.kind === 'house') colour = obj.harbourRoof;
    if (obj.kind === 'sun') colour = '#ffd23f';
    if (obj.kind === 'cloud') colour = '#ffffff';
    let pattern = false;
    if (diff) {
      if (diff.type === 'colour') colour = shiftedColour(obj.colourIndex, diff.colourStep);
      if (diff.type === 'moved') nx += diff.moveDx;
      if (diff.type === 'pattern') pattern = true;
      if (diff.type === 'size') scale *= diff.sizeFactor;
    }
    const x = rect.x + nx * rect.w, y = rect.y + ny * rect.h, s = scale * 0.92;
    paintObject(ctx, obj, x, y, s, colour, pattern);
    if (diff && diff.type === 'count') {
      paintObject(ctx, obj, x + 52, y + 10, s * 0.72, shiftedColour(obj.colourIndex, 2), false);
    }
  }
  drawTideVeil(ctx, rect, tide);
  ctx.restore();
  ctx.strokeStyle = '#17324f'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 18); ctx.stroke();
}
