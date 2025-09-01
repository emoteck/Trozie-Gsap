// T.Rozie Music Artist Website - Three.js Background Effects

document.addEventListener('DOMContentLoaded', () => {
  // Check if we're on a page with hero-bg element
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;

  // Initialize Three.js scene
  initThreeJsBackground();
});

function initThreeJsBackground() {
  // Create scene, camera, and renderer
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

  // Configure renderer
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Add renderer to DOM
  const heroBg = document.querySelector('.hero-bg');
  heroBg.appendChild(renderer.domElement);

  // Create particles
  const particlesGeometry = new THREE.BufferGeometry();
  const particlesCount = 1500;

  const posArray = new Float32Array(particlesCount * 3);
  const scaleArray = new Float32Array(particlesCount);

  for (let i = 0; i < particlesCount * 3; i += 3) {
    // Position particles in a sphere
    const radius = 5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    posArray[i] = radius * Math.sin(phi) * Math.cos(theta);
    posArray[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
    posArray[i + 2] = radius * Math.cos(phi);

    // Random scale for each particle
    scaleArray[i / 3] = Math.random();
  }

  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
  particlesGeometry.setAttribute('scale', new THREE.BufferAttribute(scaleArray, 1));

  // Create shader material for particles
  const particlesMaterial = new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      color: { value: new THREE.Color(0xA11312) },
      pointSize: { value: 3.0 }
    },
    vertexShader: `
      uniform float time;
      uniform float pointSize;
      attribute float scale;
      varying float vScale;
      
      void main() {
        vScale = scale;
        
        // Animate position
        vec3 pos = position;
        float amplitude = 0.1;
        float frequency = 0.5;
        pos.x += sin(pos.z * frequency + time) * amplitude;
        pos.y += cos(pos.x * frequency + time) * amplitude;
        pos.z += sin(pos.y * frequency + time) * amplitude;
        
        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = pointSize * (scale + 0.5) * (1.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 color;
      varying float vScale;
      
      void main() {
        // Create circular particles
        float distanceFromCenter = length(gl_PointCoord - vec2(0.5));
        float strength = 1.0 - (distanceFromCenter * 2.0);
        strength = pow(strength, 3.0);
        
        // Fade out edges
        if (strength < 0.1) discard;
        
        // Apply color with varying opacity based on scale
        gl_FragColor = vec4(color, strength * (vScale + 0.2));
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  // Create particle system
  const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
  scene.add(particlesMesh);

  // Add subtle ambient light
  const ambientLight = new THREE.AmbientLight(0xA11312, 0.2);
  scene.add(ambientLight);

  // Position camera
  camera.position.z = 3;

  // Mouse interaction
  const mouse = {
    x: 0,
    y: 0
  };

  document.addEventListener('mousemove', (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  });

  // Animation loop
  const clock = new THREE.Clock();

  const animate = () => {
    const elapsedTime = clock.getElapsedTime();

    // Update uniforms
    particlesMaterial.uniforms.time.value = elapsedTime * 0.5;

    // Rotate particles based on mouse position
    particlesMesh.rotation.x += 0.0005;
    particlesMesh.rotation.y += 0.0005;

    // Subtle camera movement based on mouse
    camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.05;
    camera.position.y += (mouse.y * 0.5 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    // Render
    renderer.render(scene, camera);

    // Continue animation loop
    requestAnimationFrame(animate);
  };

  animate();

  // Handle window resize
  window.addEventListener('resize', () => {
    // Update camera
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    // Update renderer
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });
}

// Create a second Three.js effect for other pages
function initThreeJsBackgroundAlt() {
  // This is an alternative Three.js background that could be used on other pages
  // Implementation would be similar to the above but with different effects
}