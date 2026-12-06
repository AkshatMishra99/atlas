'use client';

import { useEffect, useRef, useState, type ReactElement, type ReactNode } from 'react';

import { splitLabel } from './network-map-svg';
import type { LineId, TransitNetwork } from './network-model';

interface NetworkSceneProps {
  readonly network: TransitNetwork;
  /** Static map shown until (or instead of) the live scene. */
  readonly children: ReactNode;
  /** A line the visitor is pointing at in the key: always wins. */
  readonly previewLine?: LineId | null;
  /** A line the visitor picked in the key: holds until the pointer explores the map. */
  readonly selectedLine?: LineId | null;
  /** Told whenever the lit line changes, so the key and readout can follow. */
  readonly onActiveLine?: (id: LineId | null) => void;
}

const VIEW_WIDTH = 10.4;
const VIEW_HEIGHT = 5.4;
const STATION_Z = 0.42;

function canRunScene(element: HTMLElement): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!finePointer || reducedMotion || element.clientWidth < 480) {
    return false;
  }

  try {
    const probe = document.createElement('canvas');
    return Boolean(probe.getContext('webgl2') ?? probe.getContext('webgl'));
  } catch {
    return false;
  }
}

function readVar(name: string): string {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value.length > 0 ? value : '#ffffff';
}

/**
 * Live WebGL rendition of the career network. Progressive enhancement only:
 * it mounts after the page is interactive, on fine pointers without reduced
 * motion, and fades in over the static SVG map it replaces.
 */
