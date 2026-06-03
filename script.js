/**
 * =========================================
 * INAMIGOS FOUNDATION - INTERACTIVE LOGIC
 * =========================================
 * Description: Client-side logic for animations, forms, and theme toggling.
 * Author: AI Assistant (Antigravity)
 * =========================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- ELEMENTS ---
  const navbar = document.querySelector('.navbar');
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const themeToggle = document.getElementById('theme-toggle');
  const navLinks = document.querySelectorAll('.nav-link');
  const revealElements = document.querySelectorAll('.reveal');
  const statNumbers = document.querySelectorAll('.stat-num');
  
  // Forms & Modal
  const volunteerForm = document.getElementById('volunteer-form');
  const newsletterForm = document.getElementById('newsletter-form');
  const modal = document.getElementById('success-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title-text');
  const modalDesc = document.getElementById('modal-desc-text');

  // --- DYNAMIC HEADER ADJUSTMENTS ON SCROLL ---
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    // Auto-update active link based on scroll section
    highlightActiveLink();
  });

  // --- MOBILE NAVIGATION MENU TOGGLE ---
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    // Rotate bars
    const spans = menuToggle.querySelectorAll('span');
    spans.forEach(span => span.classList.toggle('active'));
  });

  // Close mobile menu on clicking any navigation link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });

  // --- ACTIVE NAVIGATION SECTION TRACKING ---
  function highlightActiveLink() {
    let scrollPosition = window.scrollY + 200;
    
    document.querySelectorAll('section, header').forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // --- DARK/LIGHT THEME TOGGLE ---
  // Check local storage for preference
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });

  // --- SCROLL REVEAL ANIMATION (FADE-IN UP) ---
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- INTERACTIVE COUNT-UP STATS ---
  function countUp(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000; // ms
    const startTime = performance.now();

    function updateNumber(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function: outQuad
      const easedProgress = progress * (2 - progress);
      const currentValue = Math.floor(easedProgress * target);
      
      // Format number with commas
      el.textContent = currentValue.toLocaleString() + suffix;
      
      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      } else {
        el.textContent = target.toLocaleString() + suffix;
      }
    }

    requestAnimationFrame(updateNumber);
  }

  // Trigger counters when scrolled into view
  const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const numbers = entry.target.querySelectorAll('.stat-num');
        numbers.forEach(num => countUp(num));
        observer.unobserve(entry.target); // Count once
      }
    });
  }, {
    threshold: 0.3
  });

  const statsGrid = document.querySelector('.stats-grid');
  if (statsGrid) {
    statsObserver.observe(statsGrid);
  }

  // --- FORM VALIDATIONS & FEEDBACK MODAL ---
  if (volunteerForm) {
    volunteerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get values
      const name = document.getElementById('volunteer-name').value.trim();
      const email = document.getElementById('volunteer-email').value.trim();
      const phone = document.getElementById('volunteer-phone').value.trim();
      const role = document.getElementById('volunteer-role').value;

      // Premium animation feedback
      modalTitle.textContent = "Thank You, " + name + "!";
      modalDesc.innerHTML = `We have received your application to join as a <strong>${role}</strong>. A coordinator will reach out to you at <strong>${email}</strong> or <strong>${phone}</strong> within the next 48 hours to guide you through onboarding.<br><br>Let's unite for change together!`;
      
      openModal();
      volunteerForm.reset();
    });
  }

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('.newsletter-input');
      const email = emailInput.value.trim();

      modalTitle.textContent = "Subscription Confirmed!";
      modalDesc.innerHTML = `Thank you for subscribing! You are now signed up to receive updates from InAmigos Foundation at <strong>${email}</strong>. Stay tuned for stories of hope and community impact!`;
      
      openModal();
      newsletterForm.reset();
    });
  }

  // Modal open/close actions
  function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop scrolling
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Resume scrolling
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  // Close modal when clicking outside content
  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close modal on Escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
});
