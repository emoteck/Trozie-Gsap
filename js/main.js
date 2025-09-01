// T.Rozie Music Artist Website - Main JavaScript

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('js-enabled');

  // Initialize GSAP
  gsap.registerPlugin(ScrollTrigger);

  // Custom cursor
  const cursor = document.querySelector('.cursor');

  document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.1
    });
  });

  document.addEventListener('mousedown', () => {
    gsap.to(cursor, {
      scale: 0.8,
      duration: 0.2
    });
  });

  document.addEventListener('mouseup', () => {
    gsap.to(cursor, {
      scale: 1,
      duration: 0.2
    });
  });

  // Add hover class to cursor when hovering over links and buttons
  const hoverElements = document.querySelectorAll('a, button, .hamburger, .gallery-item');

  hoverElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
    });

    element.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
    });
  });

  // Navigation menu toggle
  const hamburger = document.querySelector('.hamburger');
  const navOverlay = document.querySelector('.nav-overlay');
  const navLinks = document.querySelectorAll('.nav-links li');

  if (hamburger && navOverlay && navLinks.length > 0) {
    // Remove previous event listeners if any
    hamburger.onclick = null;
    navLinks.forEach(link => link.onclick = null);

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navOverlay.classList.toggle('open');

      if (navOverlay.classList.contains('open')) {
        gsap.to(navLinks, {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 0.5,
          ease: 'power2.out'
        });
      } else {
        gsap.to(navLinks, {
          opacity: 0,
          y: 20,
          duration: 0.3,
          ease: 'power2.in'
        });
      }
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navOverlay.classList.remove('open');
        gsap.to(navLinks, {
          opacity: 0,
          y: 20,
          duration: 0.3,
          ease: 'power2.in'
        });
      });
    });
  }

  // Hero section animations
  function animateHero() {
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');

    if (heroTitle && heroSubtitle) {
      // Split text into spans for animation
      const titleText = heroTitle.textContent;
      const subtitleText = heroSubtitle.textContent;

      heroTitle.innerHTML = '';
      heroSubtitle.innerHTML = '';

      // Create spans for each character in the title
      [...titleText].forEach(char => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char; // Use non-breaking space for spaces
        heroTitle.appendChild(span);
      });

      // Create spans for each word in the subtitle
      subtitleText.split(' ').forEach((word, index, array) => {
        const span = document.createElement('span');
        span.textContent = word + (index < array.length - 1 ? '\u00A0' : '');
        heroSubtitle.appendChild(span);
      });

      // Animate title characters
      gsap.to('.hero-title span', {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.05,
        ease: 'power3.out',
        delay: 0.5
      });

      // Animate subtitle words
      gsap.to('.hero-subtitle span', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 1.5
      });
    }
  }

  // Run hero animation on page load
  animateHero();

  // Scroll animations
  function initScrollAnimations() {
    if (document.querySelector('.about-image img')) {
      gsap.to('.about-image img', {
        scrollTrigger: {
          trigger: '.about-image',
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        scale: 1,
        duration: 0.7, // Faster
        ease: 'power2.out'
      });
    }

    if (document.querySelector('.timeline-item')) {
      gsap.to('.timeline-item', {
        scrollTrigger: {
          trigger: '.timeline',
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        opacity: 1,
        y: 0,
        stagger: 0.1, // Faster
        duration: 0.4, // Faster
        ease: 'power2.out'
      });
    }

    if (document.querySelector('.music-item')) {
      gsap.to('.music-item', {
        scrollTrigger: {
          trigger: '.music-grid',
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        opacity: 1,
        y: 0,
        stagger: 0.1, // Faster
        duration: 0.4, // Faster
        ease: 'power2.out'
      });
    }

    if (document.querySelector('.platform-card')) {
      gsap.to('.platform-card', {
        scrollTrigger: {
          trigger: '.music-platforms',
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        opacity: 1,
        y: 0,
        stagger: 0.05, // Faster
        duration: 0.4, // Faster
        ease: 'power2.out'
      });
    }

    if (document.querySelector('.gallery-item')) {
      gsap.to('.gallery-item', {
        scrollTrigger: {
          trigger: '.gallery-grid',
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        opacity: 1,
        y: 0,
        stagger: 0.05, // Faster
        duration: 0.4, // Faster
        ease: 'power2.out'
      });
    }

    if (document.querySelector('.contact-form')) {
      gsap.to('.contact-form', {
        scrollTrigger: {
          trigger: '.contact-form',
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        opacity: 1,
        y: 0,
        duration: 0.4, // Faster
        ease: 'power2.out'
      });
    }

    if (document.querySelector('.social-link')) {
      gsap.to('.social-link', {
        scrollTrigger: {
          trigger: '.social-links',
          start: 'top 90%',
          toggleActions: 'play none none none'
        },
        opacity: 1,
        y: 0,
        stagger: 0.05, // Faster
        duration: 0.4, // Faster
        ease: 'power2.out'
      });
    }

    gsap.utils.toArray('.fade-in').forEach(element => {
      gsap.to(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        opacity: 1,
        y: 0,
        duration: 0.4, // Faster
        ease: 'power2.out'
      });
    });

    gsap.utils.toArray('.scale-in').forEach(element => {
      gsap.to(element, {
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        opacity: 1,
        scale: 1,
        duration: 0.4, // Faster
        ease: 'power2.out'
      });
    });
  }

  // Initialize scroll animations
  initScrollAnimations();

  // Gallery lightbox functionality
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.querySelector('.lightbox');
  const lightboxContent = document.querySelector('.lightbox-content');
  const lightboxClose = document.querySelector('.lightbox-close');

  if (galleryItems.length > 0 && lightbox && lightboxContent) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').getAttribute('src');
        lightboxContent.innerHTML = `<img src="${imgSrc}" alt="Gallery Image">`;
        lightbox.classList.add('open');
      });
    });

    // Close lightbox when clicking the close button
    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('open');
      });
    }

    // Close lightbox when clicking outside the image
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('open');
      }
    });
  }
});

// Optional Three.js background (if enabled)
function initThreeJsBackground() {
  // Create scene, camera, and renderer
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ alpha: true });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    heroBg.appendChild(renderer.domElement);
  }

  // Create particles
  const particlesGeometry = new THREE.BufferGeometry();
  const particlesCount = 1000;

  const posArray = new Float32Array(particlesCount * 3);

  for (let i = 0; i < particlesCount * 3; i++) {
    posArray[i] = (Math.random() - 0.5) * 5;
  }

  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

  // Material
  const particlesMaterial = new THREE.PointsMaterial({
    size: 0.02,
    color: 0xA11312,
    transparent: true,
    opacity: 0.8
  });

  // Mesh
  const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
  scene.add(particlesMesh);

  // Position camera
  camera.position.z = 3;

  // Animation
  const animate = () => {
    requestAnimationFrame(animate);

    particlesMesh.rotation.x += 0.0005;
    particlesMesh.rotation.y += 0.0005;

    renderer.render(scene, camera);
  };

  animate();

  // Handle window resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// Uncomment the line below to enable Three.js background
// document.addEventListener('DOMContentLoaded', initThreeJsBackground);

// No changes needed here for display logic if .js-enabled is used in CSS