export function NetworkScene({
  network,
  children,
  previewLine = null,
  selectedLine = null,
  onActiveLine,
}: NetworkSceneProps): ReactElement {
  const hostRef = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  // Read every frame without restarting the scene.
  const choice = useRef({ preview: previewLine, selected: selectedLine, onActiveLine });
  choice.current = { preview: previewLine, selected: selectedLine, onActiveLine };

  useEffect(() => {
    const host = hostRef.current;

    if (!host || !canRunScene(host)) {
      return;
    }

    let disposed = false;
    let cleanup: (() => void) | undefined;

    void (async () => {
      const THREE = await import('three');
      const { Line2 } = await import('three/examples/jsm/lines/Line2.js');
      const { LineGeometry } = await import('three/examples/jsm/lines/LineGeometry.js');
      const { LineMaterial } = await import('three/examples/jsm/lines/LineMaterial.js');
      const { CSS2DRenderer, CSS2DObject } = await import(
        'three/examples/jsm/renderers/CSS2DRenderer.js'
      );

      if (disposed) {
        return;
      }

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.position = 'absolute';
      renderer.domElement.style.inset = '0';
      host.appendChild(renderer.domElement);

      const labelRenderer = new CSS2DRenderer();
      labelRenderer.domElement.style.position = 'absolute';
      labelRenderer.domElement.style.inset = '0';
      labelRenderer.domElement.style.pointerEvents = 'none';
      host.appendChild(labelRenderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      const group = new THREE.Group();
      scene.add(group);

      const disposables: { dispose: () => void }[] = [];
      const track = <T extends { dispose: () => void }>(item: T): T => {
        disposables.push(item);
        return item;
      };

      interface LiveLine {
        readonly cssVar: string;
        readonly core: InstanceType<typeof LineMaterial>;
        readonly glow: InstanceType<typeof LineMaterial>;
        readonly train: InstanceType<typeof THREE.MeshBasicMaterial>;
        readonly halo: InstanceType<typeof THREE.MeshBasicMaterial>;
        readonly trainMesh: InstanceType<typeof THREE.Group>;
        readonly path: InstanceType<typeof THREE.Vector3>[];
        readonly lengths: number[];
        readonly total: number;
        readonly speed: number;
        readonly id: string;
        ink: InstanceType<typeof THREE.Color>;
        mix: number;
      }

      const liveLines: LiveLine[] = network.lines.map((line, index) => {
        const z = (index - (network.lines.length - 1) / 2) * 0.16;
        const path = line.points.map(([x, y]) => new THREE.Vector3(x, y, z));
        const positions = path.flatMap((point) => [point.x, point.y, point.z]);

        const geometry = track(new LineGeometry());
        geometry.setPositions(positions);

        const glow = track(
          new LineMaterial({ linewidth: 16, transparent: true, opacity: 0.16, depthWrite: false }),
        );
        const core = track(new LineMaterial({ linewidth: 5 }));

        group.add(new Line2(geometry, glow));
        group.add(new Line2(geometry, core));

        const lengths: number[] = [];
        let total = 0;
        for (let segment = 1; segment < path.length; segment += 1) {
          const a = path[segment - 1];
          const b = path[segment];
          const length = a && b ? a.distanceTo(b) : 0;
          lengths.push(length);
          total += length;
        }

        const train = track(new THREE.MeshBasicMaterial());
        const halo = track(new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.22 }));
        const trainMesh = new THREE.Group();
        trainMesh.add(new THREE.Mesh(track(new THREE.SphereGeometry(0.075, 16, 16)), train));
        trainMesh.add(new THREE.Mesh(track(new THREE.SphereGeometry(0.19, 16, 16)), halo));
        group.add(trainMesh);

        return {
          cssVar: line.cssVar,
          core,
          glow,
          train,
          halo,
          trainMesh,
          path,
          lengths,
          total,
          speed: 0.55 + index * 0.12,
          id: line.id,
          ink: new THREE.Color(),
          mix: 0,
        };
      });

      interface LiveStation {
        readonly fill: InstanceType<typeof THREE.MeshBasicMaterial>;
        readonly ring: InstanceType<typeof THREE.MeshBasicMaterial>;
        readonly lineIds: readonly string[];
        readonly isRole: boolean;
        mix: number;
      }

      const labels: InstanceType<typeof CSS2DObject>[] = [];
      const liveStations: LiveStation[] = network.stations.map((station) => {
        const isRole = station.kind === 'role';
        const radius = isRole ? 0.17 : 0.11;
        const fill = track(new THREE.MeshBasicMaterial());
        const ring = track(new THREE.MeshBasicMaterial());

        const disc = new THREE.Mesh(track(new THREE.CircleGeometry(radius, 40)), fill);
        const outline = new THREE.Mesh(
          track(new THREE.RingGeometry(radius, radius + 0.05, 40)),
          ring,
        );
        disc.position.set(station.x, station.y, STATION_Z);
        outline.position.set(station.x, station.y, STATION_Z + 0.001);
        group.add(disc, outline);
        if (isRole) {
          // Roles are the big stops: a filled core inside the ring.
          const core = new THREE.Mesh(track(new THREE.CircleGeometry(0.065, 32)), ring);
          core.position.set(station.x, station.y, STATION_Z + 0.002);
          group.add(core);
        }

        const label = document.createElement('a');
        label.className = 'transit-label';
        label.href = `#station-${station.id}`;
        label.setAttribute('aria-label', `Go to ${station.label}`);
        label.textContent = splitLabel(station.label).join('\n');
        const labelObject = new CSS2DObject(label);
        // Stations near the right edge carry their name on the left, so it never clips.
        const flip = station.x > 3.6;
        labelObject.position.set(station.x + (flip ? -0.24 : 0.24), station.y, STATION_Z);
        labelObject.center.set(flip ? 1 : 0, station.y >= 0 ? 1.15 : -0.15);
        group.add(labelObject);
        labels.push(labelObject);

        return {
          fill,
          ring,
          lineIds: station.lines,
          isRole,
          mix: 0,
        };
      });

      const palette = {
        rest: new THREE.Color(),
        text: new THREE.Color(),
        glow: 0.16,
      };
      const scratch = new THREE.Color();

      function applyColors(): void {
        palette.rest.set(readVar('--line-rest'));
        palette.text.set(readVar('--color-text-primary'));
        palette.glow = Number.parseFloat(readVar('--transit-line-glow')) || 0.16;

        for (const line of liveLines) {
          line.ink.set(readVar(line.cssVar));
        }

        for (const station of liveStations) {
          station.fill.color.set(readVar('--transit-station'));
        }
      }

      function resize(): void {
        const width = host?.clientWidth ?? 1;
        const height = host?.clientHeight ?? 1;
        renderer.setSize(width, height, false);
        renderer.domElement.style.width = `${width}px`;
        renderer.domElement.style.height = `${height}px`;
        labelRenderer.setSize(width, height);
        camera.aspect = width / height;

        const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
        const fitWidth = VIEW_WIDTH / (2 * Math.tan(halfFov) * camera.aspect);
        const fitHeight = VIEW_HEIGHT / (2 * Math.tan(halfFov));
        camera.position.set(0, 0, Math.max(fitWidth, fitHeight) * 1.05);
        camera.updateProjectionMatrix();

        for (const line of liveLines) {
          line.core.resolution.set(width, height);
          line.glow.resolution.set(width, height);
        }
      }

      const pointer = { x: 0, y: 0, clientX: 0, clientY: 0, movedAt: -Infinity };
      const onPointerMove = (event: PointerEvent): void => {
        pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
        pointer.clientX = event.clientX;
        pointer.clientY = event.clientY;
        pointer.movedAt = performance.now();
      };
      window.addEventListener('pointermove', onPointerMove, { passive: true });

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(host);

      const themeObserver = new MutationObserver(applyColors);
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme'],
      });

      let visible = true;
      const visibilityObserver = new IntersectionObserver((entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
      });
      visibilityObserver.observe(host);

      const clock = new THREE.Clock();
      let frame = 0;
      let reportedId: string | null = null;

      function placeTrain(line: LiveLine, distance: number): void {
        let remaining = distance % line.total;
        for (let segment = 0; segment < line.lengths.length; segment += 1) {
          const length = line.lengths[segment] ?? 0;
          const a = line.path[segment];
          const b = line.path[segment + 1];
          if (remaining <= length && a && b) {
            line.trainMesh.position.lerpVectors(a, b, length === 0 ? 0 : remaining / length);
            return;
          }
          remaining -= length;
        }
      }

      const raycaster = new THREE.Raycaster();
      const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
      const hit = new THREE.Vector3();
      const ndc = new THREE.Vector2();

      function distanceToLine(line: LiveLine, x: number, y: number): number {
        let best = Infinity;
        for (let segment = 1; segment < line.path.length; segment += 1) {
          const a = line.path[segment - 1];
          const b = line.path[segment];
          if (!a || !b) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const lengthSq = dx * dx + dy * dy || 1;
          const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / lengthSq));
          best = Math.min(best, Math.hypot(x - (a.x + t * dx), y - (a.y + t * dy)));
        }
        return best;
      }

      function pickActiveLine(elapsed: number): string | null {
        if (liveLines.length === 0 || !host) return null;
        const { preview, selected } = choice.current;
        if (preview) return preview;
        const rect = host.getBoundingClientRect();
        const inside =
          pointer.clientX >= rect.left - 40 &&
          pointer.clientX <= rect.right + 40 &&
          pointer.clientY >= rect.top - 40 &&
          pointer.clientY <= rect.bottom + 40;

        if (inside && performance.now() - pointer.movedAt < 4000) {
          ndc.set(
            ((pointer.clientX - rect.left) / rect.width) * 2 - 1,
            -((pointer.clientY - rect.top) / rect.height) * 2 + 1,
          );
          raycaster.setFromCamera(ndc, camera);
          if (raycaster.ray.intersectPlane(plane, hit)) {
            group.worldToLocal(hit);
            let nearest: LiveLine | null = null;
            let nearestDistance = Infinity;
            for (const line of liveLines) {
              const distance = distanceToLine(line, hit.x, hit.y);
              if (distance < nearestDistance) {
                nearestDistance = distance;
                nearest = line;
              }
            }
            if (nearest) return nearest.id;
          }
        }

        if (selected) return selected;

        return liveLines[Math.floor(elapsed / 3.2) % liveLines.length]?.id ?? null;
      }

      function tick(): void {
        frame = requestAnimationFrame(tick);

        if (!visible || document.hidden) {
          clock.getDelta();
          return;
        }

        const elapsed = clock.getElapsedTime();
        // Lean toward the pointer; a slow idle sway keeps it alive at rest.
        const targetY = pointer.x * 0.5 + Math.sin(elapsed * 0.25) * 0.05;
        const targetX = pointer.y * 0.32 + Math.cos(elapsed * 0.2) * 0.03;
        group.rotation.y += (targetY - group.rotation.y) * 0.06;
        group.rotation.x += (targetX - group.rotation.x) * 0.06;

        // Colour only where it matters now: the line nearest the pointer, or,
        // while the pointer rests elsewhere, each line in turn. The rest sit in grey.
        const activeId = pickActiveLine(elapsed);
        if (activeId !== reportedId) {
          reportedId = activeId;
          choice.current.onActiveLine?.(activeId as LineId | null);
        }

        for (const line of liveLines) {
          line.mix += ((line.id === activeId ? 1 : 0) - line.mix) * 0.08;
          scratch.copy(palette.rest).lerp(line.ink, line.mix);
          line.core.color.copy(scratch);
          // Resting lines run thin so a bundled corridor never reads as a smudge.
          line.core.linewidth = 2.5 + 2.5 * line.mix;
          line.train.color.copy(scratch);
          line.halo.color.copy(line.ink);
          line.halo.opacity = 0.22 * line.mix;
          line.glow.color.copy(line.ink);
          line.glow.opacity = palette.glow * line.mix;
          placeTrain(line, elapsed * line.speed);
        }

        const active = liveLines.find((line) => line.id === activeId);
        for (const station of liveStations) {
          const lit = activeId !== null && station.lineIds.includes(activeId);
          station.mix += ((lit ? 1 : 0) - station.mix) * 0.08;
          const ink = active ? active.ink : palette.rest;
          scratch.copy(station.isRole ? palette.text : palette.rest).lerp(ink, lit ? station.mix : 0);
          station.ring.color.copy(scratch);
        }

        renderer.render(scene, camera);
        labelRenderer.render(scene, camera);
      }

      applyColors();
      resize();
      tick();
      setLive(true);

      cleanup = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener('pointermove', onPointerMove);
        resizeObserver.disconnect();
        themeObserver.disconnect();
        visibilityObserver.disconnect();
        for (const label of labels) {
          label.element.remove();
        }
        for (const item of disposables) {
          item.dispose();
        }
        renderer.dispose();
        renderer.domElement.remove();
        labelRenderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [network]);

  return (
    <div className="transit-scene relative h-full w-full" data-live={live ? 'true' : 'false'}>
      <div className="transit-scene-fallback absolute inset-0">{children}</div>
      <div aria-hidden="true" className="absolute inset-0" ref={hostRef} />
    </div>
  );
}
