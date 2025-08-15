// Set current year in footer
document.addEventListener('DOMContentLoaded', function() {
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});

// Animate color swatches in hero section
function animateSwatches() {
  const swatches = document.querySelectorAll('.swatch');
  let currentIndex = 0;
  
  setInterval(() => {
    // Remove pulse class from all swatches
    swatches.forEach(swatch => swatch.classList.remove('pulse'));
    
    // Add pulse class to current swatch
    if (swatches[currentIndex]) {
      swatches[currentIndex].classList.add('pulse');
    }
    
    // Move to next swatch
    currentIndex = (currentIndex + 1) % swatches.length;
  }, 900);
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
  const navLinks = document.querySelectorAll('a[href^="#"]');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Contact form handling
function initContactForm() {
  const contactForm = document.querySelector('.contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(this);
      const name = this.querySelector('input[type="text"]').value;
      const email = this.querySelector('input[type="email"]').value;
      const message = this.querySelector('textarea').value;
      
      // Basic validation
      if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
      }
      
      // Show success message (replace with actual form submission logic)
      alert('Thank you for your message! We will get back to you soon.');
      
      // Reset form
      this.reset();
    });
  }
}

// Add scroll effect to header
function initScrollEffect() {
  const header = document.querySelector('.site-header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.background = 'linear-gradient(180deg, rgba(0,0,0,0.9), rgba(0,0,0,0.8))';
    } else {
      header.style.background = 'linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.06))';
    }
  });
}

// Mobile menu functionality
function initMobileMenu() {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
  
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuBtn.classList.toggle('active');
      mobileNav.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        mobileNav.classList.remove('active');
      });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!mobileMenuBtn.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileMenuBtn.classList.remove('active');
        mobileNav.classList.remove('active');
      }
    });
  }
}

// Enhanced touch support for mobile devices
function initTouchSupport() {
  // Add touch feedback to buttons and cards
  const touchElements = document.querySelectorAll('.btn, .product-card, .nav a, .mobile-nav a');
  
  touchElements.forEach(element => {
    element.addEventListener('touchstart', function() {
      this.style.opacity = '0.8';
    });
    
    element.addEventListener('touchend', function() {
      this.style.opacity = '';
    });
    
    element.addEventListener('touchcancel', function() {
      this.style.opacity = '';
    });
  });
}

// Optimize scroll performance for mobile
function initOptimizedScroll() {
  let ticking = false;
  
  function updateScrollEffects() {
    const header = document.querySelector('.site-header');
    const scrollY = window.pageYOffset;
    
    if (scrollY > 50) {
      header.style.background = 'linear-gradient(180deg, rgba(0,0,0,0.9), rgba(0,0,0,0.8))';
    } else {
      header.style.background = 'linear-gradient(180deg, rgba(0,0,0,0.25), rgba(0,0,0,0.06))';
    }
    
    ticking = false;
  }
  
  function requestScrollUpdate() {
    if (!ticking) {
      requestAnimationFrame(updateScrollEffects);
      ticking = true;
    }
  }
  
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
}

// Scroll-based brand reveal system
function initScrollBasedBrandReveal() {
  const productCards = document.querySelectorAll('.product-card');
  
  if (!productCards.length) return;
  
  // Configuration for intersection observer
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px', // Trigger when 100px from bottom of viewport
    threshold: 0.3 // Trigger when 30% of element is visible
  };
  
  // Create intersection observer
  const brandRevealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        const card = entry.target;
        
        // Get index for staggered animation
        const allCards = Array.from(productCards);
        const cardIndex = allCards.indexOf(card);
        
        // Add staggered delay for smooth sequential animation
        setTimeout(() => {
          card.classList.add('brands-visible');
          
          // Add individual logo animation delays
          const logoImages = card.querySelectorAll('.brand-logos img');
          logoImages.forEach((img, imgIndex) => {
            img.style.transitionDelay = `${0.1 + (imgIndex * 0.1)}s`;
          });
          
          // Optional: Log for debugging
          console.log(`Brands revealed for card ${cardIndex + 1}`);
          
        }, cardIndex * 200); // 200ms delay between each card
        
        // Stop observing this card after animation is triggered
        brandRevealObserver.unobserve(card);
      }
    });
  }, observerOptions);
  
  // Start observing all product cards
  productCards.forEach((card, index) => {
    // Add initial animation class for card entrance
    card.style.opacity = '0.8';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    
    // Animate card entrance with delay
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 100);
    
    // Start observing for brand reveal
    brandRevealObserver.observe(card);
  });
  
  // Handle reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    productCards.forEach(card => {
      card.classList.add('brands-visible');
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    });
  }
}

// Enhanced scroll animations for other elements
function initScrollAnimations() {
  const animateElements = document.querySelectorAll('.section-title, .lede, .hero-text, .mockup');
  
  const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const scrollAnimationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        entry.target.classList.add('animate-in');
      }
    });
  }, observerOptions);
  
  // Initialize elements for animation
  animateElements.forEach((element, index) => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    scrollAnimationObserver.observe(element);
  });
}

// Performance monitoring for scroll events
function initPerformanceMonitoring() {
  let scrollCount = 0;
  let lastScrollTime = performance.now();
  
  window.addEventListener('scroll', () => {
    scrollCount++;
    const currentTime = performance.now();
    
    // Log performance every 100 scroll events
    if (scrollCount % 100 === 0) {
      const timeDiff = currentTime - lastScrollTime;
      console.log(`Scroll performance: ${scrollCount} events in ${timeDiff.toFixed(2)}ms`);
      lastScrollTime = currentTime;
    }
  }, { passive: true });
}

// Utility function for debouncing
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Utility function for throttling
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Enhanced window resize handler
const handleResize = debounce(() => {
  // Recalculate any position-dependent elements
  const productCards = document.querySelectorAll('.product-card');
  productCards.forEach(card => {
    // Reset any positioning if needed
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      // Card is in viewport, ensure brands are visible if should be
      if (!card.classList.contains('brands-visible')) {
        card.classList.add('brands-visible');
      }
    }
  });
}, 250);

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Core functionality
  animateSwatches();
  initSmoothScrolling();
  initContactForm();
  initMobileMenu();
  initTouchSupport();
  initOptimizedScroll();
  
  // New scroll-based functionality
  initScrollBasedBrandReveal();
  initScrollAnimations();
  initPerformanceMonitoring();
  
  // Window events
  window.addEventListener('resize', handleResize);
  
  console.log('RBRM IT Solutions - All systems initialized ✅');
});

// Optional: Add keyboard navigation for accessibility
document.addEventListener('keydown', function(e) {
  // Handle Enter key on product cards
  if (e.key === 'Enter') {
    const focusedCard = document.activeElement;
    if (focusedCard && focusedCard.classList.contains('product-card')) {
      focusedCard.classList.add('brands-visible');
    }
  }
  
  // Handle Escape key to close mobile menu
  if (e.key === 'Escape') {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');
    if (mobileMenuBtn && mobileNav) {
      mobileMenuBtn.classList.remove('active');
      mobileNav.classList.remove('active');
    }
  }
});

// Export functions for potential external use
window.RBRMScripts = {
  initScrollBasedBrandReveal,
  initScrollAnimations,
  debounce,
  throttle
};