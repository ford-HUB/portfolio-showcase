"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import formalProfile from "@/assets/formal.jpg";
import { cn } from "@/lib/utils";

/** Logical size of the avatar box in CSS pixels. */
const BOX = 112;
/** Sampling step: one cell per STEP x STEP block of the source image. */
const STEP = 4;
/** Seconds the transition takes in each direction. */
const DURATION = 1.6;
/** Fraction of the timeline the wave crest takes to cross the portrait. */
const STAGGER = 0.55;
/** Unit vector of the sweep: from the top-right edge down to the left. */
const WAVE_X = Math.SQRT1_2;
const WAVE_Y = Math.SQRT1_2;

type Particle = {
  x: number;
  y: number;
  dx: number;
  dy: number;
  delay: number;
  /** 0 = black, 1 = white. Drives the resting halftone cell size. */
  lum: number;
  color: string;
};

const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/** Cover-fit a source image into a square box, like object-fit: cover. */
function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  size: number,
) {
  const sourceW = img.naturalWidth || img.width;
  const sourceH = img.naturalHeight || img.height;
  const scale = Math.max(size / sourceW, size / sourceH);
  const w = sourceW * scale;
  const h = sourceH * scale;
  ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
}

/** Null when the image can't be read back (a cross-origin photo served without CORS). */
function buildParticles(img: HTMLImageElement): Particle[] | null {
  const sampler = document.createElement("canvas");
  sampler.width = BOX;
  sampler.height = BOX;
  const ctx = sampler.getContext("2d", { willReadFrequently: true });
  if (!ctx) return [];

  drawCover(ctx, img, BOX);
  let data: Uint8ClampedArray;
  try {
    data = ctx.getImageData(0, 0, BOX, BOX).data;
  } catch {
    return null;
  }
  const particles: Particle[] = [];

  for (let y = 0; y < BOX; y += STEP) {
    for (let x = 0; x < BOX; x += STEP) {
      // Average the whole cell so the halftone grid reads smoothly instead
      // of picking up single-pixel noise.
      let r = 0;
      let g = 0;
      let b = 0;
      let count = 0;

      for (let sy = y; sy < Math.min(y + STEP, BOX); sy += 1) {
        for (let sx = x; sx < Math.min(x + STEP, BOX); sx += 1) {
          const i = (sy * BOX + sx) * 4;
          if (data[i + 3] < 8) continue;
          r += data[i];
          g += data[i + 1];
          b += data[i + 2];
          count += 1;
        }
      }

      if (count === 0) continue;
      r = Math.round(r / count);
      g = Math.round(g / count);
      b = Math.round(b / count);

      // Position along the sweep: 0 at the top-right corner, 1 at the
      // bottom-left one, so the crest enters top-right and rolls out left.
      const cx = x + STEP / 2;
      const cy = y + STEP / 2;
      const axis = (BOX - cx + cy) / (2 * BOX);
      // Cells ride the crest along the sweep, with a little sideways sway.
      const sway = (Math.random() - 0.5) * 4;
      const drift = 6 + Math.random() * 7;

      particles.push({
        x,
        y,
        dx: -drift * WAVE_X + sway * WAVE_Y,
        dy: drift * WAVE_Y + sway * WAVE_X,
        delay: axis * STAGGER + Math.random() * 0.04,
        lum: (0.299 * r + 0.587 * g + 0.114 * b) / 255,
        color: `${r},${g},${b}`,
      });
    }
  }

  return particles;
}

