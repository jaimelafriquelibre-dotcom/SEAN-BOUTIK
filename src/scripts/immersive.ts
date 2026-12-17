const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const intro = document.getElementById('intro-overlay');
const introSkip = document.getElementById('intro-skip');
let introTimer: number | undefined;

function readIntroSeen(): boolean {
  try {
    return window.sessionStorage.getItem('sean-intro-seen') === '1';
  } catch (error) {
    console.warn('Session storage is unavailable; the introduction may replay.', error);
    return false;
  }
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem('sean-intro-seen', '1');
  } catch (error) {
    console.warn('Session storage is unavailable; the introduction may replay.', error);
  }
}

function closeIntro() {
  if (!intro || intro.classList.contains('is-hidden')) return;
  intro.classList.add('is-hidden');
  intro.setAttribute('aria-hidden', 'true');
  if (introTimer !== undefined) window.clearTimeout(introTimer);
  markIntroSeen();
}

if (intro) {
  if (readIntroSeen() || reducedMotion) {
    closeIntro();
  } else {
    intro.classList.add('is-active');
    intro.setAttribute('aria-hidden', 'false');
    introSkip?.addEventListener('click', closeIntro, { once: true });
    introTimer = window.setTimeout(closeIntro, 1200);
  }
}

async function initExperienceMotion() {
  if (reducedMotion) return;

  try {
    const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger')
    ]);
    gsap.registerPlugin(ScrollTrigger);

    const scope = document.querySelector<HTMLElement>('#main') ?? undefined;
    const context = gsap.context(() => {
      if (document.querySelector('.hero')) {
        gsap.to('.hero-copy', {
          y: -42,
          autoAlpha: 0.42,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.8 }
        });
      }

      const revealGroups = [
        { selector: '.category-link', trigger: '.category-grid', y: 34, rotationX: -8 },
        { selector: '.product-card', trigger: '.product-grid', y: 42, rotationX: 6 },
        { selector: '.assurance', trigger: '.assurance-grid', y: 32, rotationX: 5 }
      ].filter(({ selector, trigger }) => document.querySelector(selector) && document.querySelector(trigger));

      revealGroups.forEach(({ selector, trigger, y, rotationX }) => {
        gsap.from(selector, {
          autoAlpha: 0,
          y,
          rotationX,
          transformOrigin: '50% 100%',
          stagger: 0.12,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger, start: 'top 82%', once: true }
        });
      });

      if (document.querySelector('.category-section')) {
        gsap.from('.category-heading, .section-heading', {
          autoAlpha: 0,
          y: 24,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.category-section', start: 'top 78%', once: true }
        });
      }
      if (document.querySelector('.ritual-scroll')) {
        gsap.from('.ritual-copy > *', {
          autoAlpha: 0,
          y: 26,
          stagger: 0.1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.ritual-scroll', start: 'top 55%', once: true }
        });
        gsap.fromTo('.ritual-progress i', { scaleX: 0 }, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.ritual-scroll', start: 'top top', end: 'bottom bottom', scrub: 0.6 }
        });
        gsap.to('.ritual-orbit-fallback', {
          rotation: 28,
          yPercent: -12,
          ease: 'none',
          scrollTrigger: { trigger: '.ritual-scroll', start: 'top bottom', end: 'bottom top', scrub: 1 }
        });
      }
      if (document.querySelector('.manifesto')) {
        gsap.from('.manifesto-copy > *', {
          autoAlpha: 0,
          x: 28,
          stagger: 0.09,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.manifesto', start: 'top 65%', once: true }
        });
      }
      if (document.querySelector('.final-invitation')) {
        gsap.to('.final-invitation-orbit', {
          rotation: 24,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: { trigger: '.final-invitation', start: 'top bottom', end: 'bottom top', scrub: 1 }
        });
      }
      if (document.querySelector('.page-hero')) {
        gsap.from('.page-hero .container', {
          autoAlpha: 0,
          y: 28,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.page-hero', start: 'top 90%', once: true }
        });
      }
      if (document.querySelector('.product-detail')) {
        gsap.from('.product-gallery img, .detail-info > *', {
          autoAlpha: 0,
          y: 24,
          stagger: 0.08,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.product-detail', start: 'top 82%', once: true }
        });
      }
      if (document.querySelector('.editorial-grid')) {
        gsap.from('.editorial-copy > *', {
          autoAlpha: 0,
          x: 24,
          stagger: 0.08,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.editorial-grid', start: 'top 70%', once: true }
        });
      }
      if (document.querySelector('.contact-grid')) {
        gsap.from('.contact-card', {
          autoAlpha: 0,
          y: 22,
          stagger: 0.1,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.contact-grid', start: 'top 80%', once: true }
        });
      }
    }, scope);

    const refresh = () => ScrollTrigger.refresh();
    void document.fonts?.ready.then(refresh);
    window.addEventListener('pagehide', () => context.revert(), { once: true });
  } catch (error) {
    console.warn('SEAN motion effects could not be initialized; static content remains available.', error);
  }
}

