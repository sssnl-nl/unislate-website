// ==========================================================================
// UNISLATE — CURVED 3D PERSPECTIVE CAROUSEL (WebGL Cylindrical Ribbon)
// Inspired by Aren Vale's concave 3D panoramic ribbon carousel.
// Zero-dependency WebGL renderer with smooth curved mesh subdivision,
// inertia drag/touch/wheel physics, hover focus, and responsive geometry.
// ==========================================================================

const VERTEX_SHADER = `
  attribute vec2 aPosition;
  attribute vec2 aUv;

  uniform mat4 uProjection;
  uniform float uCardOffset;
  uniform float uCardWidth;
  uniform float uCardHeight;
  uniform float uVisWidth;
  uniform float uCameraZ;
  uniform float uArcPivotX;
  uniform float uDepthAmp;
  uniform float uHoverLift;

  varying vec2 vUv;
  varying float vWorldX;
  varying float vDepthNorm;

  void main() {
    vUv = aUv;

    float scale = 1.0 + uHoverLift * 0.025;
    float lx = aPosition.x * uCardWidth * scale;
    float ly = aPosition.y * uCardHeight * scale;

    float u = uCardOffset + lx;
    float span = max(uVisWidth * 0.72, 0.001);
    float angle = clamp((u - uArcPivotX) / span * 1.04, -1.38, 1.38);

    float wx = uArcPivotX + span * (sin(angle) / 1.04);
    float wz = uDepthAmp * (1.0 - cos(angle)) + uHoverLift * 0.05;
    wz = min(wz, uCameraZ * 0.68);

    vWorldX = wx;
    vDepthNorm = clamp(wz / (uCameraZ * 0.45), 0.0, 1.0);

    vec4 viewPos = vec4(wx, ly, wz - uCameraZ, 1.0);
    gl_Position = uProjection * viewPos;
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;

  uniform sampler2D uTexture;
  uniform float uHasTexture;
  uniform float uDesaturate;
  uniform float uDim;
  uniform float uCornerRadius;
  uniform float uAspect;
  uniform float uTexAspect;

  varying vec2 vUv;
  varying float vWorldX;
  varying float vDepthNorm;

  float sdRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + vec2(r);
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }

  void main() {
    // Aspect-corrected SDF for crisp rounded corners
    vec2 centered = vUv - 0.5;
    vec2 boxPos = vec2(centered.x * uAspect, centered.y);
    vec2 halfSize = vec2(0.5 * uAspect, 0.5);
    float dist = sdRoundedBox(boxPos, halfSize, uCornerRadius);

    // Smooth anti-aliased edge
    float edgeAlpha = 1.0 - smoothstep(-0.004, 0.004, dist);
    if (edgeAlpha <= 0.001) discard;

    // Warm Unislate card background (#f4eeec)
    vec3 cardBg = vec3(0.9569, 0.9333, 0.9255);
    vec3 col = cardBg;

    // Full-bleed cover UV mapping preserving source image aspect ratio
    vec2 coverUv = vUv;
    float cardAspect = max(uAspect, 0.001);
    float texAspect = max(uTexAspect, 0.001);
    if (texAspect > cardAspect) {
      float scale = cardAspect / texAspect;
      coverUv.x = (vUv.x - 0.5) * scale + 0.5;
    } else {
      float scale = texAspect / cardAspect;
      coverUv.y = (vUv.y - 0.5) * scale + 0.5;
    }

    if (uHasTexture > 0.5) {
      vec3 texCol = texture2D(uTexture, vec2(coverUv.x, 1.0 - coverUv.y)).rgb;
      col = texCol;
    }

    // Aren Vale active vs inactive card treatment:
    // Hovered card stays in 100% original color; other cards smoothly desaturate & mute
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 grayCol = vec3(luma);
    col = mix(col, mix(grayCol, vec3(0.95), 0.25), uDesaturate);
    float cardAlpha = edgeAlpha * mix(1.0, 0.72, uDim);

    // Subtle depth shading toward far concave curve
    col *= (1.0 - (1.0 - vDepthNorm) * 0.015);

    gl_FragColor = vec4(col, cardAlpha);
  }
`;

function createPerspectiveMatrix(fovY, aspect, near, far) {
  const f = 1.0 / Math.tan(fovY * 0.5);
  const nf = 1.0 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, 2 * far * near * nf, 0
  ]);
}

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn('Hero carousel shader error:', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl, vsSource, fsSource) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSource);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn('Hero carousel program link error:', gl.getProgramInfoLog(prog));
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

