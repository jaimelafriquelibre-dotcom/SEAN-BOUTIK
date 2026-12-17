const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const intro = document.getElementById('intro-overlay');
const introSkip = document.getElementById('intro-skip');

function closeIntro() {
  if (!intro) return;
  intro.classList.add('is-hidden');
  intro.setAttribute('aria-hidden', 'true');
  sessionStorage.setItem('sean-intro-seen', '1');
}

if (intro) {
  const seen = sessionStorage.getItem('sean-intro-seen') === '1';
  if (seen || reducedMotion) {
    closeIntro();
  } else {
    intro.setAttribute('aria-hidden', 'false');
    introSkip?.addEventListener('click', closeIntro);
    window.setTimeout(closeIntro, 3200);
  }
}

const revealTargets = document.querySelectorAll<HTMLElement>(
  '.product-card, .category-link, .section-heading, .assurance, .manifesto-copy, .value, .editorial-copy'
);

revealTargets.forEach((element) => element.classList.add('reveal'));

if (!reducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add('is-visible'));
}

async function initTilt() {
  if (reducedMotion || window.matchMedia('(max-width: 720px)').matches) return;
  const [{ default: VanillaTilt }] = await Promise.all([
    import('vanilla-tilt')
  ]);
  const cards = document.querySelectorAll<HTMLElement>('.product-card');
  VanillaTilt.init(cards, {
    max: 5,
    speed: 500,
    scale: 1.012,
    glare: true,
    'max-glare': 0.12,
    gyroscope: false
  });
}

void initTilt();

async function initHeroScene() {
  const canvas = document.getElementById('hero-canvas') as HTMLCanvasElement | null;
  if (!canvas || reducedMotion || window.matchMedia('(max-width: 720px)').matches) return;
  const THREE = await import('three');

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.z = 9;

  const group = new THREE.Group();
  scene.add(group);

  const gold = new THREE.MeshPhysicalMaterial({
    color: 0xe7c879,
    roughness: 0.25,
    metalness: 0.65,
    transparent: true,
    opacity: 0.78
  });
  const wine = new THREE.MeshPhysicalMaterial({
    color: 0x7a1f38,
    roughness: 0.38,
    metalness: 0.25,
    transparent: true,
    opacity: 0.82
  });

  const torus = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.055, 12, 90), gold);
  torus.rotation.x = 1.18;
  torus.rotation.y = 0.22;
  group.add(torus);

  const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.88, 3), wine);
  orb.position.set(2.15, 0.35, 0.4);
  group.add(orb);

  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.035, 8, 70), gold);
  ring.position.set(-1.25, -0.85, 0.3);
  ring.rotation.x = 1.3;
  ring.rotation.z = 0.45;
  group.add(ring);

  const ambient = new THREE.AmbientLight(0xf7f1e8, 1.8);
  scene.add(ambient);
  const key = new THREE.DirectionalLight(0xe7c879, 3.2);
  key.position.set(4, 5, 6);
  scene.add(key);

  let pointerX = 0;
  let pointerY = 0;
  let visible = true;

  window.addEventListener('pointermove', (event) => {
    pointerX = (event.clientX / window.innerWidth - 0.5) * 0.32;
    pointerY = (event.clientY / window.innerHeight - 0.5) * 0.22;
  }, { passive: true });

  const resize = () => {
    const rect = canvas.parentElement?.getBoundingClientRect();
    if (!rect) return;
    renderer.setSize(rect.width, rect.height, false);
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const observer = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? false;
  });
  observer.observe(canvas);

  const startTime = performance.now();
  function render() {
    if (!visible) {
      requestAnimationFrame(render);
      return;
    }
    const elapsed = (performance.now() - startTime) / 1000;
    torus.rotation.z = elapsed * 0.09;
    orb.rotation.y = elapsed * 0.18;
    orb.rotation.x = elapsed * 0.08;
    group.rotation.y += (pointerX - group.rotation.y) * 0.025;
    group.rotation.x += (pointerY - group.rotation.x) * 0.025;
    renderer.render(scene, camera);
    requestAnimationFrame(render);
  }
  render();
}

initHeroScene();
