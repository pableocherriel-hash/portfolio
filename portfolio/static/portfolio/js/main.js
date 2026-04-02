/* =============================================
   CHERRIEL ROSE GUINIALOPE - PORTFOLIO JS
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* --- NAVBAR SCROLL EFFECT --- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNav();
  });

  /* --- ACTIVE NAV HIGHLIGHT ON SCROLL --- */
  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      const link   = document.querySelector(`.nav-link[href="#${id}"]`);

      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      }
    });
  }

  /* --- SMOOTH SCROLL FOR NAV LINKS --- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile menu if open
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('active');
      }
    });
  });

  /* --- HAMBURGER MOBILE MENU --- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.querySelector('.nav-links');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('open');
  });

  // Mobile menu styles (injected dynamically)
  const mobileStyle = document.createElement('style');
  mobileStyle.textContent = `
    @media (max-width: 768px) {
      .nav-links.open {
        display: flex !important;
        flex-direction: column;
        position: fixed;
        top: 0; left: 0; right: 0; bottom: 0;
        background: rgba(255,255,255,0.98);
        backdrop-filter: blur(16px);
        align-items: center;
        justify-content: center;
        gap: 2.5rem;
        z-index: 999;
      }
      .nav-links.open .nav-link {
        font-size: 1.5rem;
        font-weight: 600;
      }
      .hamburger.active { z-index: 1001; position: relative; }
      .hamburger.active span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
      .hamburger.active span:nth-child(2) { opacity: 0; }
      .hamburger.active span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
      .navbar { z-index: 1000; }
    }
  `;
  document.head.appendChild(mobileStyle);

  /* --- SKILL BAR ANIMATION (Intersection Observer) --- */
  const skillBars = document.querySelectorAll('.skill-fill');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.getAttribute('data-width');
        setTimeout(() => {
          bar.style.width = width + '%';
        }, 200);
        skillObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  skillBars.forEach(bar => skillObserver.observe(bar));

  /* --- REVEAL ON SCROLL (General Elements) --- */
  const revealEls = document.querySelectorAll(
    '.info-card, .cert-card, .hobby-card, .skill-card, .contact-item'
  );

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => {
    // Don't override animation-based ones (they use CSS animation)
    if (!el.classList.contains('skill-card') &&
        !el.classList.contains('cert-card') &&
        !el.classList.contains('hobby-card')) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      revealObserver.observe(el);
    }
  });

  /* --- CONTACT FORM AJAX SUBMISSION --- */
  const contactForm = document.getElementById('contactForm');
  const submitBtn   = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const btnText = submitBtn.querySelector('.btn-text');
      btnText.textContent = 'Sending...';
      submitBtn.disabled = true;

      const formData = new FormData(contactForm);

      try {
        const response = await fetch('/contact/', {
          method: 'POST',
          body: formData,
          headers: { 'X-Requested-With': 'XMLHttpRequest' }
        });

        const data = await response.json();

        if (data.success) {
          contactForm.reset();
          formSuccess.style.display = 'block';
          btnText.textContent = '✓ Sent!';

          setTimeout(() => {
            formSuccess.style.display = 'none';
            btnText.textContent = 'Send Message';
            submitBtn.disabled = false;
          }, 4000);
        } else {
          btnText.textContent = 'Send Message';
          submitBtn.disabled = false;
          alert('Please fill in all required fields correctly.');
        }
      } catch (err) {
        btnText.textContent = 'Send Message';
        submitBtn.disabled = false;
        console.error('Form error:', err);
      }
    });
  }

  /* --- TYPING EFFECT FOR HERO --- */
  const roles = ['Student Developer', 'Python Enthusiast', 'Creative Thinker', 'Django Learner'];
  const roleTagEls = document.querySelectorAll('.role-tag');

  if (roleTagEls.length > 0) {
    let currentRole = 0;
    setInterval(() => {
      currentRole = (currentRole + 1) % roles.length;
      roleTagEls[0].style.opacity = '0';
      roleTagEls[0].style.transform = 'translateY(-8px)';
      setTimeout(() => {
        roleTagEls[0].textContent = roles[currentRole];
        roleTagEls[0].style.transition = 'opacity 0.4s, transform 0.4s';
        roleTagEls[0].style.opacity = '1';
        roleTagEls[0].style.transform = 'translateY(0)';
      }, 400);
    }, 3000);
  }

  /* --- COUNTER ANIMATION FOR STATS --- */
  const statNumbers = document.querySelectorAll('.stat-number');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.textContent);
        const suffix = el.textContent.replace(/[0-9]/g, '');
        let current = 0;
        const step = target / 30;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            el.textContent = target + suffix;
            clearInterval(timer);
          } else {
            el.textContent = Math.floor(current) + suffix;
          }
        }, 40);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));

  /* --- CURSOR GLOW EFFECT (Desktop only) --- */
  if (window.innerWidth > 768) {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed; width: 300px; height: 300px;
      border-radius: 50%; pointer-events: none; z-index: 0;
      background: radial-gradient(circle, rgba(255,62,127,0.04) 0%, transparent 70%);
      transform: translate(-50%, -50%);
      transition: left 0.15s ease, top 0.15s ease;
    `;
    document.body.appendChild(glow);

    document.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top  = e.clientY + 'px';
    });
  }

  /* --- PAGE LOAD COMPLETE --- */
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });

});
