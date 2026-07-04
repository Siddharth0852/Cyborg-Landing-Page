/* 
========================================================================
CYBORG LANDING PAGE - LOGIC SYSTEM
Controls: Particles, Custom Cursor, Typing Effect, Counters, 
          Scroll Spy, Testimonials Slider, Form Validation.
========================================================================
*/

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. CUSTOM CURSOR TRACKING
     ========================================== */
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorOutline = document.querySelector('.cursor-outline');
  const cursorTriggers = document.querySelectorAll('.cursor-trigger');

  // Detect touch devices to disable custom cursor
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  if (isTouchDevice) {
    if (cursorDot) cursorDot.style.display = 'none';
    if (cursorOutline) cursorOutline.style.display = 'none';
  } else {
    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Fast tracking for the central dot
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    // Smooth delay tracing for outer ring
    const animateOutline = () => {
      // Easing calculation
      outlineX += (mouseX - outlineX) * 0.15;
      outlineY += (mouseY - outlineY) * 0.15;

      cursorOutline.style.left = `${outlineX}px`;
      cursorOutline.style.top = `${outlineY}px`;

      requestAnimationFrame(animateOutline);
    };
    animateOutline();

    // Hover state toggles
    cursorTriggers.forEach(trigger => {
      trigger.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-hover');
      });
      trigger.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover');
      });
    });
  }

  /* ==========================================
     2. BACKGROUND CANVAS PARTICLES EFFECT
     ========================================== */
  const canvas = document.getElementById('particles-canvas');
  const ctx = canvas.getContext('2d');

  let particlesArray = [];
  const particleCount = 65;
  const connectionDistance = 110;

  // Resize canvas
  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Particle Class
  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1; // 1px to 3px
      this.speedX = (Math.random() - 0.5) * 0.6; // subtle speeds
      this.speedY = (Math.random() - 0.5) * 0.6;
      this.color = Math.random() > 0.5 ? '#00F5FF' : '#7B2FF7'; // blue or purple
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Wrap around edges
      if (this.x > canvas.width) this.x = 0;
      else if (this.x < 0) this.x = canvas.width;
      if (this.y > canvas.height) this.y = 0;
      else if (this.y < 0) this.y = canvas.height;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 4;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.shadowBlur = 0; // reset
    }
  }

  // Initialize Particles
  const initParticles = () => {
    particlesArray = [];
    for (let i = 0; i < particleCount; i++) {
      particlesArray.push(new Particle());
    }
  };
  initParticles();

  // Draw connecting line webs
  const connectParticles = () => {
    for (let a = 0; a < particlesArray.length; a++) {
      for (let b = a; b < particlesArray.length; b++) {
        const dx = particlesArray[a].x - particlesArray[b].x;
        const dy = particlesArray[a].y - particlesArray[b].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < connectionDistance) {
          // Fade connection based on distance
          const opacity = (1 - (distance / connectionDistance)) * 0.15;
          ctx.strokeStyle = `rgba(0, 245, 255, ${opacity})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
          ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
          ctx.stroke();
        }
      }
    }
  };

  // Animation loop
  const animateParticles = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw subtle backdrop grid lines occasionally if wanted (handled by CSS now)
    
    particlesArray.forEach(particle => {
      particle.update();
      particle.draw();
    });
    connectParticles();
    requestAnimationFrame(animateParticles);
  };
  animateParticles();

  /* ==========================================
     3. STICKY HEADER & ACTIVE SCROLL SPY
     ========================================== */
  const header = document.getElementById('header');
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Header background slide in/out
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll spy: Active section tab highlight
    let currentSection = '';
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 120;
      const secHeight = sec.offsetHeight;
      if (window.scrollY >= secTop && window.scrollY < secTop + secHeight) {
        currentSection = sec.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href') === `#${currentSection}`) {
        item.classList.add('active');
      }
    });
  });

  /* ==========================================
     4. MOBILE HAMBURGER MENU TOGGLE
     ========================================== */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const navLinksList = document.querySelectorAll('.nav-links a');

  const toggleMenu = () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  };

  hamburger.addEventListener('click', toggleMenu);

  navLinksList.forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('active')) {
        toggleMenu();
      }
    });
  });

  /* ==========================================
     5. HERO HEADING TYPING ANIMATION
     ========================================== */
  const typingTextSpan = document.getElementById('typing-text');
  const words = ["CYBORG", "NEURAL LINKED", "THE FUTURE", "EVOLUTION"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 150;

  const typeEffect = () => {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      typingTextSpan.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 75; // deleting is faster
    } else {
      typingTextSpan.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 150;
    }

    // Word completed
    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      typingSpeed = 2000; // pause at the end
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 400; // small pause before typing next word
    }

    setTimeout(typeEffect, typingSpeed);
  };
  
  // Start Typing
  setTimeout(typeEffect, 1000);

  /* ==========================================
     6. SCROLL ENTRANCE ANIMATIONS (INTERSECTION OBSERVER)
     ========================================== */
  const scrollElements = document.querySelectorAll('.scroll-animate');

  const elementObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target); // only animate once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  scrollElements.forEach(el => {
    elementObserver.observe(el);
  });

  /* ==========================================
     7. NUMERIC COUNTERS ANIMATION (STATS)
     ========================================== */
  const statNumbers = document.querySelectorAll('.stat-number');
  let statsAnimated = false;

  const animateStats = () => {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'), 10);
      const isPercent = stat.parentElement.querySelector('.stat-label').textContent.includes('Ratio');
      let current = 0;
      const duration = 2000; // 2 seconds
      const increment = target / (duration / 16); // ~60fps
      
      const updateCount = () => {
        current += increment;
        if (current < target) {
          stat.textContent = Math.ceil(current) + (isPercent ? '%' : '+');
          requestAnimationFrame(updateCount);
        } else {
          stat.textContent = target + (isPercent ? '%' : '+');
        }
      };
      
      updateCount();
    });
  };

  const statsSection = document.getElementById('stats');
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        animateStats();
        statsAnimated = true;
      }
    });
  }, { threshold: 0.5 });

  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  /* ==========================================
     8. TECHNOLOGIES BAR FILLING ANIMATION
     ========================================== */
  const techSection = document.getElementById('technologies');
  const techCards = document.querySelectorAll('.tech-card');
  let techAnimated = false;

  const fillTechBars = () => {
    techCards.forEach(card => {
      const progress = card.getAttribute('data-progress');
      const barFill = card.querySelector('.tech-bar-fill');
      if (barFill) {
        barFill.style.width = `${progress}%`;
      }
    });
  };

  const techObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !techAnimated) {
        fillTechBars();
        techAnimated = true;
      }
    });
  }, { threshold: 0.25 });

  if (techSection) {
    techObserver.observe(techSection);
  }

  /* ==========================================
     9. TESTIMONIALS SLIDER
     ========================================== */
  const slider = document.getElementById('testimonials-slider');
  const prevBtn = document.getElementById('prev-slide');
  const nextBtn = document.getElementById('next-slide');
  const dots = document.querySelectorAll('.slider-dot');
  let slideIndex = 0;
  const slideCount = dots.length;
  let autoPlayTimer;

  const updateSlider = (index) => {
    slideIndex = index;
    slider.style.transform = `translateX(-${slideIndex * 100}%)`;
    
    // Update dots
    dots.forEach(dot => dot.classList.remove('active'));
    dots[slideIndex].classList.add('active');
  };

  const nextSlide = () => {
    const nextIdx = (slideIndex + 1) % slideCount;
    updateSlider(nextIdx);
  };

  const prevSlide = () => {
    const prevIdx = (slideIndex - 1 + slideCount) % slideCount;
    updateSlider(prevIdx);
  };

  // Event Listeners
  if (nextBtn) nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoPlay();
  });

  if (prevBtn) prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoPlay();
  });

  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const index = parseInt(e.target.getAttribute('data-index'), 10);
      updateSlider(index);
      resetAutoPlay();
    });
  });

  // Auto play
  const startAutoPlay = () => {
    autoPlayTimer = setInterval(nextSlide, 7000); // Change slides every 7 seconds
  };

  const resetAutoPlay = () => {
    clearInterval(autoPlayTimer);
    startAutoPlay();
  };

  startAutoPlay();

  /* ==========================================
     10. CONTACT FORM VALIDATION & MODAL SUCCESS
     ========================================== */
  const contactForm = document.getElementById('cyber-contact-form');
  const successOverlay = document.getElementById('success-overlay');
  const closeSuccessBtn = document.getElementById('close-success-btn');

  // Input helper validators
  const validateField = (input) => {
    const formGroup = input.parentElement;
    let isValid = true;

    if (input.required && !input.value.trim()) {
      isValid = false;
    }

    if (input.type === 'email' && input.value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value.trim())) {
        isValid = false;
      }
    }

    if (isValid) {
      formGroup.classList.remove('error');
    } else {
      formGroup.classList.add('error');
    }

    return isValid;
  };

  // Live keyup/blur validations
  if (contactForm) {
    const inputs = contactForm.querySelectorAll('.form-input');
    inputs.forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.parentElement.classList.contains('error')) {
          validateField(input);
        }
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isFormValid = true;
      inputs.forEach(input => {
        if (!validateField(input)) {
          isFormValid = false;
        }
      });

      if (isFormValid) {
        // Success state triggered! (No page reload)
        successOverlay.classList.add('active');
        contactForm.reset();
        
        // Remove floating labels behavior (reset elements input fields)
        inputs.forEach(input => {
          input.blur();
        });
      }
    });
  }

  // Modal dismissal click handlers
  if (closeSuccessBtn) {
    closeSuccessBtn.addEventListener('click', () => {
      successOverlay.classList.remove('active');
    });
  }

  if (successOverlay) {
    successOverlay.addEventListener('click', (e) => {
      if (e.target === successOverlay) {
        successOverlay.classList.remove('active');
      }
    });
  }

  /* ==========================================
     11. BACK TO TOP BUTTON LOGIC
     ========================================== */
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

});
