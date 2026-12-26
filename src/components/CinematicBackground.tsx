import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  z: number; // depth 0.2..1.0
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  shade: 'teal' | 'sky' | 'navy';
}

export default function CinematicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.42);
  const smoothX = useSpring(rawX, { stiffness: 70, damping: 24 });
  const smoothY = useSpring(rawY, { stiffness: 70, damping: 24 });

  // Multi-depth parallax offsets for 3D glass shapes & light orbs
  const orb1X = useTransform(smoothX, [0, 1], [-28, 28]);
  const orb1Y = useTransform(smoothY, [0, 1], [-20, 20]);
  const orb2X = useTransform(smoothX, [0, 1], [34, -34]);
  const orb2Y = useTransform(smoothY, [0, 1], [22, -22]);

  const glass1X = useTransform(smoothX, [0, 1], [-42, 42]);
  const glass1Y = useTransform(smoothY, [0, 1], [-30, 30]);
  const glass1Rot = useTransform(smoothX, [0, 1], [-10, 12]);

  const glass2X = useTransform(smoothX, [0, 1], [48, -48]);
  const glass2Y = useTransform(smoothY, [0, 1], [26, -26]);
  const glass2Rot = useTransform(smoothY, [0, 1], [14, -10]);

  const glass3X = useTransform(smoothX, [0, 1], [-22, 22]);
  const glass3Y = useTransform(smoothY, [0, 1], [32, -32]);

  const spotLeft = useTransform(smoothX, (v) => `${v * 100}%`);
  const spotTop = useTransform(smoothY, (v) => `${v * 100}%`);

  useEffect(() => {
    const handlePointer = (event: PointerEvent) => {
      if (prefersReduced || event.pointerType === 'touch') return;
      rawX.set(event.clientX / Math.max(window.innerWidth, 1));
      rawY.set(event.clientY / Math.max(window.innerHeight, 1));
    };

    window.addEventListener('pointermove', handlePointer, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointer);
  }, [prefersReduced, rawX, rawY]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const pointer = { x: 0.5, y: 0.42 };
    const target = { x: 0.5, y: 0.42 };
    const particles: Particle[] = [];

    const seed = (w: number, h: number) => {
      particles.length = 0;
      const count = w < 768 ? 22 : 48;
      const shades: Particle['shade'][] = ['teal', 'sky', 'navy'];
      for (let i = 0; i < count; i += 1) {
        const z = 0.25 + Math.random() * 0.75;
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          z,
          r: (1.2 + Math.random() * 2.2) * (0.65 + z * 0.7),
          vx: (Math.random() - 0.5) * 0.22 * z,
          vy: (-0.08 - Math.random() * 0.18) * z,
          alpha: (0.14 + Math.random() * 0.24) * (0.6 + z * 0.5),
          shade: shades[i % shades.length],
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particles.length === 0) seed(width, height);
    };

    const frame = () => {
      pointer.x += (target.x - pointer.x) * 0.05;
      pointer.y += (target.y - pointer.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const offsetX = (pointer.x - 0.5) * 56;
      const offsetY = (pointer.y - 0.5) * 42;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
        }

        const drawX = p.x - offsetX * p.z;
        const drawY = p.y - offsetY * p.z;

        if (p.shade === 'teal') {
          ctx.fillStyle = `rgba(86, 124, 141, ${p.alpha})`;
        } else if (p.shade === 'sky') {
          ctx.fillStyle = `rgba(165, 194, 214, ${p.alpha * 1.15})`;
        } else {
          ctx.fillStyle = `rgba(47, 65, 86, ${p.alpha * 0.4})`;
        }

        ctx.beginPath();
        ctx.arc(drawX, drawY, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced) {
        rafId = window.requestAnimationFrame(frame);
      }
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      target.x = event.clientX / Math.max(width, 1);
      target.y = event.clientY / Math.max(height, 1);
    };

    const onMotion = (event: MediaQueryListEvent) => {
      reduced = event.matches;
      window.cancelAnimationFrame(rafId);
      frame();
    };

    resize();
    frame();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    motionQuery.addEventListener('change', onMotion);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      motionQuery.removeEventListener('change', onMotion);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle cursor-following spotlight */}
      {!prefersReduced && (
        <motion.div
          style={{
            left: spotLeft,
            top: spotTop,
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="absolute hidden h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(200,217,230,0.34)_0%,rgba(86,124,141,0.08)_42%,transparent_72%)] md:block"
        />
      )}

      {/* Ambient deep-depth light orbs */}
      <motion.div
        style={prefersReduced ? undefined : { x: orb1X, y: orb1Y }}
        className="float-orb absolute -left-24 top-[10%] h-[360px] w-[360px] rounded-full bg-[#C8D9E6]/38 blur-3xl sm:h-[460px] sm:w-[460px]"
      />
      <motion.div
        style={prefersReduced ? undefined : { x: orb2X, y: orb2Y }}
        className="float-orb absolute -right-20 top-[42%] h-[320px] w-[320px] rounded-full bg-[#567C8D]/14 blur-3xl sm:h-[420px] sm:w-[420px]"
      />
      <div className="absolute bottom-[-8%] left-[28%] h-[340px] w-[340px] rounded-full bg-[#F5EFEB]/75 blur-3xl" />

      {/* Layered 3D frosted blue glass geometric shapes */}
      <motion.div
        style={prefersReduced ? undefined : { x: glass1X, y: glass1Y, rotate: glass1Rot }}
        className="hidden md:block absolute right-[6%] top-[16%] h-40 w-40 rounded-3xl border border-[#C8D9E6]/80 bg-gradient-to-br from-[#FFFFFF]/70 via-[#C8D9E6]/30 to-[#567C8D]/10 shadow-[0_24px_50px_-20px_rgba(47,65,86,0.16)] backdrop-blur-md lg:h-48 lg:w-48"
      />
      <motion.div
        style={prefersReduced ? undefined : { x: glass2X, y: glass2Y, rotate: glass2Rot }}
        className="hidden md:block absolute left-[4%] top-[56%] h-32 w-32 rounded-full border border-[#567C8D]/25 bg-gradient-to-tr from-[#C8D9E6]/35 via-[#FFFFFF]/55 to-transparent shadow-[0_20px_40px_-20px_rgba(86,124,141,0.22)] backdrop-blur-sm lg:h-44 lg:w-44"
      />
      <motion.div
        style={prefersReduced ? undefined : { x: glass3X, y: glass3Y }}
        className="hidden lg:block absolute right-[14%] bottom-[12%] h-28 w-52 -rotate-12 rounded-2xl border border-[#C8D9E6]/75 bg-gradient-to-r from-[#FFFFFF]/55 to-[#C8D9E6]/25 shadow-[0_18px_36px_-18px_rgba(47,65,86,0.14)] backdrop-blur-sm"
      />

      {/* Multi-depth drifting glowing particles canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
