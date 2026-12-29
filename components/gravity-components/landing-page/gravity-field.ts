/** A lattice of lines that bends toward a large body and its small satellite. */

const CELL = 48;
const STEP = 12;
const BLEED = CELL * 2;

export interface FieldState {
  /** Offset of the body from its resting position, in px. */
  leanX: number;
  leanY: number;
  /** 0 = flat lattice and no body, 1 = fully formed. */
  mass: number;
  /** Satellite position on its orbit, in radians. */
  angle: number;
}

/** Resting position and radius of the body for a given hero size. */
export function getBody(width: number, height: number) {
  const wide = width >= 1024;
  return {
    x: width * (wide ? 0.76 : 0.5),
    y: height * (wide ? 0.5 : 0.8),
    r: wide ? Math.min(width * 0.075, height * 0.15) : Math.min(width, height) * 0.11,
  };
}

export function createGravityField(
  canvas: HTMLCanvasElement,
  bodyFor: typeof getBody = getBody,
) {
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(state: FieldState) {
    if (!ctx || !width || !height) return;

    const theme = getComputedStyle(document.documentElement);
    const lineColor = theme.getPropertyValue("--foreground").trim();
    const bodyColor = theme.getPropertyValue("--primary").trim();

    const body = bodyFor(width, height);
    const bx = body.x + state.leanX;
    const by = body.y + state.leanY;
    const orbit = body.r * 2.3;
    const sx = bx + Math.cos(state.angle) * orbit;
    const sy = by + Math.sin(state.angle) * orbit * 0.9;
    const bodyReach = (body.r * 1.9) ** 2;
    const moonReach = (body.r * 0.5) ** 2;

    ctx.clearRect(0, 0, width, height);
    ctx.beginPath();

    const plot = (x: number, y: number, first: boolean) => {
      const dx = bx - x;
      const dy = by - y;
      const pull = (0.8 * state.mass * bodyReach) / (dx * dx + dy * dy + bodyReach);
      const mx = sx - x;
      const my = sy - y;
      const moonPull = (0.45 * state.mass * moonReach) / (mx * mx + my * my + moonReach);
      const px = x + dx * pull + mx * moonPull;
      const py = y + dy * pull + my * moonPull;
      if (first) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    };

    // Lines start outside the canvas so bending never exposes an edge.
    const from = -BLEED;
    const right = width + BLEED;
    const bottom = height + BLEED;
    for (let x = from; x <= right; x += CELL) {
      for (let y = from; y <= bottom; y += STEP) plot(x, y, y === from);
    }
    for (let y = from; y <= bottom; y += CELL) {
      for (let x = from; x <= right; x += STEP) plot(x, y, x === from);
    }

    ctx.strokeStyle = lineColor;
    ctx.globalAlpha = 0.22;
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.globalAlpha = 1;
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.arc(bx, by, Math.max(0, body.r * state.mass), 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(sx, sy, Math.max(0, body.r * 0.11 * state.mass), 0, Math.PI * 2);
    ctx.fill();
  }

  return { resize, draw };
}
