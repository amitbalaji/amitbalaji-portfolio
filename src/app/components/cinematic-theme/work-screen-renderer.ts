import { WorkScreen } from '../../data/cinematic.data';

export function drawWorkScreen(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  screen: WorkScreen,
  time: number,
): void {
  // Base dark panel
  ctx.fillStyle = '#0d1018';
  ctx.fillRect(0, 0, w, h);

  // Subtle top bar
  ctx.fillStyle = '#151926';
  ctx.fillRect(0, 0, w, 34);

  // Traffic lights
  const dots = ['#4f88d8', '#84afe5', '#2f66b8'];
  dots.forEach((c, idx) => {
    ctx.beginPath();
    ctx.arc(18 + idx * 14, 17, 4, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });

  // URL pill
  ctx.fillStyle = '#0a0c12';
  ctx.fillRect(72, 8, w - 150, 18);
  ctx.fillStyle = '#9a9ca3';
  ctx.font = '10px "Space Mono", monospace';
  ctx.fillText(`amitbalaji.dev / ${screen.index}`, 82, 20);

  // Accent glow
  const grad = ctx.createRadialGradient(w * 0.78, h * 0.35, 10, w * 0.78, h * 0.35, w * 0.55);
  grad.addColorStop(0, 'rgba(132, 175, 229, 0.22)');
  grad.addColorStop(1, 'rgba(13, 16, 24, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 34, w, h - 34);

  // Kind tag
  ctx.fillStyle = screen.accent;
  ctx.font = 'bold 11px "Space Mono", monospace';
  ctx.fillText(screen.kind, 24, 68);

  // Title
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 22px "Newsreader Variable", Georgia, serif';
  ctx.fillText(screen.title, 24, 98);

  // Metric pill
  ctx.fillStyle = 'rgba(132, 175, 229, 0.16)';
  ctx.fillRect(w - 134, 54, 110, 24);
  ctx.fillStyle = '#a3c4f1';
  ctx.font = 'bold 10px "Space Mono", monospace';
  ctx.fillText(screen.metric, w - 124, 70);

  // Animated bars / lines
  screen.lines.forEach((line, idx) => {
    const y = 132 + idx * 38;
    ctx.fillStyle = '#141824';
    ctx.fillRect(24, y, w - 48, 28);

    const pulse = 0.65 + 0.25 * Math.sin(time * 1.4 + idx * 1.1);
    ctx.fillStyle = 'rgba(132, 175, 229, 0.22)';
    ctx.fillRect(24, y, (w - 48) * pulse, 28);

    ctx.fillStyle = '#f4f4f2';
    ctx.font = '11px "Space Mono", monospace';
    ctx.fillText(`> ${line}`, 34, y + 18);
  });

  // Animated wave at bottom
  ctx.beginPath();
  ctx.strokeStyle = screen.accent;
  ctx.lineWidth = 2;
  for (let x = 24; x <= w - 24; x += 8) {
    const y = h - 32 + Math.sin(x * 0.03 + time * 2.2) * 8;
    if (x === 24) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}