function buildSubdividedQuad(cols, rows) {
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let r = 0; r <= rows; r++) {
    const v = r / rows;
    const y = v - 0.5;
    for (let c = 0; c <= cols; c++) {
      const u = c / cols;
      const x = u - 0.5;
      positions.push(x, y);
      uvs.push(u, v);
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i0 = r * (cols + 1) + c;
      const i1 = i0 + 1;
      const i2 = i0 + (cols + 1);
      const i3 = i2 + 1;
      indices.push(i0, i1, i2, i1, i3, i2);
    }
  }

  return {
    positions: new Float32Array(positions),
    uvs: new Float32Array(uvs),
    indices: new Uint16Array(indices)
  };
}

export function initHeroCurvedCarousel() {
  const container = document.getElementById('heroCurvedCarousel');
  const canvas = document.getElementById('heroCurvedCanvas');
  if (!container || !canvas) return;

  // Extract slide data from the accessible DOM fallback list
  const slideNodes = Array.from(container.querySelectorAll('.hero-curved-slide-item img'));
  const slides = slideNodes.map((img, index) => ({
    index,
    src: img.getAttribute('src') || '',
    alt: img.getAttribute('alt') || `Unislate slide ${index + 1}`
  }));

  if (slides.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = prefersReducedMotion.matches;

  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
    premultipliedAlpha: false
  });

  if (!gl) {
    container.classList.add('is-fallback');
    return;
  }

  const program = createProgram(gl, VERTEX_SHADER, FRAGMENT_SHADER);
  if (!program) {
    container.classList.add('is-fallback');
    return;
  }

  const quad = buildSubdividedQuad(28, 4);
  const posBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
  gl.bufferData(gl.ARRAY_BUFFER, quad.positions, gl.STATIC_DRAW);

  const uvBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
  gl.bufferData(gl.ARRAY_BUFFER, quad.uvs, gl.STATIC_DRAW);

  const idxBuf = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, quad.indices, gl.STATIC_DRAW);

  const locs = {
    aPosition: gl.getAttribLocation(program, 'aPosition'),
    aUv: gl.getAttribLocation(program, 'aUv'),
    uProjection: gl.getUniformLocation(program, 'uProjection'),
    uCardOffset: gl.getUniformLocation(program, 'uCardOffset'),
    uCardWidth: gl.getUniformLocation(program, 'uCardWidth'),
    uCardHeight: gl.getUniformLocation(program, 'uCardHeight'),
    uVisWidth: gl.getUniformLocation(program, 'uVisWidth'),
    uCameraZ: gl.getUniformLocation(program, 'uCameraZ'),
    uArcPivotX: gl.getUniformLocation(program, 'uArcPivotX'),
    uDepthAmp: gl.getUniformLocation(program, 'uDepthAmp'),
    uHoverLift: gl.getUniformLocation(program, 'uHoverLift'),
    uTexture: gl.getUniformLocation(program, 'uTexture'),
    uHasTexture: gl.getUniformLocation(program, 'uHasTexture'),
    uDesaturate: gl.getUniformLocation(program, 'uDesaturate'),
    uDim: gl.getUniformLocation(program, 'uDim'),
    uCornerRadius: gl.getUniformLocation(program, 'uCornerRadius'),
    uAspect: gl.getUniformLocation(program, 'uAspect'),
    uTexAspect: gl.getUniformLocation(program, 'uTexAspect')
  };

  // Load textures
  const maxAnisoExt = gl.getExtension('EXT_texture_filter_anisotropic');
  const maxAniso = maxAnisoExt ? gl.getParameter(maxAnisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT) : 0;

  const isPowerOfTwo = (v) => (v & (v - 1)) === 0;

  const textures = slides.map((slide) => {
    const tex = gl.createTexture();
    const state = { tex, loaded: false, aspect: 1.0 };

    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(
      gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE,
      new Uint8Array([244, 238, 236, 255])
    );

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      const w = img.naturalWidth || 1;
      const h = img.naturalHeight || 1;
      state.aspect = w / h;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      if (isPowerOfTwo(w) && isPowerOfTwo(h)) {
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        if (maxAnisoExt && maxAniso > 0) {
          gl.texParameterf(gl.TEXTURE_2D, maxAnisoExt.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(4, maxAniso));
        }
        gl.generateMipmap(gl.TEXTURE_2D);
      } else {
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      }
      state.loaded = true;
      requestDraw();
    };
    img.src = slide.src;
    return state;
  });

  // Layout metrics
  const CAMERA_Z = 4.6;
  const FOV_Y = (40 * Math.PI) / 180;
  let viewW = 1440;
  let viewH = 480;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let visH = 2 * CAMERA_Z * Math.tan(FOV_Y * 0.5);
  let visW = visH * (viewW / viewH);
  let cardW = 1.0;
  let cardH = 1.04;
  let cardGap = 0.08;
  let cardStep = 1.08;
  let totalLen = cardStep * slides.length;
  let arcPivotX = -visW * 0.24;
  let depthAmp = CAMERA_Z * 1.12;
  let projection = createPerspectiveMatrix(FOV_Y, viewW / viewH, 0.1, 30.0);

  function updateMetrics() {
    const rect = container.getBoundingClientRect();
    viewW = Math.max(rect.width, 320);
    viewH = Math.max(rect.height, 240);
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(viewW * dpr);
    canvas.height = Math.round(viewH * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);

    const aspect = viewW / viewH;
    visH = 2 * CAMERA_Z * Math.tan(FOV_Y * 0.5);
    visW = visH * aspect;
    projection = createPerspectiveMatrix(FOV_Y, aspect, 0.1, 30.0);

    // Responsive sizing tuned to match Aren Vale's prominent card proportions & steep concave flare
    // while keeping the tallest right-edge flared card (~1.69x) inside the vertical viewport.
    if (viewW >= 1024) {
      cardW = Math.min(visH * 0.52, visW / 4.55);
      cardH = cardW * 1.02;
      cardGap = cardW * 0.052;
      arcPivotX = -visW * 0.26;
      depthAmp = CAMERA_Z * 0.82;
    } else if (viewW >= 640) {
      cardW = Math.min(visH * 0.52, visW / 2.85);
      cardH = cardW * 1.03;
      cardGap = cardW * 0.058;
      arcPivotX = -visW * 0.23;
      depthAmp = CAMERA_Z * 0.78;
    } else {
      cardW = Math.min(visH * 0.50, visW / 2.05);
      cardH = cardW * 1.04;
      cardGap = cardW * 0.062;
      arcPivotX = -visW * 0.20;
      depthAmp = CAMERA_Z * 0.72;
    }

    cardStep = cardW + cardGap;
    totalLen = cardStep * slides.length;
  }

  // Interaction & Animation State
  let scrollPos = 0;
  let velocity = 0;
  let isDragging = false;
  let activePointerId = null;
  let dragStartX = 0;
  let dragStartY = 0;
  let lastPointerX = 0;
  let touchDirectionLocked = null; // 'h' | 'v' | null
  let hoveredIndex = -1;
  let pointerClientX = -9999;
  let pointerClientY = -9999;
  let isPointerInside = false;
  let isVisible = true;
  let lastFrameTime = performance.now();
  let lastPageScrollY = window.scrollY || 0;
  let rafId = null;

  const hoverValues = new Float32Array(slides.length);
  const desatValues = new Float32Array(slides.length);

  function wrapOffset(raw) {
    let v = ((raw % totalLen) + totalLen) % totalLen;
    if (v > totalLen * 0.5) v -= totalLen;
    return v;
  }

  // Project a 3D world point to normalized viewport coords [0..1] for accurate hover hit-testing
  function projectToScreenX(u) {
    const span = Math.max(visW * 0.72, 0.001);
    const angle = Math.max(-1.38, Math.min(1.38, ((u - arcPivotX) / span) * 1.04));
    const wx = arcPivotX + span * (Math.sin(angle) / 1.04);
    const wz = Math.min(depthAmp * (1.0 - Math.cos(angle)), CAMERA_Z * 0.68);
    const zDist = CAMERA_Z - wz;
    const ndcX = wx / (zDist * Math.tan(FOV_Y * 0.5) * (viewW / viewH));
    return (ndcX * 0.5 + 0.5) * viewW;
  }

  function updateHoverHitTest() {
    if (!isPointerInside || isDragging) {
      hoveredIndex = -1;
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const px = pointerClientX - rect.left;
    const py = pointerClientY - rect.top;

    if (px < 0 || px > rect.width || py < 0 || py > rect.height) {
      hoveredIndex = -1;
      return;
    }

    let bestIdx = -1;
    let bestDist = Infinity;

    for (let i = 0; i < slides.length; i++) {
      const centerU = wrapOffset(i * cardStep - scrollPos);
      if (Math.abs(centerU) > visW * 0.85) continue;

      const x0 = projectToScreenX(centerU - cardW * 0.5);
      const x1 = projectToScreenX(centerU + cardW * 0.5);
      const minX = Math.min(x0, x1);
      const maxX = Math.max(x0, x1);

      if (px >= minX && px <= maxX) {
        const span = Math.max(visW * 0.72, 0.001);
        const angle = Math.max(-1.38, Math.min(1.38, ((centerU - arcPivotX) / span) * 1.04));
        const wz = Math.min(depthAmp * (1.0 - Math.cos(angle)), CAMERA_Z * 0.68);
        const halfScreenH = ((cardH * 0.5) / ((CAMERA_Z - wz) * Math.tan(FOV_Y * 0.5))) * (viewH * 0.5);
        const centerY = viewH * 0.5;
        if (py >= centerY - halfScreenH && py <= centerY + halfScreenH) {
          const dist = Math.abs(px - (minX + maxX) * 0.5);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        }
      }
    }

    hoveredIndex = bestIdx;
  }

  function drawFrame(now) {
    rafId = null;
    const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
    lastFrameTime = now;

    // Continuous smooth movement that never stops on hover (only pauses while actively dragging or reduced-motion)
    const autoSpeed = reducedMotion || isDragging ? 0 : 0.22;

    if (!isDragging) {
      scrollPos += (autoSpeed + velocity) * dt;
      const damping = Math.pow(0.92, dt * 60);
      velocity *= damping;
      if (Math.abs(velocity) < 0.0005) velocity = 0;
    }

    updateHoverHitTest();

    let needsMoreFrames = !reducedMotion && isVisible;
    const lerpRate = 1 - Math.pow(0.84, dt * 60);

    for (let i = 0; i < slides.length; i++) {
      const targetHover = i === hoveredIndex ? 1.0 : 0.0;
      const targetDesat = hoveredIndex !== -1 && i !== hoveredIndex ? 1.0 : 0.0;

      hoverValues[i] += (targetHover - hoverValues[i]) * lerpRate;
      desatValues[i] += (targetDesat - desatValues[i]) * lerpRate;

      if (Math.abs(targetHover - hoverValues[i]) > 0.004 || Math.abs(targetDesat - desatValues[i]) > 0.004) {
        needsMoreFrames = true;
      }
    }

    if (isDragging || Math.abs(velocity) > 0.001) {
      needsMoreFrames = true;
    }

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.enableVertexAttribArray(locs.aPosition);
    gl.vertexAttribPointer(locs.aPosition, 2, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, uvBuf);
    gl.enableVertexAttribArray(locs.aUv);
    gl.vertexAttribPointer(locs.aUv, 2, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuf);

    gl.uniformMatrix4fv(locs.uProjection, false, projection);
    gl.uniform1f(locs.uCardWidth, cardW);
    gl.uniform1f(locs.uCardHeight, cardH);
    gl.uniform1f(locs.uVisWidth, visW);
    gl.uniform1f(locs.uCameraZ, CAMERA_Z);
    gl.uniform1f(locs.uArcPivotX, arcPivotX);
    gl.uniform1f(locs.uDepthAmp, depthAmp);
    gl.uniform1f(locs.uCornerRadius, 0.025);
    gl.uniform1f(locs.uAspect, cardW / cardH);

    // Draw back-to-front so closer right-flared cards always composite cleanly
    const visibleCards = [];
    for (let i = 0; i < slides.length; i++) {
      const centerU = wrapOffset(i * cardStep - scrollPos);
      if (Math.abs(centerU) > visW * 0.95) continue;
      const span = Math.max(visW * 0.72, 0.001);
      const angle = Math.max(-1.38, Math.min(1.38, ((centerU - arcPivotX) / span) * 1.04));
      const wz = depthAmp * (1.0 - Math.cos(angle)) + hoverValues[i] * 0.05;
      visibleCards.push({ i, centerU, wz });
    }
    visibleCards.sort((a, b) => a.wz - b.wz);

    for (let k = 0; k < visibleCards.length; k++) {
      const { i, centerU } = visibleCards[k];
      const texState = textures[i];

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texState.tex);
      gl.uniform1i(locs.uTexture, 0);
      gl.uniform1f(locs.uHasTexture, texState.loaded ? 1.0 : 0.0);
      gl.uniform1f(locs.uCardOffset, centerU);
      gl.uniform1f(locs.uHoverLift, hoverValues[i]);
      gl.uniform1f(locs.uDesaturate, desatValues[i]);
      gl.uniform1f(locs.uDim, desatValues[i]);
      gl.uniform1f(locs.uTexAspect, texState.aspect);

      gl.drawElements(gl.TRIANGLES, quad.indices.length, gl.UNSIGNED_SHORT, 0);
    }

    if (needsMoreFrames) {
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  function requestDraw() {
    if (rafId === null && isVisible) {
      lastFrameTime = performance.now();
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  // Pointer / Drag Events (Mouse + Touch)
  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    isDragging = true;
    activePointerId = e.pointerId;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    lastPointerX = e.clientX;
    touchDirectionLocked = e.pointerType === 'mouse' ? 'h' : null;
    velocity = 0;
    container.classList.add('is-dragging');
    if (canvas.setPointerCapture) {
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    }
    requestDraw();
  }

  function onPointerMove(e) {
    pointerClientX = e.clientX;
    pointerClientY = e.clientY;
    isPointerInside = true;

    if (!isDragging || e.pointerId !== activePointerId) {
      requestDraw();
      return;
    }

    const dxTotal = e.clientX - dragStartX;
    const dyTotal = e.clientY - dragStartY;

    if (touchDirectionLocked === null && (Math.abs(dxTotal) > 6 || Math.abs(dyTotal) > 6)) {
      touchDirectionLocked = Math.abs(dxTotal) >= Math.abs(dyTotal) ? 'h' : 'v';
    }

    if (touchDirectionLocked === 'v') {
      isDragging = false;
      container.classList.remove('is-dragging');
      return;
    }

    const dx = e.clientX - lastPointerX;
    lastPointerX = e.clientX;

    const worldDx = (dx / viewW) * visW * 1.15;
    scrollPos -= worldDx;
    velocity = -worldDx * 38;
    requestDraw();
  }

  function onPointerUp(e) {
    if (e.pointerId !== activePointerId) return;
    isDragging = false;
    activePointerId = null;
    touchDirectionLocked = null;
    container.classList.remove('is-dragging');
    if (canvas.releasePointerCapture) {
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    }
    requestDraw();
  }

  function onPointerLeave() {
    isPointerInside = false;
    hoveredIndex = -1;
    requestDraw();
  }

  // Horizontal trackpad/wheel interaction without hijacking vertical page scroll
  function onWheel(e) {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 1) {
      e.preventDefault();
      const worldDelta = (e.deltaX / viewW) * visW * 1.1;
      scrollPos += worldDelta;
      velocity = worldDelta * 14;
      requestDraw();
    }
  }

  // Subtle vertical page-scroll parallax linkage (passive, never blocks scroll)
  function onWindowScroll() {
    if (reducedMotion) return;
    const y = window.scrollY || 0;
    const dy = y - lastPageScrollY;
    lastPageScrollY = y;
    if (Math.abs(dy) > 0 && Math.abs(dy) < 250) {
      scrollPos += (dy / viewW) * visW * 0.22;
      requestDraw();
    }
  }

  // Keyboard navigation
  function onKeyDown(e) {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      velocity += cardStep * 3.2;
      requestDraw();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      velocity -= cardStep * 3.2;
      requestDraw();
    }
  }

  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  window.addEventListener('pointercancel', onPointerUp, { passive: true });
  canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('scroll', onWindowScroll, { passive: true });
  container.addEventListener('keydown', onKeyDown);

  const resizeObserver = new ResizeObserver(() => {
    updateMetrics();
    requestDraw();
  });
  resizeObserver.observe(container);

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      isVisible = entries.some((entry) => entry.isIntersecting);
      if (isVisible) {
        requestDraw();
      } else if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
    { threshold: 0.01 }
  );
  intersectionObserver.observe(container);

  const onReducedMotionChange = (e) => {
    reducedMotion = e.matches;
    requestDraw();
  };
  prefersReducedMotion.addEventListener('change', onReducedMotionChange);

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  });

  canvas.addEventListener('webglcontextrestored', () => {
    updateMetrics();
    requestDraw();
  });

  updateMetrics();
  requestDraw();
}