/** `src` is an uploaded photo's URL; without it the shipped portrait is shown. */
export function ProfileAvatar({
  src,
  className,
}: {
  src?: string | null;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const plainRef = useRef<HTMLImageElement | null>(null);
  const progressRef = useRef(0);
  const targetRef = useRef(0);
  const frameRef = useRef<number | null>(null);
  const lastTimeRef = useRef(0);

  const [revealed, setRevealed] = useState(false);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = canvas.width / BOX;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, BOX, BOX);
    if (plainRef.current) {
      drawCover(ctx, plainRef.current, BOX);
      return;
    }

    const progress = progressRef.current;
    const span = 1 - STAGGER;

    for (const p of particlesRef.current) {
      const local = (progress - p.delay) / span;
      const t = local <= 0 ? 0 : local >= 1 ? 1 : easeInOut(local);

      // Solid in the shadows, a small dot in the highlights — the halftone
      // lattice at rest, filling out to a complete tile once revealed.
      const dot = 0.4 + 0.6 * (1 - p.lum);
      const size = STEP * (dot + (1 - dot) * t);
      const inset = (STEP - size) / 2;
      // Cells drift out and back, so both ends of the transition sit tidy.
      const bloom = Math.sin(Math.PI * t);

      ctx.fillStyle = `rgba(${p.color},${1 - 0.15 * bloom})`;
      ctx.fillRect(
        p.x + inset + p.dx * bloom,
        p.y + inset + p.dy * bloom,
        size,
        size,
      );
    }
  }, []);

  const run = useCallback(
    (target: number) => {
      targetRef.current = target;

      if (particlesRef.current.length === 0) {
        progressRef.current = target;
        return;
      }

      function step(time: number) {
        const last = lastTimeRef.current || time;
        lastTimeRef.current = time;
        const delta = Math.min((time - last) / 1000, 1 / 24);

        const goal = targetRef.current;
        const direction = goal > progressRef.current ? 1 : -1;
        const next = progressRef.current + (direction * delta) / DURATION;
        progressRef.current =
          direction > 0 ? Math.min(next, goal) : Math.max(next, goal);

        render();

        if (progressRef.current !== goal) {
          frameRef.current = requestAnimationFrame(step);
          return;
        }

        frameRef.current = null;
        lastTimeRef.current = 0;
      }

      if (frameRef.current === null) {
        lastTimeRef.current = 0;
        frameRef.current = requestAnimationFrame(step);
      }
    },
    [render],
  );

  // Sampled from the <img> the browser already downloaded, so the effect
  // costs no extra network request.
  const sample = useCallback(() => {
    const img = imageRef.current;
    if (!img?.complete || img.naturalWidth === 0) return;
    const particles = buildParticles(img);
    particlesRef.current = particles ?? [];
    plainRef.current = particles ? null : img;
    render();
  }, [render]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = BOX * dpr;
    canvas.height = BOX * dpr;
    sample();

    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    };
  }, [sample]);

  useEffect(() => {
    run(revealed ? 1 : 0);
  }, [revealed, run]);

  return (
    <button
      type="button"
      aria-label={revealed ? "Show the halftone portrait" : "Show the photo"}
      aria-pressed={revealed}
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      onFocus={() => setRevealed(true)}
      onBlur={() => setRevealed(false)}
      onClick={() => setRevealed((value) => !value)}
      className={cn(
        "group relative size-28 shrink-0 overflow-hidden rounded-2xl border border-border bg-background",
        "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      {/* The real photo sits underneath and takes over once the cells settle. */}
      <Image
        {...(src
          ? { src, unoptimized: true, crossOrigin: "anonymous" as const }
          : { src: formalProfile, placeholder: "blur" as const })}
        alt="Cris Dyford C. Bonghanoy"
        ref={imageRef}
        onLoad={sample}
        fill
        sizes="112px"
        priority
        className={cn(
          "object-cover transition-opacity ease-out",
          revealed
            ? "opacity-100 delay-[1150ms] duration-500"
            : "opacity-0 duration-200",
        )}
      />

      <canvas
        ref={canvasRef}
        aria-hidden
        className={cn(
          "absolute inset-0 size-full transition-opacity ease-out",
          revealed
            ? "opacity-0 delay-[1250ms] duration-500"
            : "opacity-100 duration-200",
        )}
      />

      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset transition-colors duration-700",
          revealed ? "ring-foreground/15" : "ring-transparent",
        )}
      />
    </button>
  );
}
