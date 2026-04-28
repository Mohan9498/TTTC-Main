import { useEffect, useRef, useCallback } from 'react';

interface Bubble {
  x: number;
  y: number;
  size: number;
  opacity: number;
  vx: number;
  vy: number;
  hue: number;
  life: number;
  maxLife: number;
  scale: number;
}

const CursorBubbles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bubblesRef = useRef<Bubble[]>([]);
  const mouseRef = useRef({ x: 0, y: 0, isMoving: false });
  const animationRef = useRef<number>(0);
  const lastSpawnRef = useRef(0);

  const createBubble = useCallback((x: number, y: number) => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.3 + Math.random() * 1.2;
    const size = 4 + Math.random() * 14;
    const maxLife = 40 + Math.random() * 50;

    // Use the coral/orange/warm palette from the site's theme
    const hueOptions = [12, 16, 20, 25, 30, 340, 350];
    const hue = hueOptions[Math.floor(Math.random() * hueOptions.length)];

    return {
      x,
      y,
      size,
      opacity: 0.6 + Math.random() * 0.3,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.5 - Math.random() * 0.8, // float upward
      hue,
      life: 0,
      maxLife,
      scale: 0,
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.isMoving = true;

      // Spawn bubbles on movement (throttled)
      const now = Date.now();
      if (now - lastSpawnRef.current > 30) {
        const count = 1 + Math.floor(Math.random() * 2);
        for (let i = 0; i < count; i++) {
          const offsetX = (Math.random() - 0.5) * 16;
          const offsetY = (Math.random() - 0.5) * 16;
          bubblesRef.current.push(createBubble(e.clientX + offsetX, e.clientY + offsetY));
        }
        lastSpawnRef.current = now;
      }

      // Keep bubble count manageable
      if (bubblesRef.current.length > 60) {
        bubblesRef.current = bubblesRef.current.slice(-60);
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current.isMoving = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      bubblesRef.current = bubblesRef.current.filter((b) => b.life < b.maxLife);

      for (const bubble of bubblesRef.current) {
        bubble.life++;
        const progress = bubble.life / bubble.maxLife;

        // Smooth scale-in and fade-out
        if (progress < 0.15) {
          bubble.scale = progress / 0.15;
        } else {
          bubble.scale = 1;
        }

        const fadeOut = progress > 0.5 ? 1 - (progress - 0.5) / 0.5 : 1;
        const currentOpacity = bubble.opacity * fadeOut * bubble.scale;
        const currentSize = bubble.size * bubble.scale * (1 + progress * 0.3);

        // Physics: float up and drift sideways
        bubble.vy -= 0.01; // gentle upward acceleration
        bubble.vx *= 0.99; // air resistance
        bubble.vy *= 0.99;
        bubble.x += bubble.vx;
        bubble.y += bubble.vy;

        // Draw the bubble
        ctx.save();

        // Outer glow
        const glowGradient = ctx.createRadialGradient(
          bubble.x, bubble.y, 0,
          bubble.x, bubble.y, currentSize * 2
        );
        glowGradient.addColorStop(0, `hsla(${bubble.hue}, 95%, 65%, ${currentOpacity * 0.15})`);
        glowGradient.addColorStop(1, `hsla(${bubble.hue}, 95%, 65%, 0)`);
        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, currentSize * 2, 0, Math.PI * 2);
        ctx.fill();

        // Main bubble body
        const bodyGradient = ctx.createRadialGradient(
          bubble.x - currentSize * 0.25,
          bubble.y - currentSize * 0.25,
          currentSize * 0.1,
          bubble.x,
          bubble.y,
          currentSize
        );
        bodyGradient.addColorStop(0, `hsla(${bubble.hue}, 90%, 75%, ${currentOpacity * 0.7})`);
        bodyGradient.addColorStop(0.5, `hsla(${bubble.hue}, 95%, 62%, ${currentOpacity * 0.45})`);
        bodyGradient.addColorStop(1, `hsla(${bubble.hue}, 90%, 55%, ${currentOpacity * 0.15})`);
        ctx.fillStyle = bodyGradient;
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, currentSize, 0, Math.PI * 2);
        ctx.fill();

        // Bubble rim / border
        ctx.strokeStyle = `hsla(${bubble.hue}, 80%, 70%, ${currentOpacity * 0.35})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(bubble.x, bubble.y, currentSize, 0, Math.PI * 2);
        ctx.stroke();

        // Specular highlight
        const highlightSize = currentSize * 0.35;
        const hlX = bubble.x - currentSize * 0.3;
        const hlY = bubble.y - currentSize * 0.3;
        const hlGradient = ctx.createRadialGradient(
          hlX, hlY, 0,
          hlX, hlY, highlightSize
        );
        hlGradient.addColorStop(0, `hsla(0, 0%, 100%, ${currentOpacity * 0.7})`);
        hlGradient.addColorStop(1, `hsla(0, 0%, 100%, 0)`);
        ctx.fillStyle = hlGradient;
        ctx.beginPath();
        ctx.arc(hlX, hlY, highlightSize, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationRef.current);
    };
  }, [createBubble]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  );
};

export default CursorBubbles;
