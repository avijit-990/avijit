import { useEffect, useRef } from 'react';

// The moving network behind the page. It fills the window and stays put while
// the page scrolls, so the same number of dots covers every section.
type Dot = { x: number; y: number; vx: number; vy: number; r: number };

const LINK = 130;
const MOUSE_LINK = 170;

// Text that sits straight on the background. Dots fade out near it, so none
// of them looks like a stray full stop.
const QUIET = 'main h1, main h2, .badge, .place, .intro, .sub, .goal p, .top .logo, .top nav';
const FADE = 40;

export default function ParticleNetwork() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0, height = 0, frame = 0;
    let dots: Dot[] = [];
    let mouse: { x: number; y: number } | null = null;
    let zones: { left: number; top: number; right: number; bottom: number }[] = [];
    let age = 0;

    function findText() {
      const range = document.createRange();
      zones = [];
      for (const el of document.querySelectorAll(QUIET)) {
        range.selectNodeContents(el); // the words themselves, not the full-width box
        const r = range.getBoundingClientRect();
        if (r.width && r.bottom > -FADE && r.top < height + FADE) zones.push(r);
      }
    }

    // 1 in open space, down to 0.1 behind text.
    function level(x: number, y: number) {
      let far = FADE;
      for (const z of zones)
        far = Math.min(far, Math.hypot(Math.max(z.left - x, 0, x - z.right), Math.max(z.top - y, 0, y - z.bottom)));
      return 0.1 + 0.9 * (far / FADE);
    }

    function resize() {
      const scale = Math.min(devicePixelRatio || 1, 2);
      const oldW = width || innerWidth, oldH = height || innerHeight;
      width = innerWidth;
      height = innerHeight;
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      const count = Math.min(Math.max(Math.round((width * height) / 14000), 26), 110);
      dots = dots.slice(0, count).map((d) => ({ ...d, x: (d.x / oldW) * width, y: (d.y / oldH) * height }));
      while (dots.length < count)
        dots.push({
          x: Math.random() * width, y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.75, vy: (Math.random() - 0.5) * 0.75,
          r: Math.random() * 1.5 + 1.2,
        });
      if (still.matches) draw();
    }

    function line(ax: number, ay: number, bx: number, by: number, colour: string, alpha: number, w: number) {
      ctx.strokeStyle = `rgba(${colour}, ${alpha})`;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    }

    function draw() {
      const light = document.documentElement.classList.contains('light');
      const accent = light ? '8, 145, 178' : '34, 211, 238';
      if (age++ % 20 === 0) findText();
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = light ? 'rgb(15, 23, 42)' : 'rgb(255, 255, 255)';
      const levels = dots.map((d) => level(d.x, d.y));
      dots.forEach((d, i) => {
        ctx.globalAlpha = (light ? 0.3 : 0.38) * levels[i];
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
      dots.forEach((a, i) => {
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const far = Math.hypot(a.x - b.x, a.y - b.y);
          if (far >= LINK) continue;
          const calm = Math.min(levels[i], levels[j], level((a.x + b.x) / 2, (a.y + b.y) / 2));
          line(a.x, a.y, b.x, b.y, accent, (1 - far / LINK) * 0.2 * calm, 0.85);
        }
        if (mouse) {
          const far = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (far < MOUSE_LINK) line(a.x, a.y, mouse.x, mouse.y, accent, (1 - far / MOUSE_LINK) * 0.4, 1.1);
        }
      });
    }

    function tick() {
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > width) d.vx = -d.vx;
        if (d.y < 0 || d.y > height) d.vy = -d.vy;
        d.x = Math.max(0, Math.min(d.x, width));
        d.y = Math.max(0, Math.min(d.y, height));
      }
      draw();
      frame = requestAnimationFrame(tick);
    }

    const scrolled = () => { age = 0; if (still.matches) draw(); };
    const move = (e: PointerEvent) => { mouse = e.pointerType === 'mouse' ? { x: e.clientX, y: e.clientY } : null; };
    const leave = () => { mouse = null; };
    const start = () => { cancelAnimationFrame(frame); if (still.matches) draw(); else tick(); };

    resize();
    start();
    addEventListener('resize', resize);
    addEventListener('scroll', scrolled, { passive: true });
    addEventListener('pointermove', move);
    document.addEventListener('pointerleave', leave);
    still.addEventListener('change', start);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('resize', resize);
      removeEventListener('scroll', scrolled);
      removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      still.removeEventListener('change', start);
    };
  }, []);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