function initMagneticInteractions() {
  if (
    !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
    !('animate' in HTMLElement.prototype)
  ) return;

  const targets = document.querySelectorAll<HTMLElement>(
    '.button, .icon-button, .whatsapp-header, .category-link, .product-card, .contact-card'
  );
  const animations = new WeakMap<HTMLElement, Animation>();
  const frames = new WeakMap<HTMLElement, number>();

  const moveTo = (element: HTMLElement, x: number, y: number, duration: number) => {
    const currentTranslate = getComputedStyle(element).translate;
    animations.get(element)?.cancel();
    const animation = element.animate([
      { translate: currentTranslate === 'none' ? '0px 0px' : currentTranslate },
      { translate: `${x}px ${y}px` }
    ], {
      duration,
      easing: 'cubic-bezier(.22, 1, .36, 1)',
      fill: 'forwards'
    });
    animations.set(element, animation);
    return animation;
  };

  targets.forEach((element) => {
    element.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const pointerX = event.clientX;
      const pointerY = event.clientY;
      const previousFrame = frames.get(element);
      if (previousFrame !== undefined) window.cancelAnimationFrame(previousFrame);
      frames.set(element, window.requestAnimationFrame(() => {
        frames.delete(element);
        const bounds = element.getBoundingClientRect();
        const x = Math.max(-14, Math.min(14, (pointerX - (bounds.left + bounds.width / 2)) * 0.22));
        const y = Math.max(-10, Math.min(10, (pointerY - (bounds.top + bounds.height / 2)) * 0.22));
        moveTo(element, x, y, reducedMotion ? 0 : 200);
      }));
    }, { passive: true });

    element.addEventListener('pointerleave', () => {
      const frame = frames.get(element);
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      frames.delete(element);
      const animation = moveTo(element, 0, 0, reducedMotion ? 0 : 300);
      animation.onfinish = () => {
        if (animations.get(element) !== animation) return;
        animation.cancel();
        animations.delete(element);
      };
    });
  });
}

function createRenderer(THREE: typeof import('three'), canvas: HTMLCanvasElement) {
  try {
    const compact = window.matchMedia('(max-width: 720px)').matches;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !compact });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, compact ? 1 : 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    return renderer;
  } catch (error) {
    console.warn('WebGL is unavailable; showing the static scene fallback.', error);
    return null;
  }
}

