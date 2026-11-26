/**
 * Unislate Interactive Grid Pattern
 * 
 * Recreates the Framer Marketplace "Interactive Pattern" (Dots + Lines) component.
 * Features a pure black (#000000), subtle, cursor-responsive technical grid.
 * Strictly constrained between the section's inner left and right vertical grid lines.
 * Supported across both Storytelling and Hero sections.
 */

function createGridInstance({ containerId, canvasId, wrapId }) {
  const container = document.getElementById(containerId);
  const canvas = document.getElementById(canvasId);
  const wrap = document.getElementById(wrapId);
  if (!container || !canvas || !wrap) return null;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Reduced motion preference
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isReducedMotion = motionQuery.matches;

  // Touch device detection
  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

  let width = 0;
  let height = 0;
  let dpr = 1;

  // Grid configuration & subtle opacity controls
  let cellSize = 40;
  const proximityRadius = 150;

  // Separate, calibrated opacity controls for subtle technical texture
  const GRID_CONFIG = {
    // Base default state (barely noticeable, 2-5% opacity)
    lineBaseAlpha: 0.022,
    dotBaseAlpha: 0.048,
    dotBaseRadius: 0.85,

    // Cursor proximity peak values (gentle, soft lift — never competing with text)
    dotProximityAlphaMax: 0.075,   // peaks at 0.048 + 0.075 = ~0.12 max
    dotProximityRadiusMax: 0.35,   // peaks at 0.85 + 0.35 = 1.2px max
    tickAlphaMax: 0.045,           // subtle micro-cross accent (peaks at ~0.045)
    tickLengthMax: 2.8             // delicate micro-tick mark
  };

  // Cursor state
  let mouseX = -9999;
  let mouseY = -9999;
  let currentX = -9999;
  let currentY = -9999;
  let targetPresence = 0;
  let currentPresence = 0;
  let isPointerInside = false;

  let isIntersecting = false;
  let animFrameId = null;
  let isRunning = false;

  function updateDimensions() {
    const rect = canvas.getBoundingClientRect();
    width = Math.floor(rect.width);
    height = Math.floor(rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);

    // Responsive cell size
    if (width < 640) {
      cellSize = 28;
    } else if (width < 1024) {
      cellSize = 34;
    } else {
      cellSize = 40;
    }

    draw(true);
  }

  function draw(force = false) {
    if (!ctx || width === 0 || height === 0) return;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    // 1. Draw subtle base grid lines (pure black with delicate 2.2% opacity)
    ctx.lineWidth = 1;
    ctx.strokeStyle = `rgba(0, 0, 0, ${GRID_CONFIG.lineBaseAlpha})`;

    // Vertical lines
    ctx.beginPath();
    for (let x = 0; x <= width; x += cellSize) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    // Horizontal lines
    for (let y = 0; y <= height; y += cellSize) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    // 2. Draw intersections (delicate dots + subtle micro-ticks on proximity)
    const activePresence = currentPresence;
    const hasInteraction = activePresence > 0.005 && !isReducedMotion && !isTouchDevice;

    for (let x = 0; x <= width; x += cellSize) {
      for (let y = 0; y <= height; y += cellSize) {
        let proximityFactor = 0;

        if (hasInteraction) {
          const dist = Math.hypot(x - currentX, y - currentY);
          if (dist < proximityRadius) {
            const linearFactor = (1 - dist / proximityRadius);
            // Smoothstep curve for natural proximity falloff
            proximityFactor = linearFactor * linearFactor * (3 - 2 * linearFactor) * activePresence;
          }
        }

        // Faint micro-cross accent only on close proximity (delicate, never a dark patch)
        if (proximityFactor > 0.1) {
          const tickLen = 1.2 + proximityFactor * (GRID_CONFIG.tickLengthMax - 1.2);
          const tickAlpha = (proximityFactor * GRID_CONFIG.tickAlphaMax).toFixed(3);
          ctx.strokeStyle = `rgba(0, 0, 0, ${tickAlpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x - tickLen, y);
          ctx.lineTo(x + tickLen, y);
          ctx.moveTo(x, y - tickLen);
          ctx.lineTo(x, y + tickLen);
          ctx.stroke();
        }

        // Intersection Dot: default ~5% opacity, gently lifts to max ~12% under cursor
        const radius = GRID_CONFIG.dotBaseRadius + proximityFactor * GRID_CONFIG.dotProximityRadiusMax;
        const dotAlpha = GRID_CONFIG.dotBaseAlpha + proximityFactor * GRID_CONFIG.dotProximityAlphaMax;

        ctx.fillStyle = `rgba(0, 0, 0, ${dotAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function loop() {
    if (!isRunning) return;

    if (!isReducedMotion && !isTouchDevice) {
      // Smoothly interpolate cursor position & presence
      currentX += (mouseX - currentX) * 0.14;
      currentY += (mouseY - currentY) * 0.14;
      currentPresence += (targetPresence - currentPresence) * 0.1;

      // Draw active frame
      draw();

      // If presence decayed to near zero and cursor is outside, we can rest
      if (!isPointerInside && currentPresence < 0.005) {
        currentPresence = 0;
        draw(true);
        isRunning = false;
        animFrameId = null;
        return;
      }
    } else {
      // Static mode for reduced-motion / touch
      draw(true);
      isRunning = false;
      animFrameId = null;
      return;
    }

    animFrameId = requestAnimationFrame(loop);
  }

  function startLoop() {
    if (!isRunning && isIntersecting) {
      isRunning = true;
      animFrameId = requestAnimationFrame(loop);
    }
  }

  // Pointer event listeners on the container
  function onPointerMove(e) {
    if (isReducedMotion || isTouchDevice) return;
    const rect = canvas.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    // Check if within inner canvas boundary
    if (relX >= 0 && relX <= width && relY >= 0 && relY <= height) {
      mouseX = relX;
      mouseY = relY;
      targetPresence = 1;
      isPointerInside = true;
      if (currentPresence === 0) {
        currentX = mouseX;
        currentY = mouseY;
      }
      startLoop();
    } else {
      onPointerLeave();
    }
  }

  function onPointerLeave() {
    isPointerInside = false;
    targetPresence = 0;
  }

  container.addEventListener('pointermove', onPointerMove, { passive: true });
  container.addEventListener('pointerleave', onPointerLeave, { passive: true });

  // IntersectionObserver to avoid rendering when offscreen
  const observer = new IntersectionObserver((entries) => {
    isIntersecting = entries[0].isIntersecting;
    if (isIntersecting) {
      updateDimensions();
      if (isPointerInside) {
        startLoop();
      }
    } else {
      isRunning = false;
      if (animFrameId) {
        cancelAnimationFrame(animFrameId);
        animFrameId = null;
      }
    }
  }, { rootMargin: '100px 0px 100px 0px' });

  observer.observe(container);

  // Resize handling
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      updateDimensions();
    }, 60);
  }, { passive: true });

  // Initial draw
  updateDimensions();

  return {
    updateDimensions
  };
}

export function initInteractiveGridPattern() {
  // 1. Storytelling Section (Full 100% presence)
  createGridInstance({
    containerId: 'storyStickyContainer',
    canvasId: 'storyGridPatternCanvas',
    wrapId: 'storyGridPatternWrap'
  });
}
