// T.Rozie Music Artist Website - GSAP Animations

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('js-enabled');

  // Register GSAP plugins
  gsap.registerPlugin(ScrollTrigger);

  // Initialize animations
  initHeroAnimations();
  initScrollAnimations();
  initHoverAnimations();
});

// Hero Section Animations
function initHeroAnimations() {
  const heroTitle = document.querySelector('.hero-title');
  const heroSubtitle = document.querySelector('.hero-subtitle');
  const heroBtn = document.querySelector('.hero .btn');

  if (heroTitle && heroSubtitle) {
    // Split text into spans for animation
    if (heroTitle.innerHTML.indexOf('<span') === -1) { // Only split if not already split
      const titleText = heroTitle.textContent;
      heroTitle.innerHTML = '';

      // Create spans for each character in the title
      [...titleText].forEach(char => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char; // Use non-breaking space for spaces
        span.style.display = 'inline-block';
        span.style.transform = 'translateY(100%)';
        span.style.opacity = '0';
        heroTitle.appendChild(span);
      });
    }

    if (heroSubtitle.innerHTML.indexOf('<span') === -1) { // Only split if not already split
      const subtitleText = heroSubtitle.textContent;
      heroSubtitle.innerHTML = '';

      // Create spans for each word in the subtitle
      subtitleText.split(' ').forEach((word, index, array) => {
        const span = document.createElement('span');
        span.textContent = word + (index < array.length - 1 ? '\u00A0' : '');
        span.style.display = 'inline-block';
        span.style.transform = 'translateY(100%)';
        span.style.opacity = '0';
        heroSubtitle.appendChild(span);
      });
    }

    // Animate title characters
    gsap.to('.hero-title span', {
      y: 0,
      opacity: 1,
      duration: 0.5, // Faster
      stagger: 0.025, // Faster
      ease: 'power3.out',
      delay: 0.2
    });

    // Animate subtitle words
    gsap.to('.hero-subtitle span', {
      y: 0,
      opacity: 1,
      duration: 0.3, // Faster
      stagger: 0.05, // Faster
      ease: 'power3.out',
      delay: 0.7
    });

    // Animate button
    if (heroBtn) {
      gsap.from(heroBtn, {
        opacity: 0,
        y: 20,
        duration: 0.3, // Faster
        ease: 'power2.out',
        delay: 1
      });
    }
  }
}

// Scroll Animations
function initScrollAnimations() {
  // Fade in elements with .fade-in class
  gsap.utils.toArray('.fade-in').forEach(element => {
    gsap.from(element, {
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power2.out'
    });
  });

  // Scale in elements with .scale-in class
  gsap.utils.toArray('.scale-in').forEach(element => {
    gsap.from(element, {
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      scale: 0.9,
      duration: 0.8,
      ease: 'power2.out'
    });
  });

  // About page timeline animation
  if (document.querySelector('.timeline-item')) {
    gsap.from('.timeline-item', {
      scrollTrigger: {
        trigger: '.timeline',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 30,
      stagger: 0.2,
      duration: 0.8,
      ease: 'power2.out'
    });
  }

  // Music page video animations
  if (document.querySelector('.music-item')) {
    gsap.from('.music-item', {
      scrollTrigger: {
        trigger: '.music-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 30,
      stagger: 0.2,
      duration: 0.8,
      ease: 'power2.out'
    });
  }

  // Platform cards animation
  if (document.querySelector('.platform-card')) {
    gsap.from('.platform-card', {
      scrollTrigger: {
        trigger: '.music-platforms',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 30,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power2.out'
    });
  }

  // Gallery items animation
  if (document.querySelector('.gallery-item')) {
    gsap.from('.gallery-item', {
      scrollTrigger: {
        trigger: '.gallery-grid',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 30,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power2.out'
    });
  }

  // Contact form animation
  if (document.querySelector('.contact-form')) {
    gsap.from('.contact-form', {
      scrollTrigger: {
        trigger: '.contact-form',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power2.out'
    });
  }

  // Social links animation
  if (document.querySelector('.social-link')) {
    gsap.from('.social-link', {
      scrollTrigger: {
        trigger: '.social-links',
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 30,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power2.out'
    });
  }
}

// Hover Animations
function initHoverAnimations() {
  // Button hover effect
  const buttons = document.querySelectorAll('.btn');

  buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
      gsap.to(button, {
        backgroundColor: '#FFE5CC',
        color: '#A11312',
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    button.addEventListener('mouseleave', () => {
      gsap.to(button, {
        backgroundColor: '#A11312',
        color: '#FFE5CC',
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });

  // Gallery item hover effect
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(item => {
    const image = item.querySelector('img');
    const overlay = item.querySelector('.gallery-item-overlay');

    if (image && overlay) {
      item.addEventListener('mouseenter', () => {
        gsap.to(image, {
          scale: 1.05,
          duration: 0.5,
          ease: 'power2.out'
        });

        gsap.to(overlay, {
          opacity: 1,
          duration: 0.3,
          ease: 'power2.out'
        });
      });

      item.addEventListener('mouseleave', () => {
        gsap.to(image, {
          scale: 1,
          duration: 0.5,
          ease: 'power2.out'
        });

        gsap.to(overlay, {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      });
    }
  });

  // Platform card hover effect
  const platformCards = document.querySelectorAll('.platform-card');

  platformCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, {
        y: -5,
        backgroundColor: 'rgba(161, 19, 18, 0.2)',
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        y: 0,
        backgroundColor: 'rgba(255, 229, 204, 0.05)',
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });

  // Social link hover effect
  const socialLinks = document.querySelectorAll('.social-link');

  socialLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
      gsap.to(link, {
        y: -5,
        backgroundColor: '#A11312',
        color: '#FFE5CC',
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    link.addEventListener('mouseleave', () => {
      gsap.to(link, {
        y: 0,
        backgroundColor: 'rgba(161, 19, 18, 0.1)',
        color: '#A11312',
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });
}

// Custom cursor animation
function initCustomCursor() {
  const cursor = document.querySelector('.cursor');

  if (cursor) {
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
  }
}

// Initialize custom cursor
initCustomCursor();

// No changes needed here for display logic if .js-enabled is used in CSS