function createSerumBottle(
  THREE: typeof import('three'),
  bodyMaterial: import('three').MeshPhysicalMaterial,
  detailMaterial: import('three').MeshStandardMaterial,
  labelMaterial: import('three').MeshStandardMaterial
): import('three').Group {
  const bottle = new THREE.Group();
  bottle.name = 'sean-serum-bottle';

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.63, 1.36, 40), bodyMaterial);
  body.position.y = 0;
  bottle.add(body);

  const shoulder = new THREE.Mesh(
    new THREE.SphereGeometry(0.52, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2),
    bodyMaterial
  );
  shoulder.position.y = 0.68;
  bottle.add(shoulder);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.21, 0.18, 32), detailMaterial);
  neck.position.y = 1.13;
  bottle.add(neck);

  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.48, 32), detailMaterial);
  cap.position.y = 1.46;
  bottle.add(cap);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.024, 8, 32), detailMaterial);
  collar.position.y = 1.035;
  collar.rotation.x = Math.PI / 2;
  bottle.add(collar);

  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(0.48, 0.36),
    labelMaterial
  );
  label.position.set(0, 0.08, 0.57);
  bottle.add(label);

  const mark = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.025, 0.018), bodyMaterial);
  mark.position.set(0, 0.08, 0.581);
  bottle.add(mark);

  const baseRing = new THREE.Mesh(new THREE.TorusGeometry(0.59, 0.025, 8, 40), detailMaterial);
  baseRing.position.y = -0.56;
  baseRing.rotation.x = Math.PI / 2;
  bottle.add(baseRing);

  return bottle;
}

function disposeScene(THREE: typeof import('three'), scene: import('three').Scene) {
  const geometries = new Set<import('three').BufferGeometry>();
  const materials = new Set<import('three').Material>();

  scene.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      geometries.add(object.geometry);
      if (Array.isArray(object.material)) object.material.forEach((material) => materials.add(material));
      else materials.add(object.material);
    }
  });

  geometries.forEach((geometry) => geometry.dispose());
  materials.forEach((material) => material.dispose());
}

function startSceneLoop(
  canvas: HTMLCanvasElement,
  renderFrame: () => void,
  dispose: () => void,
  animate = true
): boolean {
  if (!('IntersectionObserver' in window)) {
    dispose();
    return false;
  }

  let visible = false;
  let frameId: number | null = null;
  let disposed = false;

  const render = () => {
    frameId = null;
    if (disposed || !visible || document.hidden) return;
    renderFrame();
    if (animate) frameId = window.requestAnimationFrame(render);
  };

  const syncLoop = () => {
    if (visible && !document.hidden && frameId === null) {
      if (animate) frameId = window.requestAnimationFrame(render);
      else render();
    } else if ((!visible || document.hidden) && frameId !== null) {
      window.cancelAnimationFrame(frameId);
      frameId = null;
    }
  };

  const observer = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? false;
    syncLoop();
  }, { threshold: 0 });

  const onPageHide = (event: PageTransitionEvent) => {
    if (!event.persisted) cleanup();
  };

  const cleanup = () => {
    if (disposed) return;
    disposed = true;
    observer.disconnect();
    document.removeEventListener('visibilitychange', syncLoop);
    window.removeEventListener('pageshow', syncLoop);
    window.removeEventListener('pagehide', onPageHide);
    if (frameId !== null) window.cancelAnimationFrame(frameId);
    dispose();
  };

  observer.observe(canvas);
  document.addEventListener('visibilitychange', syncLoop);
  window.addEventListener('pageshow', syncLoop);
  window.addEventListener('pagehide', onPageHide);
  return true;
}

