'use client';

import { useEffect, useRef, type ReactElement } from 'react';

const INTERACTIVE = 'a, button, [role="button"], input, select, textarea, summary, label';

/** Matches the CSS grid: a 1px seam every 56px, offset by -1px. */
const CELL = 56;
const TILE = CELL - 1;
const LIFT_RADIUS = 250;
const LIFT_PX = 10;

interface TileInk {
  face: string;
  hi: string;
  side: string;
  shadow: string;
  edge: string;
}

function readInk(): TileInk {
  const style = getComputedStyle(document.documentElement);
  const read = (name: string, fallback: string): string =>
    style.getPropertyValue(name).trim() || fallback;

  return {
    face: read('--transit-tile-face', '#0e1730'),
    hi: read('--transit-tile-hi', 'rgba(255,255,255,0.08)'),
    side: read('--transit-tile-lo', 'rgba(0,0,0,0.5)'),
    shadow: read('--transit-tile-shadow', 'rgba(0,0,0,0.5)'),
    edge: read('--transit-grid-lit', 'rgba(62,230,255,0.5)'),
  };
}

/**
 * Raised floor: tiles near the pointer lift toward the viewer, casting a soft
 * shadow and showing their lower edge. Returns a per-frame step.
 */
function createTileFloor(canvas: HTMLCanvasElement): {
  step: (x: number, y: number, present: boolean) => void;
  refreshInk: () => void;
  dispose: () => void;
} {
  const context = canvas.getContext('2d');
  let ink = readInk();
  let dpr = 1;
  let cols = 0;
  let rows = 0;
  let heights = new Float32Array(0);
  let dirty = true;

  const resize = (): void => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    cols = Math.ceil(window.innerWidth / CELL) + 1;
    rows = Math.ceil(window.innerHeight / CELL) + 1;
    heights = new Float32Array(cols * rows);
    dirty = true;
  };

  resize();
  window.addEventListener('resize', resize);

  const step = (px: number, py: number, present: boolean): void => {
    if (!context) {
      return;
    }

    let moving = false;
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        const index = row * cols + col;
        const distance = Math.hypot(col * CELL + TILE / 2 - px, row * CELL + TILE / 2 - py);
        const t = present ? Math.max(0, 1 - distance / LIFT_RADIUS) : 0;
        const goal = t * t * (3 - 2 * t);
        const height = heights[index] ?? 0;
        const next = Math.abs(goal - height) < 0.002 ? goal : height + (goal - height) * 0.12;
        if (next !== height) {
          moving = true;
          heights[index] = next;
        }
      }
    }

    if (!moving && !dirty) {
      return;
    }
    dirty = false;

    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);

    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        const height = heights[row * cols + col] ?? 0;
        if (height < 0.01) {
          continue;
        }

        const lift = height * LIFT_PX;
        const x = col * CELL;
        const y = row * CELL - lift;

        context.globalAlpha = Math.min(1, height * 1.4);

        // Cast shadow on the floor, falling down-right.
        context.shadowColor = ink.shadow;
        context.shadowBlur = lift * 2.2;
        context.shadowOffsetX = lift * 0.5;
        context.shadowOffsetY = lift * 1.2;
        context.fillStyle = ink.face;
        context.fillRect(x, y, TILE, TILE + lift);
        context.shadowColor = 'transparent';

        // The tile's lower edge, seen because it is lifted.
        context.fillStyle = ink.side;
        context.fillRect(x, y + TILE, TILE, lift);

        // Lit lip on the top and left of the face.
        context.fillStyle = ink.hi;
        context.fillRect(x, y, TILE, 1);
        context.fillRect(x, y, 1, TILE);

        // The closest tiles pick up the signal colour on their rim.
        context.globalAlpha = height * height * 0.7;
        context.strokeStyle = ink.edge;
        context.lineWidth = 1;
        context.strokeRect(x + 0.5, y + 0.5, TILE - 1, TILE - 1);
      }
    }
    context.globalAlpha = 1;
  };

  return {
    step,
    refreshInk: () => {
      ink = readInk();
      dirty = true;
    },
    dispose: () => window.removeEventListener('resize', resize),
  };
}

/**
 * Page-wide pointer effects:
 * - the map grid behind the page lights up around the pointer (CSS vars --mx/--my);
 * - a ring follows the pointer with easing and opens over interactive elements.
 * The native cursor is never hidden. Fine pointers only; off under reduced motion.
 */
export function PointerLayer(): ReactElement {
  const ringRef = useRef<HTMLDivElement>(null);
  const tilesRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ring = ringRef.current;

    if (!fine || reduced || !ring) {
      return;
    }

    root.dataset.pointer = 'live';

    const floor = tilesRef.current ? createTileFloor(tilesRef.current) : null;
    const themeObserver = new MutationObserver(() => floor?.refreshInk());
    themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    const target = { x: window.innerWidth * 0.7, y: window.innerHeight * 0.35 };
    const current = { ...target };
    const shape = ring.firstElementChild instanceof HTMLElement ? ring.firstElementChild : null;
    let snapTarget: Element | null = null;
    let frame = 0;
    let shown = false;

    const snapTo = (element: Element | null): void => {
      if (element === snapTarget || !shape) {
        return;
      }
      snapTarget = element;

      if (!element) {
        shape.style.width = '';
        shape.style.height = '';
        shape.style.borderRadius = '';
        return;
      }

      const rect = element.getBoundingClientRect();
      const radius = Number.parseFloat(getComputedStyle(element).borderTopLeftRadius) || 4;
      shape.style.width = `${rect.width + 10}px`;
      shape.style.height = `${rect.height + 10}px`;
      shape.style.borderRadius = `${Math.min(radius + 5, (rect.height + 10) / 2)}px`;
    };

    const onMove = (event: PointerEvent): void => {
      target.x = event.clientX;
      target.y = event.clientY;
      root.style.setProperty('--mx', `${event.clientX}px`);
      root.style.setProperty('--my', `${event.clientY}px`);

      if (!shown) {
        current.x = target.x;
        current.y = target.y;
        ring.dataset.visible = 'true';
        shown = true;
      }

      const element = event.target instanceof Element ? event.target : null;
      const interactive = element?.closest(INTERACTIVE) ?? null;
      ring.dataset.active = interactive ? 'true' : 'false';
      snapTo(interactive);
    };

    const onLeave = (): void => {
      ring.dataset.visible = 'false';
      shown = false;
      snapTo(null);
    };

    const onDown = (): void => {
      ring.dataset.pressed = 'true';
    };

    const onUp = (): void => {
      ring.dataset.pressed = 'false';
    };

    const tick = (): void => {
      // Snapped: glide to the element's centre (re-read each frame, so it tracks scroll).
      let goalX = target.x;
      let goalY = target.y;
      if (snapTarget?.isConnected) {
        const rect = snapTarget.getBoundingClientRect();
        goalX = rect.left + rect.width / 2;
        goalY = rect.top + rect.height / 2;
      }
      current.x += (goalX - current.x) * 0.22;
      current.y += (goalY - current.y) * 0.22;
      ring.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      floor?.step(target.x, target.y, shown && !document.hidden);
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      floor?.dispose();
      themeObserver.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      delete root.dataset.pointer;
    };
  }, []);

  return (
    <>
      <div aria-hidden="true" className="transit-field">
        <div className="transit-field-base" />
        <canvas className="transit-field-tiles" ref={tilesRef} />
        <div className="transit-field-lit" />
      </div>
      <div aria-hidden="true" className="transit-cursor" data-visible="false" ref={ringRef}>
        <span className="transit-cursor-ring" />
      </div>
    </>
  );
}
