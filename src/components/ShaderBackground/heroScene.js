import { Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, WebGLRenderer } from 'three';

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  uniform vec2 uRes;
  uniform float uTime;
  uniform float uSeed;
  uniform vec2 uMouse;
  varying vec2 vUv;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = r * p * 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 frag = gl_FragCoord.xy;
    vec2 p = (frag - 0.5 * uRes) / uRes.y;
    float halfW = 0.5 * uRes.x / uRes.y;
    float t = uTime * 0.035;

    // luz central (levemente à direita e acima), desloca com o mouse
    vec2 c = vec2(0.05, 0.04) + uMouse * 0.06;
    float d = length((p - c) * vec2(0.72, 1.0));
    float col = mix(0.96, 0.6, smoothstep(0.02, 0.85, d));

    // topo em cinza grafite, como uma parede iluminada de baixo
    col = mix(col, 0.24, smoothstep(0.05, 0.5, p.y) * 0.65);

    // fumaça escura com domain warping, concentrada nos cantos
    vec2 q = p * 1.5;
    vec2 w = vec2(fbm(q + vec2(t, -t)), fbm(q + vec2(-t * 0.8, t * 0.6) + 3.1));
    float n = fbm(q * 1.15 + w * 1.8 + vec2(0.0, t));
    float cBL = 1.0 - smoothstep(0.0, 0.95, length(p - vec2(-halfW, -0.5)));
    float cTR = 1.0 - smoothstep(0.0, 0.8, length(p - vec2(halfW, 0.5)));
    float cL  = 1.0 - smoothstep(0.0, 0.6, abs(p.x + halfW));
    float density = 0.45 * d + 0.75 * max(max(cBL, cTR * 0.85), cL * 0.5) + (n - 0.5) * 1.1;
    float smoke = smoothstep(0.5, 0.92, density);
    col = mix(col, 0.035, smoke);

    // pontilhado (dither) na borda da fumaça + film grain
    float g = hash(frag + uSeed * 17.31);
    float zone = smoothstep(0.02, 0.45, smoke) * (1.0 - smoothstep(0.55, 1.0, smoke));
    col = mix(col, step(g, col), zone * 0.6);
    col += (g - 0.5) * 0.075;

    // base escurecida para legibilidade e transição para o preto
    col *= mix(0.28, 1.0, smoothstep(0.0, 0.42, vUv.y));

    gl_FragColor = vec4(vec3(col), 1.0);
  }
`;

export function createHeroScene(container, { reduceMotion = false, lowPower = false } = {}) {
  const renderer = new WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'low-power' });
  const dpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 1.5);
  renderer.setPixelRatio(dpr);
  container.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = {
    uRes: { value: new Vector2(1, 1) },
    uTime: { value: 0 },
    uSeed: { value: 0 },
    uMouse: { value: new Vector2(0, 0) },
  };
  const geometry = new PlaneGeometry(2, 2);
  const material = new ShaderMaterial({ uniforms, vertexShader, fragmentShader, depthTest: false, depthWrite: false });
  scene.add(new Mesh(geometry, material));

  const render = () => renderer.render(scene, camera);

  const resize = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    uniforms.uRes.value.set(w * dpr, h * dpr);
    render();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  if (reduceMotion) {
    return {
      destroy() {
        ro.disconnect();
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      },
    };
  }

  const target = new Vector2();
  const onMove = (e) => {
    target.set(e.clientX / window.innerWidth - 0.5, -(e.clientY / window.innerHeight - 0.5));
  };
  window.addEventListener('pointermove', onMove, { passive: true });

  let visible = true;
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  io.observe(container);

  const t0 = performance.now();
  let raf = 0;
  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    if (!visible || document.hidden) return;
    const t = (now - t0) / 1000;
    uniforms.uTime.value = t;
    uniforms.uSeed.value = Math.floor(t * 18) % 997; // grão a ~18 fps, como película
    uniforms.uMouse.value.lerp(target, 0.04);
    render();
  };
  raf = requestAnimationFrame(loop);

  return {
    destroy() {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      io.disconnect();
      ro.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