async function initHeroScene() {
  const canvas = document.getElementById('hero-canvas');
  const hero = canvas?.closest<HTMLElement>('.hero');
  if (!(canvas instanceof HTMLCanvasElement) || !hero) return;

  let THREE: typeof import('three');
  try {
    THREE = await import('three');
  } catch (error) {
    console.warn('The hero 3D scene could not be loaded.', error);
    return;
  }

  const renderer = createRenderer(THREE, canvas);
  if (!renderer) return;
  let renderFrame = () => {};
  let webglAvailable = true;
  const onContextLost = (event: Event) => {
    event.preventDefault();
    webglAvailable = false;
    hero.classList.remove('has-webgl');
    console.warn('The hero WebGL context was lost; showing the animated CSS fallback.');
  };
  const onContextRestored = () => {
    webglAvailable = true;
    hero.classList.add('has-webgl');
    if (reducedMotion) renderFrame();
  };
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onContextRestored);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const sceneWidth = 6.4;

  const group = new THREE.Group();
  scene.add(group);

  const gold = new THREE.MeshPhysicalMaterial({
    color: 0xf0c94f,
    roughness: 0.22,
    metalness: 0.72,
    clearcoat: 0.9
  });
  const wine = new THREE.MeshPhysicalMaterial({
    color: 0x741b36,
    roughness: 0.24,
    metalness: 0.28,
    clearcoat: 0.9,
    clearcoatRoughness: 0.18
  });
  const ivory = new THREE.MeshStandardMaterial({ color: 0xfff8ec, roughness: 0.5 });

  const torus = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.055, 12, 90), gold);
  torus.rotation.x = 1.18;
  torus.rotation.y = 0.22;
  group.add(torus);

  const bottle = createSerumBottle(THREE, wine, gold, ivory);
  bottle.position.set(0.62, -0.1, 0.45);
  bottle.rotation.z = -0.12;
  group.add(bottle);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.035, 8, 70), gold);
  ring.position.set(-1.25, -0.85, 0.3);
  ring.rotation.x = 1.3;
  ring.rotation.z = 0.45;
  group.add(ring);

  const satellite = new THREE.Group();
  const satelliteCore = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 20), gold);
  const satelliteHalo = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.012, 6, 32), wine);
  satelliteHalo.rotation.x = Math.PI / 2;
  satellite.add(satelliteCore, satelliteHalo);
  satellite.position.set(-1.95, 1.3, 0.35);
  group.add(satellite);

  const moteGeometry = new THREE.SphereGeometry(0.028, 8, 8);
  const moteMaterial = new THREE.MeshBasicMaterial({ color: 0xf2cf5a });
  const motes = new THREE.InstancedMesh(moteGeometry, moteMaterial, 28);
  const moteTransform = new THREE.Object3D();
  for (let index = 0; index < 28; index += 1) {
    const angle = (index / 28) * Math.PI * 2;
    const radius = 2.45 + (index % 3) * 0.13;
    moteTransform.position.set(
      Math.cos(angle) * radius,
      Math.sin(angle * 2.1) * 1.72,
      Math.sin(angle) * 0.4
    );
    moteTransform.updateMatrix();
    motes.setMatrixAt(index, moteTransform.matrix);
  }
  motes.instanceMatrix.needsUpdate = true;
  group.add(motes);

  scene.add(new THREE.AmbientLight(0xfff8ec, 1.55));
  const key = new THREE.DirectionalLight(0xf5d875, 3.2);
  key.position.set(4, 5, 6);
  scene.add(key);
  const fill = new THREE.PointLight(0x8e304d, 15, 16);
  fill.position.set(-3, -2, 4);
  scene.add(fill);

  let pointerX = 0;
  let pointerY = 0;
  const onPointerMove = (event: PointerEvent) => {
    const bounds = hero.getBoundingClientRect();
    pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.32;
    pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.22;
  };
  if (!reducedMotion) hero.addEventListener('pointermove', onPointerMove, { passive: true });

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    renderer.setSize(Math.max(rect.width, 1), Math.max(rect.height, 1), false);
    camera.aspect = Math.max(rect.width, 1) / Math.max(rect.height, 1);
    camera.position.z = Math.max(
      8.4,
      sceneWidth / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect)
    );
    camera.updateProjectionMatrix();
    if (reducedMotion) renderFrame();
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const startTime = performance.now();
  renderFrame = () => {
    if (!webglAvailable || renderer.getContext().isContextLost()) return;
    const elapsed = reducedMotion ? 0 : (performance.now() - startTime) / 1000;
    torus.rotation.z = elapsed * 0.2;
    ring.rotation.z = 0.45 + elapsed * 0.14;
    ring.rotation.y = Math.sin(elapsed * 0.42) * 0.14;
    bottle.rotation.y = Math.sin(elapsed * 0.52) * 0.22;
    bottle.position.y = -0.1 + Math.sin(elapsed * 0.72) * 0.1;
    satellite.position.y = 1.3 + Math.sin(elapsed * 1.05) * 0.16;
    satellite.position.x = -1.95 + Math.cos(elapsed * 0.48) * 0.13;
    satellite.rotation.z = elapsed * 0.32;
    motes.rotation.y = -elapsed * 0.1;
    motes.rotation.z = Math.sin(elapsed * 0.28) * 0.08;
    group.rotation.y += (pointerX - group.rotation.y) * 0.025;
    group.rotation.x += (pointerY - group.rotation.x) * 0.025;
    renderer.render(scene, camera);
  };

  renderFrame();
  const loopStarted = startSceneLoop(canvas, renderFrame, () => {
    hero.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', resize);
    canvas.removeEventListener('webglcontextlost', onContextLost);
    canvas.removeEventListener('webglcontextrestored', onContextRestored);
    disposeScene(THREE, scene);
    renderer.dispose();
  }, !reducedMotion);
  if (loopStarted) hero.classList.add('has-webgl');
}

