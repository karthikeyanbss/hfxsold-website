import { AfterViewInit, Component, ElementRef, NgZone, OnDestroy, inject, signal, viewChild } from '@angular/core';
import * as THREE from 'three';

/**
 * Procedural 3D scene: a twisting glass tower with gold edges, a small skyline
 * around it, a polar grid "site plan" and drifting gold dust. No external models.
 */
@Component({
  selector: 'app-hero-scene',
  template: `<canvas #canvas aria-hidden="true"></canvas>
    @if (failed()) { <div class="fallback"></div> }`,
  styles: `
    :host{position:absolute;inset:0;display:block}
    canvas{width:100%;height:100%;display:block}
    .fallback{position:absolute;inset:0;background:radial-gradient(60% 60% at 70% 50%,rgba(201,164,92,.18),transparent 70%)}
  `,
})
export class HeroScene implements AfterViewInit, OnDestroy {
  private canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private zone = inject(NgZone);
  private dispose: (() => void) | null = null;
  failed = signal(false);

  ngAfterViewInit() {
    this.zone.runOutsideAngular(() => {
      try {
        this.dispose = this.init();
      } catch (e) {
        console.warn('WebGL unavailable, showing fallback', e);
        this.zone.run(() => this.failed.set(true));
      }
    });
  }

  ngOnDestroy() {
    this.dispose?.();
  }

  private init(): () => void {
    const canvas = this.canvasRef().nativeElement;
    const host = canvas.parentElement as HTMLElement;
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const GOLD = 0xc9a45c;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0b0d12, 16, 38);

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    const camBase = new THREE.Vector3(14, 9, 23);
    camera.position.copy(camBase);
    const lookAt = new THREE.Vector3(0, 5.4, 0);

    // Lights
    scene.add(new THREE.HemisphereLight(0xfff2dc, 0x0b0d12, 0.55));
    const key = new THREE.DirectionalLight(0xffe2b0, 2.4);
    key.position.set(6, 12, 8);
    scene.add(key);
    const rim = new THREE.PointLight(GOLD, 60, 30, 2);
    rim.position.set(-6, 5, -5);
    scene.add(rim);
    const warm = new THREE.PointLight(0xffb86b, 25, 14, 2);
    warm.position.set(2, 1.5, 4);
    scene.add(warm);

    const world = new THREE.Group();
    scene.add(world);

    // Shared materials
    const glass = new THREE.MeshPhysicalMaterial({
      color: 0x1b2333, metalness: 0.35, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.08,
      transparent: true, opacity: 0.9,
    });
    const glassLight = glass.clone();
    glassLight.color.set(0x262d3d);
    const windowMat = new THREE.MeshStandardMaterial({ color: 0x1a1308, emissive: 0xffc77a, emissiveIntensity: 0.55 });
    const edgeMat = new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0.75 });
    const edgeDim = new THREE.LineBasicMaterial({ color: GOLD, transparent: true, opacity: 0.3 });

    type Floor = { obj: THREE.Object3D; targetY: number; delay: number };
    const floors: Floor[] = [];

    const addTower = (x: number, z: number, count: number, w: number, d: number, twist: number, hero: boolean) => {
      const tower = new THREE.Group();
      tower.position.set(x, 0, z);
      const h = 0.46, gap = 0.06;
      const slab = new THREE.BoxGeometry(w, h, d);
      const edges = new THREE.EdgesGeometry(slab);
      const strip = new THREE.BoxGeometry(w * 1.004, h * 0.32, d * 1.004);
      for (let i = 0; i < count; i++) {
        const floor = new THREE.Group();
        const taper = hero ? 1 - i / (count * 3.2) : 1;
        floor.scale.set(taper, 1, taper);
        floor.rotation.y = i * twist;
        floor.add(new THREE.Mesh(slab, hero ? glass : glassLight));
        floor.add(new THREE.LineSegments(edges, hero ? edgeMat : edgeDim));
        if (Math.random() > (hero ? 0.25 : 0.55)) {
          const win = new THREE.Mesh(strip, windowMat);
          floor.add(win);
        }
        const targetY = h / 2 + i * (h + gap);
        floor.position.y = reduceMotion ? targetY : targetY + 6 + i * 0.25;
        tower.add(floor);
        floors.push({ obj: floor, targetY, delay: (hero ? 0 : 0.6) + i * 0.045 });
      }
      // crown
      if (hero) {
        const crown = new THREE.Mesh(new THREE.ConeGeometry(w * 0.32, 1.4, 4), new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: 0.25 }));
        crown.rotation.y = count * twist + Math.PI / 4;
        const cy = count * (h + gap) + 0.6;
        crown.position.y = reduceMotion ? cy : cy + 8;
        tower.add(crown);
        floors.push({ obj: crown, targetY: cy, delay: count * 0.045 + 0.2 });
      }
      world.add(tower);
    };

    addTower(0, 0, 16, 2.2, 2.2, 0.06, true);
    addTower(-3.6, -1.6, 9, 1.5, 1.8, 0, false);
    addTower(3.4, -2.4, 11, 1.4, 1.4, 0.02, false);
    addTower(-2.4, 2.8, 5, 2.2, 1.3, 0, false);
    addTower(3.2, 2.4, 6, 1.3, 1.9, 0, false);
    addTower(-5.6, 1.4, 4, 1.2, 1.2, 0, false);

    // Ground + polar grid "site plan"
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(16, 64),
      new THREE.MeshStandardMaterial({ color: 0x0e1117, metalness: 0.6, roughness: 0.45 }),
    );
    ground.rotation.x = -Math.PI / 2;
    world.add(ground);
    const grid = new THREE.PolarGridHelper(14, 16, 7, 96, GOLD, 0x3a3428);
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.35;
    grid.position.y = 0.005;
    world.add(grid);

    // Gold dust
    const N = 500;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const r = 2 + Math.random() * 12;
      const a = Math.random() * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.random() * 12;
      pos[i * 3 + 2] = Math.sin(a) * r;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: GOLD, size: 0.05, transparent: true, opacity: 0.8, depthWrite: false }));
    scene.add(dust);

    // Interaction
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointer = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const resize = () => {
      const w = host.clientWidth, h = host.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // On wide screens shift the skyline to the right so it sits beside the headline;
      // on narrow screens keep it centred above the text and pull back a little.
      if (w >= 900) camera.setViewOffset(w, h, -w * 0.2, 0, w, h);
      else camera.clearViewOffset();
      camera.zoom = w < 900 ? 0.85 : 1;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    let visible = true;
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(host);

    const clock = new THREE.Clock();
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime();

      for (const f of floors) {
        if (t > f.delay) f.obj.position.y += (f.targetY - f.obj.position.y) * 0.06;
      }
      if (!reduceMotion) {
        world.rotation.y = t * 0.06;
        dust.rotation.y = -t * 0.02;
        dust.position.y = Math.sin(t * 0.4) * 0.2;
      }
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      camera.position.set(camBase.x + pointer.x * 2, camBase.y - pointer.y * 1.2, camBase.z);
      camera.lookAt(lookAt);
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
      ro.disconnect();
      io.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        (Array.isArray(mat) ? mat : mat ? [mat] : []).forEach((x) => x.dispose());
      });
      renderer.dispose();
    };
  }
}
