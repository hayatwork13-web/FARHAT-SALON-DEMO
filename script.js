/**
 * Farhat Salon & Spa - Premium Interactive Logic
 * Enhancing the user journey with smooth luxury animations, booking workflows, and responsive UI elements.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Header Scroll Performance
  const header = document.getElementById('main-header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('shadow-md', 'bg-white/90', 'backdrop-blur-md');
      header.classList.remove('bg-transparent', 'backdrop-blur-none');
    } else {
      header.classList.remove('shadow-md', 'bg-white/90', 'backdrop-blur-md');
      header.classList.add('bg-transparent', 'backdrop-blur-none');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check

  // Scroll Reveal Animation Engine
  const revealElements = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    const triggerBottom = (window.innerHeight / 5) * 4.5;
    revealElements.forEach(elem => {
      const elemTop = elem.getBoundingClientRect().top;
      if (elemTop < triggerBottom) {
        elem.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Initial run

  // Interactive Stats Counter (Ticking Effect)
  const statsSection = document.getElementById('stats-container');
  const stats = document.querySelectorAll('.stat-counter');
  let countStarted = false;

  const startCounting = () => {
    stats.forEach(stat => {
      const target = parseFloat(stat.getAttribute('data-target'));
      const suffix = stat.getAttribute('data-suffix') || '';
      const isDecimal = target % 1 !== 0;
      let count = 0;
      const speed = 40; // Higher is slower
      const increment = target / speed;

      const updateCount = () => {
        count += increment;
        if (count < target) {
          stat.innerText = (isDecimal ? count.toFixed(1) : Math.floor(count)) + suffix;
          setTimeout(updateCount, 25);
        } else {
          stat.innerText = (isDecimal ? target.toFixed(1) : target) + suffix;
        }
      };
      updateCount();
    });
  };

  const observeStats = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countStarted) {
        startCounting();
        countStarted = true;
      }
    });
  }, { threshold: 0.3 });

  if (statsSection) {
    observeStats.observe(statsSection);
  }

  // Premium Filter Tabs for Services Section
  const filterTabs = document.querySelectorAll('.filter-tab');
  const serviceCards = document.querySelectorAll('.service-card-item');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from other tabs
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterValue = tab.getAttribute('data-filter');

      serviceCards.forEach(card => {
        // Simple card transition animation during filter
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95) translateY(10px)';

        setTimeout(() => {
          if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1) translateY(0)';
            }, 50);
          } else {
            card.style.display = 'none';
          }
        }, 300);
      });
    });
  });

  // Dynamic Booking / WhatsApp Form Autofill Logic
  const bookButtons = document.querySelectorAll('.book-service-btn');
  bookButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const serviceName = e.target.closest('[data-service-name]')?.getAttribute('data-service-name') || '';
      if (serviceName) {
        openWhatsAppInquiry(serviceName);
      }
    });
  });

  // Contact Form Submission Handler
  const contactForm = document.getElementById('luxury-contact-form');
  const formSuccess = document.getElementById('form-success-message');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve form values
      const name = document.getElementById('form-name').value;
      const phone = document.getElementById('form-phone').value;
      const service = document.getElementById('form-service').value;
      const date = document.getElementById('form-date').value;
      const notes = document.getElementById('form-notes').value || 'None';

      // Design smooth button transition to 'Sending...'
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <span class="flex items-center justify-center gap-2">
          <svg class="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Processing...
        </span>
      `;

      // Simulate network request before executing custom WhatsApp action
      setTimeout(() => {
        // Clear and show success state
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        // Custom transition for success panel
        formSuccess.classList.remove('hidden');
        formSuccess.classList.add('flex', 'opacity-100', 'translate-y-0');
        
        // Formulate a beautiful WhatsApp inquiry with form details
        const waMessage = `Hello Farhat Salon & Spa,\n\nI would like to book a luxury session:\n• Name: ${name}\n• Phone: ${phone}\n• Service: ${service}\n• Date: ${date}\n• Notes: ${notes}`;
        const encodedMessage = encodeURIComponent(waMessage);
        
        // Scroll to success panel
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Open WhatsApp automatically after 1.5 seconds so user sees the success feedback
        setTimeout(() => {
          window.open(`https://wa.me/923213005887?text=${encodedMessage}`, '_blank');
        }, 1500);

        // Hide success message after 10 seconds
        setTimeout(() => {
          formSuccess.classList.add('hidden');
        }, 10000);
      }, 1500);
    });
  }

  // Global Helper to direct the user to WhatsApp for general services
  window.openWhatsAppInquiry = (serviceName = '') => {
    let message = 'Hello Farhat Salon & Spa,\n\nI would like to book an appointment.';
    if (serviceName) {
      message = `Hello Farhat Salon & Spa,\n\nI am interested in booking your luxury "${serviceName}" service. Could you please share the details and availability?`;
    }
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/923213005887?text=${encoded}`, '_blank');
  };
});