async function initRitualScene() {
  const section = document.querySelector<HTMLElement>('.ritual-scroll');
  const canvas = document.getElementById('ritual-canvas');
  const stage = section?.querySelector<HTMLElement>('.ritual-stage');
  if (!(canvas instanceof HTMLCanvasElement) || !section || !stage) return;
  if (!('IntersectionObserver' in window)) {
    section.classList.add('is-static');
    return;
  }

  let THREE: typeof import('three');
  try {
    THREE = await import('three');
  } catch (error) {
    console.warn('The scroll-driven 3D scene could not be loaded.', error);
    section.classList.add('is-static');
    return;
  }

  const renderer = createRenderer(THREE, canvas);
  if (!renderer) {
    section.classList.add('is-static');
    return;
  }
  let renderFrame = () => {};
  let webglAvailable = true;
  const onContextLost = (event: Event) => {
    event.preventDefault();
    webglAvailable = false;
    stage.classList.remove('has-webgl');
    console.warn('The scroll-driven WebGL context was lost; showing the animated CSS fallback.');
  };
  const onContextRestored = () => {
    webglAvailable = true;
    stage.classList.add('has-webgl');
    if (reducedMotion) renderFrame();
  };
  canvas.addEventListener('webglcontextlost', onContextLost);
  canvas.addEventListener('webglcontextrestored', onContextRestored);
  const compact = window.matchMedia('(max-width: 720px)').matches;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(compact ? 45 : 38, 1, 0.1, 100);
  camera.position.set(0, 0, compact ? 8.6 : 7.4);

  const objectGroup = new THREE.Group();
  const sceneScale = compact ? 0.84 : 1;
  objectGroup.position.x = Math.min(compact ? 0.6 : 1.7, stage.clientWidth * 0.0012);
  scene.add(objectGroup);

  const goldMaterial = new THREE.MeshStandardMaterial({
    color: 0xf0c94f,
    metalness: 0.72,
    roughness: 0.26
  });

  const bottleMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x741b36,
    roughness: 0.24,
    metalness: 0.28,
    clearcoat: 0.9,
    clearcoatRoughness: 0.18
  });
  const labelMaterial = new THREE.MeshStandardMaterial({ color: 0xfff8ec, roughness: 0.5 });
  const bottle = createSerumBottle(THREE, bottleMaterial, goldMaterial, labelMaterial);
  bottle.scale.setScalar(1.08);
  objectGroup.add(bottle);

  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.82, 0.045, compact ? 8 : 12, compact ? 64 : 96), goldMaterial);
  outerRing.rotation.set(1.12, 0.18, 0.2);
  objectGroup.add(outerRing);
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.025, 6, compact ? 48 : 80), goldMaterial);
  innerRing.rotation.set(0.55, 1.05, 0.72);
  objectGroup.add(innerRing);

  const particleGeometry = new THREE.SphereGeometry(0.035, 8, 8);
  const particleMaterial = new THREE.MeshBasicMaterial({ color: 0xf5d875 });
  const particleCount = compact ? 28 : 48;
  const particles = new THREE.InstancedMesh(particleGeometry, particleMaterial, particleCount);
  const dummy = new THREE.Object3D();
  for (let index = 0; index < particleCount; index += 1) {
    const angle = (index / particleCount) * Math.PI * 2;
    const radius = 2.12 + (index % 4) * 0.11;
    dummy.position.set(Math.cos(angle) * radius, Math.sin(index * 2.17) * 1.05, Math.sin(angle) * radius * 0.36);
    dummy.updateMatrix();
    particles.setMatrixAt(index, dummy.matrix);
  }
  particles.instanceMatrix.needsUpdate = true;
  objectGroup.add(particles);

  scene.add(new THREE.AmbientLight(0xfff8ec, 1.15));
  const keyLight = new THREE.PointLight(0xf5d875, 34, 18);
  keyLight.position.set(3.2, 3.6, 5);
  scene.add(keyLight);
  const fillLight = new THREE.PointLight(0x8e304d, 12, 16);
  fillLight.position.set(-3.5, -2.5, -3);
  scene.add(fillLight);

  let targetProgress = 0;
  let progress = 0;
  let measurementFrame: number | null = null;

  const measureProgress = () => {
    measurementFrame = null;
    const scrollDistance = Math.max(section.offsetHeight - window.innerHeight, 1);
    const top = section.getBoundingClientRect().top;
    targetProgress = THREE.MathUtils.clamp(-top / scrollDistance, 0, 1);
  };
  const onScroll = () => {
    if (measurementFrame === null) measurementFrame = window.requestAnimationFrame(measureProgress);
  };

  const resize = () => {
    const rect = stage.getBoundingClientRect();
    renderer.setSize(Math.max(rect.width, 1), Math.max(rect.height, 1), false);
    camera.aspect = Math.max(rect.width, 1) / Math.max(rect.height, 1);
    camera.updateProjectionMatrix();
    objectGroup.position.x = Math.min(compact ? 0.6 : 1.7, rect.width * 0.0012);
    if (reducedMotion) targetProgress = 0;
    else measureProgress();
    if (reducedMotion) renderFrame();
  };
  resize();
  if (!reducedMotion) window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', resize, { passive: true });

  renderFrame = () => {
    if (!webglAvailable || renderer.getContext().isContextLost()) return;
    progress += (targetProgress - progress) * 0.075;
    if (Math.abs(targetProgress - progress) < 0.0005) progress = targetProgress;
    const elapsed = performance.now() / 1000;

    objectGroup.rotation.y = progress * Math.PI * 1.35 + elapsed * 0.055;
    objectGroup.rotation.x = progress * Math.PI * 0.3 + Math.sin(elapsed * 0.18) * 0.08;
    objectGroup.rotation.z = Math.sin(progress * Math.PI) * 0.16;
    objectGroup.scale.setScalar(sceneScale * (1 + Math.sin(progress * Math.PI) * 0.075));
    objectGroup.position.y = Math.sin(progress * Math.PI * 2) * 0.13;
    bottle.rotation.y = -progress * Math.PI * 0.7 + Math.sin(elapsed * 0.3) * 0.12;
    bottle.rotation.x = Math.sin(progress * Math.PI * 2) * 0.06;
    innerRing.rotation.y = progress * Math.PI * 0.6 + elapsed * 0.08;
    outerRing.rotation.z = progress * Math.PI * 0.8;
    camera.position.x = (progress - 0.5) * 0.42;
    camera.position.z = (compact ? 8.6 : 7.4) - Math.sin(progress * Math.PI) * (compact ? 0.26 : 0.48);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  };

  renderFrame();
  const loopStarted = startSceneLoop(canvas, renderFrame, () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', resize);
    canvas.removeEventListener('webglcontextlost', onContextLost);
    canvas.removeEventListener('webglcontextrestored', onContextRestored);
    if (measurementFrame !== null) window.cancelAnimationFrame(measurementFrame);
    disposeScene(THREE, scene);
    renderer.dispose();
  }, !reducedMotion);
  if (loopStarted) stage.classList.add('has-webgl');
  else section.classList.add('is-static');
}

initMagneticInteractions();
void initExperienceMotion();
void initHeroScene();
void initRitualScene();
