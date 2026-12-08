import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Maximize2, Minimize2, Pause, Play, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { Product } from '../types';
import { discountPct, formatINR } from '../utils/format';

interface ProductVideoReelProps {
  product: Product;
  images: string[];
}

const SCENE_DURATION_MS = 3800;

export const ProductVideoReel: React.FC<ProductVideoReelProps> = ({ product, images }) => {
  const slides = useMemo(() => (images.length > 0 ? images : ['/img/prod_ps5.jpg']), [images]);
  const totalDurationMs = slides.length * SCENE_DURATION_MS;

  const [playing, setPlaying] = useState(true);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [muted, setMuted] = useState(true);
  const [expanded, setExpanded] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const loadedImgsRef = useRef<HTMLImageElement[]>([]);
  const lastTickRef = useRef<number | null>(null);

  const off = discountPct(product.price, product.mrp);
  const highlights = useMemo(() => {
    const base =
      product.highlights && product.highlights.length > 0
        ? product.highlights
        : ['3D Studio Build & Finish', `${off > 0 ? `${off}% Off Launch Deal` : 'Best Value Offer'}`, '7-Day Easy Replacement'];
    return base;
  }, [product.highlights, off]);

  // Preload product images safely for Canvas rendering
  useEffect(() => {
    const imgs: HTMLImageElement[] = slides.map((src) => {
      const im = new Image();
      im.referrerPolicy = 'no-referrer';
      im.src = src;
      return im;
    });
    loadedImgsRef.current = imgs;
  }, [slides]);

  // Playback timer loop
  useEffect(() => {
    if (!playing) {
      lastTickRef.current = null;
      return;
    }
    let rafId = 0;
    const step = (now: number) => {
      if (lastTickRef.current !== null) {
        const dt = Math.min(80, now - lastTickRef.current);
        setElapsedMs((prev) => (prev + dt) % totalDurationMs);
      }
      lastTickRef.current = now;
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [playing, totalDurationMs]);

  // Draw crisp 60fps Canvas Product Commercial Reel
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;

    const sceneIdx = Math.min(slides.length - 1, Math.floor(elapsedMs / SCENE_DURATION_MS));
    const nextIdx = (sceneIdx + 1) % slides.length;
    const sceneLocal = (elapsedMs % SCENE_DURATION_MS) / SCENE_DURATION_MS; // 0..1

    // Studio radial gradient backdrop
    const bgGrad = ctx.createRadialGradient(W * 0.5, H * 0.42, 40, W * 0.5, H * 0.5, W * 0.72);
    if (product.cat === 'preorder') {
      bgGrad.addColorStop(0, '#ffffff');
      bgGrad.addColorStop(0.68, '#f5f3ff');
      bgGrad.addColorStop(1, '#e0e7ff');
    } else {
      bgGrad.addColorStop(0, '#ffffff');
      bgGrad.addColorStop(0.7, '#f8fafc');
      bgGrad.addColorStop(1, '#e2e8f0');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle animated floor studio shadow
    const shadowScale = 0.85 + Math.sin(sceneLocal * Math.PI) * 0.12;
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(W * 0.5, H * 0.82, 175 * shadowScale, 20 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.14)';
    ctx.filter = 'blur(12px)';
    ctx.fill();
    ctx.restore();

    // Draw primary image with smooth 3D Ken Burns pan/zoom & gentle float
    const drawImageWithMotion = (imgEl: HTMLImageElement | undefined, alpha: number, progress: number, dir: number) => {
      if (!imgEl || !imgEl.complete || imgEl.naturalWidth === 0) return;
      ctx.save();
      ctx.globalAlpha = alpha;
      const zoom = 1.0 + progress * 0.14;
      const panX = Math.sin(progress * Math.PI) * 14 * dir;
      const floatY = Math.sin(progress * Math.PI * 2) * 5;
      const maxBoxW = W * 0.66;
      const maxBoxH = H * 0.68;
      const ratio = Math.min(maxBoxW / imgEl.naturalWidth, maxBoxH / imgEl.naturalHeight);
      const drawW = imgEl.naturalWidth * ratio * zoom;
      const drawH = imgEl.naturalHeight * ratio * zoom;
      const dx = W * 0.5 - drawW / 2 + panX;
      const dy = H * 0.46 - drawH / 2 + floatY;
      ctx.drawImage(imgEl, dx, dy, drawW, drawH);
      ctx.restore();
    };

    const curImg = loadedImgsRef.current[sceneIdx];
    const nxtImg = loadedImgsRef.current[nextIdx];

    if (sceneLocal > 0.82 && slides.length > 1) {
      const fade = (sceneLocal - 0.82) / 0.18;
      drawImageWithMotion(curImg, 1 - fade, sceneLocal, sceneIdx % 2 === 0 ? 1 : -1);
      drawImageWithMotion(nxtImg, fade, 0, nextIdx % 2 === 0 ? 1 : -1);
    } else {
      drawImageWithMotion(curImg, 1, sceneLocal, sceneIdx % 2 === 0 ? 1 : -1);
    }

    // Specular light sheen sweep across stage
    const sheenX = ((elapsedMs % 4200) / 4200) * (W + 240) - 120;
    const sheenGrad = ctx.createLinearGradient(sheenX - 90, 0, sheenX + 90, H);
    sheenGrad.addColorStop(0, 'rgba(255,255,255,0)');
    sheenGrad.addColorStop(0.5, 'rgba(255,255,255,0.22)');
    sheenGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(0, 0, W, H);
  }, [elapsedMs, slides.length, product.cat]);

  const currentSceneIdx = Math.min(slides.length - 1, Math.floor(elapsedMs / SCENE_DURATION_MS));
  const activeHighlight = highlights[currentSceneIdx % highlights.length];
  const progressPct = Math.min(100, (elapsedMs / totalDurationMs) * 100);
  const currentSec = Math.floor(elapsedMs / 1000);
  const totalSec = Math.ceil(totalDurationMs / 1000);

  return (
    <div
      className={expanded ? 'reel-wrap expanded' : 'reel-wrap'}
      onClick={(e) => e.stopPropagation()}
    >
      <canvas ref={canvasRef} width={720} height={540} className="reel-canvas" />

      {/* Live Video Commercial Overlay Badges */}
      <div className="reel-top-bar">
        <span className="reel-live-pill">
          <Sparkles size={11} /> PRODUCT SHOWCASE VIDEO · {slides.length} ANGLES
        </span>
        <span className="reel-offer-pill">
          {off > 0 ? `${off}% OFF · ${formatINR(product.price)}` : formatINR(product.price)}
        </span>
      </div>

      {/* Animated Spec Lower Third */}
      <div className="reel-caption-bar">
        <div className="reel-caption-brand">{product.brand} · Angle {currentSceneIdx + 1}/{slides.length}</div>
        <div className="reel-caption-text">{activeHighlight}</div>
      </div>

      {/* Video Player Controls */}
      <div className="reel-controls">
        <button
          type="button"
          className="reel-btn"
          onClick={() => setPlaying((p) => !p)}
          title={playing ? 'Pause Video' : 'Play Video'}
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
        </button>

        <button
          type="button"
          className="reel-btn"
          onClick={() => {
            setElapsedMs(0);
            setPlaying(true);
          }}
          title="Replay"
        >
          <RotateCcw size={13} />
        </button>

        <div
          className="reel-scrub"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            setElapsedMs(ratio * totalDurationMs);
          }}
        >
          <div className="reel-scrub-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <span className="reel-time">
          0:{String(currentSec).padStart(2, '0')} / 0:{String(totalSec).padStart(2, '0')}
        </span>

        <button
          type="button"
          className="reel-btn"
          onClick={() => setMuted((m) => !m)}
          title={muted ? 'Unmute Visual Audio Indicator' : 'Mute'}
        >
          {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
        </button>

        <button
          type="button"
          className="reel-btn"
          onClick={() => setExpanded((x) => !x)}
          title={expanded ? 'Exit Wide View' : 'Expand Player'}
        >
          {expanded ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
        </button>
      </div>
    </div>
  );
};
