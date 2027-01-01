import { useEffect, useRef } from 'react';
import { createGlobe } from '../globe/engine.js';

export default function OrbitGlobe({ mode, onEvent, onStats }) {
  const canvasRef = useRef(null);
  const apiRef = useRef(null);
  const cbRef = useRef({ onEvent, onStats });
  cbRef.current = { onEvent, onStats };

  useEffect(() => {
    const canvas = canvasRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const api = createGlobe(canvas, {
      reducedMotion: reduced,
      onEvent: (e) => cbRef.current.onEvent?.(e),
      onStats: (s) => cbRef.current.onStats?.(s),
    });
    apiRef.current = api;

    const ro = new ResizeObserver(() => api.resize());
    ro.observe(canvas.parentElement);

    let inView = true;
    const sync = () => api.setRunning(inView && !document.hidden);
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    io.observe(canvas);
    document.addEventListener('visibilitychange', sync);

    return () => {
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      api.destroy();
    };
  }, []);

  useEffect(() => {
    apiRef.current?.setMode(mode);
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      className="globe-canvas"
      role="img"
      aria-label="Illustrative view of Earth with satellites and debris in low Earth orbit being analysed, flagged and selected as removal targets"
    />
  );
}
