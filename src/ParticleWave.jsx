
import { useEffect, useRef } from 'react';

function ParticleWave() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let frameId;
    let time = 0;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const mouse = {
      x: 0.5,
      y: 0.65,
      active: false,
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();

      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (!inside) {
        mouse.active = false;
        return;
      }

      mouse.x = (event.clientX - rect.left) / rect.width;
      mouse.y = (event.clientY - rect.top) / rect.height;
      mouse.active = true;
    };

    const handlePointerLeave = () => {
      mouse.active = false;
    };

    const getWaveY = (x, layer, phase) => {
      const normalizedX = x / width;

      const baseY = height * (0.69 + layer * 0.045);

      const waveOne = Math.sin(
        normalizedX * 8 + phase * (0.8 + layer * 0.12) + layer
      );

      const waveTwo = Math.sin(
        normalizedX * 17 - phase * 0.65 + layer * 1.8
      );

      const waveThree = Math.sin(
        normalizedX * 29 + phase * 0.35 + layer
      );

      let y =
        baseY +
        waveOne * height * 0.045 +
        waveTwo * height * 0.018 +
        waveThree * height * 0.008;

      if (mouse.active) {
        const distance = normalizedX - mouse.x;
        const influence = Math.exp(-(distance * distance) / 0.025);

        const displacement = (mouse.y - 0.69) * height * 0.20;

        y += influence * displacement;
      }

      return y;
    };

    const drawWave = (layer, phase) => {
      ctx.beginPath();

      for (let x = 0; x <= width; x += 4) {
        const y = getWaveY(x, layer, phase);

        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      const opacity = 0.42 - layer * 0.09;

      ctx.strokeStyle = `rgba(255, ${35 + layer * 12}, ${
        90 + layer * 15
      }, ${opacity})`;

      ctx.lineWidth = layer === 0 ? 1.8 : 1;
      ctx.shadowColor = '#ff174f';
      ctx.shadowBlur = layer === 0 ? 15 : 8;

      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    const drawParticles = (phase) => {
      for (let x = 0; x < width; x += 22) {
        const layer = 0;
        const y = getWaveY(x, layer, phase);

        const offset = Math.sin(x * 0.08 + phase * 2);
        const radius = 0.8 + Math.abs(offset) * 1.3;

        ctx.beginPath();
        ctx.arc(x, y + offset * 8, radius, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(255, 75, 120, ${
          0.3 + Math.abs(offset) * 0.5
        })`;

        ctx.shadowColor = '#ff174f';
        ctx.shadowBlur = 9;
        ctx.fill();
      }

      ctx.shadowBlur = 0;
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        time += 0.012;
      }

      for (let layer = 0; layer < 4; layer++) {
        drawWave(layer, time);
      }

      drawParticles(time);

      if (!reducedMotion) {
        frameId = requestAnimationFrame(animate);
      }
    };

    resize();
    animate();

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove);

    canvas.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particle-wave-canvas"
      aria-hidden="true"
    />
  );
}

export default ParticleWave;
